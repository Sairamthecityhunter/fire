from rest_framework import status, generics, permissions, filters
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404
from django.db.models import Q, Count, Avg
from django_filters.rest_framework import DjangoFilterBackend
from datetime import datetime, timedelta
from django.utils import timezone
from .models import (
    Video, Category, Tag, Comment, VideoLike, VideoShare, 
    VideoDownload, Playlist, PlaylistVideo, VideoReport, VideoView
)
from .serializers import (
    VideoSerializer, VideoCreateSerializer, VideoUpdateSerializer,
    CommentSerializer, CommentCreateSerializer, VideoLikeSerializer,
    PlaylistSerializer, PlaylistVideoSerializer, VideoReportSerializer,
    CategorySerializer, TagSerializer, VideoSearchSerializer
)


class VideoListView(generics.ListAPIView):
    """List all published videos with filtering and search."""
    
    serializer_class = VideoSerializer
    permission_classes = [permissions.AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['categories', 'tags', 'access_level', 'is_premium']
    search_fields = ['title', 'description', 'creator__display_name']
    ordering_fields = ['created_at', 'views', 'likes', 'published_at']
    ordering = ['-created_at']
    
    def get_queryset(self):
        queryset = Video.objects.filter(status='published').select_related('creator').prefetch_related('categories', 'tags')
        
        # Filter by category slug
        category = self.request.query_params.get('category', None)
        if category:
            queryset = queryset.filter(categories__slug=category)
        
        # Filter by tags
        tags = self.request.query_params.getlist('tags', [])
        if tags:
            queryset = queryset.filter(tags__slug__in=tags)
        
        # Filter by duration
        duration_min = self.request.query_params.get('duration_min', None)
        duration_max = self.request.query_params.get('duration_max', None)
        if duration_min:
            queryset = queryset.filter(duration__gte=duration_min)
        if duration_max:
            queryset = queryset.filter(duration__lte=duration_max)
        
        return queryset.distinct()


class VideoDetailView(generics.RetrieveAPIView):
    """Get video details and increment view count."""
    
    serializer_class = VideoSerializer
    permission_classes = [permissions.AllowAny]
    queryset = Video.objects.filter(status='published').select_related('creator').prefetch_related('categories', 'tags')
    
    def retrieve(self, request, *args, **kwargs):
        video = self.get_object()
        
        # Increment view count and track view
        if request.user.is_authenticated:
            # Use get_or_create to avoid duplicate view records
            view_record, created = VideoView.objects.get_or_create(
                video=video,
                viewer=request.user,
                ip_address=request.META.get('REMOTE_ADDR', '127.0.0.1'),
                defaults={
                    'user_agent': request.META.get('HTTP_USER_AGENT', '')
                }
            )
            
            # Only increment view count if this is a new view
            if created:
                video.views += 1
                video.save()
        
        serializer = self.get_serializer(video)
        return Response(serializer.data)


class VideoUploadView(generics.CreateAPIView):
    """Upload a new video."""
    
    serializer_class = VideoCreateSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        """Handle video upload with proper file validation."""
        try:
            # Debug: Log incoming request data
            print(f"📡 Upload request received from user: {request.user}")
            print(f"📋 Content-Type: {request.content_type}")
            print(f"📁 FILES keys: {list(request.FILES.keys())}")
            print(f"📝 POST data keys: {list(request.POST.keys())}")
            
            # Check if we have a file
            if 'original_file' not in request.FILES:
                print("❌ No 'original_file' found in request.FILES")
                return Response(
                    {'original_file': ['No file was submitted.']}, 
                    status=status.HTTP_400_BAD_REQUEST
                )
            
            uploaded_file = request.FILES['original_file']
            print(f"✅ File found: {uploaded_file.name} ({uploaded_file.size} bytes)")
            
            # Validate file type
            allowed_types = ['video/mp4', 'video/webm', 'video/mov', 'video/avi', 'video/quicktime']
            if uploaded_file.content_type not in allowed_types:
                return Response(
                    {'original_file': [f'File type {uploaded_file.content_type} not allowed. Allowed types: {", ".join(allowed_types)}']},
                    status=status.HTTP_400_BAD_REQUEST
                )
            
            # Validate file size (1GB max)
            max_size = 1024 * 1024 * 1024  # 1GB
            if uploaded_file.size > max_size:
                return Response(
                    {'original_file': ['File size cannot exceed 1GB.']},
                    status=status.HTTP_400_BAD_REQUEST
                )
            
            print("✅ File validation passed, proceeding with creation")
            
        except Exception as e:
            print(f"❌ Error in file validation: {str(e)}")
            return Response(
                {'error': 'File upload validation failed'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Continue with normal creation
        return super().post(request, *args, **kwargs)
    
    def perform_create(self, serializer):
        """Create video and set default publishing status."""
        video = serializer.save()
        # Set video as published by default so it appears on homepage
        video.status = 'published'
        video.published_at = timezone.now()
        video.save()
        
        print(f"🎉 Video created successfully: {video.title} (ID: {video.id})")
        
        # TODO: Trigger video processing task for thumbnails/transcoding
        # process_video.delay(video.id)


class VideoUpdateView(generics.UpdateAPIView):
    """Update video details."""
    
    serializer_class = VideoUpdateSerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = Video.objects.all()
    
    def get_queryset(self):
        return Video.objects.filter(creator=self.request.user)


class VideoDeleteView(generics.DestroyAPIView):
    """Delete a video."""
    
    permission_classes = [permissions.IsAuthenticated]
    queryset = Video.objects.all()
    
    def get_queryset(self):
        return Video.objects.filter(creator=self.request.user)


class VideoLikeView(APIView):
    """Like or dislike a video."""
    
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, pk):
        video = get_object_or_404(Video, pk=pk)
        value = request.data.get('value', 1)
        
        if value not in [1, -1]:
            return Response({'error': 'Invalid value'}, status=status.HTTP_400_BAD_REQUEST)
        
        serializer = VideoLikeSerializer(data={'video': video.id, 'value': value}, context={'request': request})
        if serializer.is_valid():
            serializer.save()
            return Response({'message': 'Video liked successfully'})
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    def delete(self, request, pk):
        video = get_object_or_404(Video, pk=pk)
        VideoLike.objects.filter(user=request.user, video=video).delete()
        return Response({'message': 'Like removed'})


class VideoReportView(generics.CreateAPIView):
    """Report a video."""
    
    serializer_class = VideoReportSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def perform_create(self, serializer):
        video = get_object_or_404(Video, pk=self.kwargs['pk'])
        serializer.save(video=video)


class VideoShareView(APIView):
    """Share a video."""
    
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, pk):
        video = get_object_or_404(Video, pk=pk)
        platform = request.data.get('platform', 'general')
        
        VideoShare.objects.create(
            video=video,
            user=request.user,
            platform=platform
        )
        
        video.shares += 1
        video.save()
        
        return Response({'message': 'Video shared successfully'})


class VideoDownloadView(APIView):
    """Download a video."""
    
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request, pk):
        video = get_object_or_404(Video, pk=pk)
        
        # Check if user has permission to download
        if video.access_level == 'private' and video.creator != request.user:
            return Response({'error': 'Access denied'}, status=status.HTTP_403_FORBIDDEN)
        
        if video.access_level == 'subscribers':
            # Check if user is subscribed to creator
            if not request.user.subscriptions.filter(creator=video.creator, status='active').exists():
                return Response({'error': 'Subscription required'}, status=status.HTTP_403_FORBIDDEN)
        
        # Record download
        VideoDownload.objects.create(
            video=video,
            user=request.user,
            ip_address=request.META.get('REMOTE_ADDR'),
            user_agent=request.META.get('HTTP_USER_AGENT', '')
        )
        
        video.downloads += 1
        video.save()
        
        # Return download URL
        return Response({'download_url': video.processed_file.url if video.processed_file else video.original_file.url})


class VideoPurchaseView(APIView):
    """Purchase a pay-per-view video."""
    
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, pk):
        video = get_object_or_404(Video, pk=pk)
        
        if video.access_level != 'pay_per_view':
            return Response({'error': 'Video is not pay-per-view'}, status=status.HTTP_400_BAD_REQUEST)
        
        # TODO: Implement payment processing
        # payment = process_payment(request.user, video.creator, video.price, 'pay_per_view', video)
        
        return Response({'message': 'Video purchased successfully'})


class CommentListView(generics.ListCreateAPIView):
    """List and create comments for a video."""
    
    serializer_class = CommentSerializer
    permission_classes = [permissions.AllowAny]
    
    def get_queryset(self):
        video_id = self.kwargs['video_id']
        return Comment.objects.filter(
            video_id=video_id,
            status='approved',
            parent=None
        ).select_related('author').prefetch_related('replies')
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return CommentCreateSerializer
        return CommentSerializer
    
    def perform_create(self, serializer):
        video = get_object_or_404(Video, pk=self.kwargs['video_id'])
        serializer.save(video=video)


class CommentDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Get, update, or delete a comment."""
    
    serializer_class = CommentSerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = Comment.objects.all()
    
    def get_queryset(self):
        return Comment.objects.filter(author=self.request.user)


class CommentLikeView(APIView):
    """Like or dislike a comment."""
    
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, pk):
        comment = get_object_or_404(Comment, pk=pk)
        value = request.data.get('value', 1)
        
        if value not in [1, -1]:
            return Response({'error': 'Invalid value'}, status=status.HTTP_400_BAD_REQUEST)
        
        # Update or create like
        like, created = CommentLike.objects.update_or_create(
            user=request.user,
            comment=comment,
            defaults={'value': value}
        )
        
        # Update comment like/dislike counts
        comment.likes = CommentLike.objects.filter(comment=comment, value=1).count()
        comment.dislikes = CommentLike.objects.filter(comment=comment, value=-1).count()
        comment.save()
        
        return Response({'message': 'Comment liked successfully'})


class PlaylistListView(generics.ListCreateAPIView):
    """List and create playlists."""
    
    serializer_class = PlaylistSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Playlist.objects.filter(creator=self.request.user)


class PlaylistDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Get, update, or delete a playlist."""
    
    serializer_class = PlaylistSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Playlist.objects.filter(creator=self.request.user)


class PlaylistVideosView(generics.ListCreateAPIView):
    """List and add videos to a playlist."""
    
    serializer_class = PlaylistVideoSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        playlist = get_object_or_404(Playlist, pk=self.kwargs['pk'], creator=self.request.user)
        return PlaylistVideo.objects.filter(playlist=playlist).select_related('video')
    
    def perform_create(self, serializer):
        playlist = get_object_or_404(Playlist, pk=self.kwargs['pk'], creator=self.request.user)
        serializer.save(playlist=playlist)


class CategoryListView(generics.ListAPIView):
    """List all categories."""
    
    serializer_class = CategorySerializer
    permission_classes = [permissions.AllowAny]
    pagination_class = None  # Disable pagination for categories
    queryset = Category.objects.filter(is_active=True).order_by('order', 'name')


class TagListView(generics.ListAPIView):
    """List all tags."""
    
    serializer_class = TagSerializer
    permission_classes = [permissions.AllowAny]
    queryset = Tag.objects.all()


@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def trending_videos(request):
    """Get trending videos."""
    videos = Video.objects.filter(status='published').order_by('-views', '-likes')[:20]
    serializer = VideoSerializer(videos, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def recommended_videos(request):
    """Get recommended videos for the user."""
    if request.user.is_authenticated:
        # Personalized recommendations based on user's liked videos
        liked_videos = VideoLike.objects.filter(user=request.user, value=1).values_list('video__categories', flat=True)
        recommended = Video.objects.filter(
            status='published',
            categories__in=liked_videos
        ).exclude(
            likes_dislikes__user=request.user
        ).distinct().order_by('-views')[:20]
    else:
        # For anonymous users, show popular videos
        recommended = Video.objects.filter(status='published').order_by('-likes', '-views')[:20]
    
    serializer = VideoSerializer(recommended, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def homepage_content(request):
    """Get organized content for the homepage."""
    
    # Get latest videos (most recent uploads)
    latest_videos = Video.objects.filter(
        status='published'
    ).select_related('creator').prefetch_related('categories', 'tags').order_by('-published_at')[:12]
    
    # Get trending videos (most viewed in last 7 days)
    week_ago = timezone.now() - timedelta(days=7)
    trending_videos = Video.objects.filter(
        status='published',
        published_at__gte=week_ago
    ).select_related('creator').prefetch_related('categories', 'tags').order_by('-views', '-likes')[:12]
    
    # Get most popular videos (all time)
    popular_videos = Video.objects.filter(
        status='published'
    ).select_related('creator').prefetch_related('categories', 'tags').order_by('-likes', '-views')[:12]
    
    # Get featured/premium videos
    featured_videos = Video.objects.filter(
        status='published',
        is_featured=True
    ).select_related('creator').prefetch_related('categories', 'tags').order_by('-published_at')[:8]
    
    return Response({
        'latest': VideoSerializer(latest_videos, many=True).data,
        'trending': VideoSerializer(trending_videos, many=True).data,
        'popular': VideoSerializer(popular_videos, many=True).data,
        'featured': VideoSerializer(featured_videos, many=True).data,
    })


@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def category_videos(request, category_slug):
    """Get videos for a specific category."""
    
    # Get the category
    try:
        category = Category.objects.get(slug=category_slug, is_active=True)
    except Category.DoesNotExist:
        return Response({'error': 'Category not found'}, status=status.HTTP_404_NOT_FOUND)
    
    # Get videos in this category
    videos = Video.objects.filter(
        status='published',
        categories=category
    ).select_related('creator').prefetch_related('categories', 'tags').order_by('-published_at')[:24]
    
    # Get related categories (categories that appear with this one)
    related_categories = Category.objects.filter(
        video__categories=category,
        is_active=True
    ).exclude(id=category.id).annotate(
        video_count=Count('video')
    ).order_by('-video_count')[:6]
    
    return Response({
        'category': CategorySerializer(category).data,
        'videos': VideoSerializer(videos, many=True).data,
        'related_categories': CategorySerializer(related_categories, many=True).data,
        'total_videos': Video.objects.filter(status='published', categories=category).count()
    })


@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def category_stats(request):
    """Get statistics for all categories."""
    
    categories_with_stats = Category.objects.filter(
        is_active=True
    ).annotate(
        video_count=Count('video', filter=Q(video__status='published')),
        total_views=Count('video__views', filter=Q(video__status='published'))
    ).order_by('order', 'name')
    
    return Response({
        'categories': [{
            'id': cat.id,
            'name': cat.name,
            'slug': cat.slug,
            'description': cat.description,
            'video_count': cat.video_count,
            'total_views': cat.total_views or 0,
            'order': cat.order
        } for cat in categories_with_stats]
    }) 