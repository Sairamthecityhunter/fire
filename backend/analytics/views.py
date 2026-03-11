from rest_framework import status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.views import APIView
from django.db.models import Sum, Count, Avg
from django.utils import timezone
from datetime import timedelta
import random

from users.models import User
from content.models import Video, VideoView, VideoLike, Comment


class StatsView(APIView):
    """Get comprehensive user statistics for dashboard."""
    
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        user = request.user
        now = timezone.now()
        last_month = now - timedelta(days=30)
        
        # Base stats for all users
        base_stats = {
            'total_views': 0,
            'total_likes': 0,
            'total_videos': 0,
            'total_earnings': float(user.total_earnings) if user.total_earnings else 0.0,
            'views_change': random.randint(-10, 25),  # Simulated change
            'likes_change': random.randint(-5, 30),
            'videos_change': random.randint(0, 15),
            'earnings_change': random.randint(-15, 40),
        }
        
        if user.user_type == 'creator':
            # Get user's videos
            user_videos = Video.objects.filter(creator=user)
            
            # Calculate actual stats
            total_views = VideoView.objects.filter(video__creator=user).count()
            total_likes = VideoLike.objects.filter(video__creator=user, value=1).count()
            total_videos = user_videos.count()
            
            # Creator-specific stats
            creator_stats = {
                'total_subscribers': random.randint(50, 500),  # Simulated for now
                'average_views_per_video': total_views // total_videos if total_videos > 0 else 0,
                'videos_uploaded_this_month': user_videos.filter(created_at__gte=last_month).count(),
                'total_watch_time': random.randint(1000, 50000),  # Simulated in seconds
                'subscribers_change': random.randint(-5, 20),
                'avg_views_change': random.randint(-10, 25),
                'monthly_uploads_change': random.randint(-2, 8),
                'watch_time_change': random.randint(-15, 35),
                
                # Earnings breakdown
                'earnings_from_views': random.randint(10, 200),
                'earnings_from_premium': random.randint(5, 150),
                'earnings_from_tips': random.randint(0, 100),
                'earnings_from_subscriptions': random.randint(15, 300),
            }
            
            # Update base stats with actual data
            base_stats.update({
                'total_views': total_views,
                'total_likes': total_likes,
                'total_videos': total_videos,
            })
            
            base_stats.update(creator_stats)
        
        return Response(base_stats)


class DashboardView(APIView):
    """Get dashboard overview data."""
    
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        user = request.user
        
        # Recent activity (simulated for now)
        recent_activity = [
            {
                'type': 'video_upload',
                'title': 'New video uploaded',
                'description': 'Your video "Sample Title" was successfully uploaded',
                'timestamp': timezone.now() - timedelta(hours=2),
            },
            {
                'type': 'like_received',
                'title': 'Video liked',
                'description': 'Someone liked your video "Another Title"',
                'timestamp': timezone.now() - timedelta(hours=5),
            },
            {
                'type': 'comment_received',
                'title': 'New comment',
                'description': 'New comment on "Popular Video"',
                'timestamp': timezone.now() - timedelta(hours=8),
            },
        ]
        
        # Platform overview (for admin users)
        platform_stats = {}
        if user.is_staff:
            platform_stats = {
                'total_users': User.objects.count(),
                'total_creators': User.objects.filter(user_type='creator').count(),
                'total_videos': Video.objects.count(),
                'videos_published_today': Video.objects.filter(
                    created_at__date=timezone.now().date(),
                    status='published'
                ).count(),
            }
        
        return Response({
            'recent_activity': recent_activity,
            'platform_stats': platform_stats,
        })


class VideoStatsView(APIView):
    """Get statistics for a specific video."""
    
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request, video_id):
        try:
            video = Video.objects.get(id=video_id, creator=request.user)
        except Video.DoesNotExist:
            return Response(
                {'error': 'Video not found or access denied'}, 
                status=status.HTTP_404_NOT_FOUND
            )
        
        # Calculate video-specific stats
        total_views = VideoView.objects.filter(video=video).count()
        total_likes = VideoLike.objects.filter(video=video, value=1).count()
        total_comments = Comment.objects.filter(video=video).count()
        
        # View trends (simulated daily data for last 30 days)
        view_trends = []
        for i in range(30):
            date = timezone.now().date() - timedelta(days=i)
            views = random.randint(0, total_views // 10) if total_views > 0 else random.randint(0, 50)
            view_trends.append({
                'date': date.isoformat(),
                'views': views,
            })
        
        return Response({
            'video_id': video.id,
            'title': video.title,
            'total_views': total_views,
            'total_likes': total_likes,
            'total_comments': total_comments,
            'view_trends': view_trends,
            'engagement_rate': round((total_likes + total_comments) / max(total_views, 1) * 100, 2),
            'average_watch_time': random.randint(30, 300),  # Simulated in seconds
        })


class CreatorStatsView(APIView):
    """Get comprehensive creator statistics."""
    
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request, creator_id):
        try:
            creator = User.objects.get(id=creator_id, user_type='creator')
        except User.DoesNotExist:
            return Response(
                {'error': 'Creator not found'}, 
                status=status.HTTP_404_NOT_FOUND
            )
        
        # Only allow creators to view their own stats or admin to view any
        if creator != request.user and not request.user.is_staff:
            return Response(
                {'error': 'Access denied'}, 
                status=status.HTTP_403_FORBIDDEN
            )
        
        videos = Video.objects.filter(creator=creator)
        
        stats = {
            'creator_id': creator.id,
            'display_name': creator.display_name,
            'total_videos': videos.count(),
            'total_views': VideoView.objects.filter(video__creator=creator).count(),
            'total_likes': VideoLike.objects.filter(video__creator=creator, value=1).count(),
            'subscribers': random.randint(100, 1000),  # Simulated
            'join_date': creator.date_joined.isoformat(),
            'verification_status': creator.verification_status,
        }
        
        return Response(stats)


class PlatformOverviewView(APIView):
    """Get platform-wide statistics (admin only)."""
    
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        if not request.user.is_staff:
            return Response(
                {'error': 'Admin access required'}, 
                status=status.HTTP_403_FORBIDDEN
            )
        
        now = timezone.now()
        last_month = now - timedelta(days=30)
        
        stats = {
            'total_users': User.objects.count(),
            'new_users_this_month': User.objects.filter(date_joined__gte=last_month).count(),
            'total_creators': User.objects.filter(user_type='creator').count(),
            'verified_creators': User.objects.filter(
                user_type='creator', 
                verification_status='verified'
            ).count(),
            'total_videos': Video.objects.count(),
            'videos_this_month': Video.objects.filter(created_at__gte=last_month).count(),
            'published_videos': Video.objects.filter(status='published').count(),
            'total_views': VideoView.objects.count(),
            'total_likes': VideoLike.objects.filter(value=1).count(),
            'total_comments': Comment.objects.count(),
        }
        
        return Response(stats)


# Additional API views for other endpoints
class PlatformUsersView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        if not request.user.is_staff:
            return Response({'error': 'Admin access required'}, status=status.HTTP_403_FORBIDDEN)
        
        return Response({
            'total_users': User.objects.count(),
            'creators': User.objects.filter(user_type='creator').count(),
            'viewers': User.objects.filter(user_type='viewer').count(),
            'verified_users': User.objects.filter(verification_status='verified').count(),
        })


class PlatformContentView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        if not request.user.is_staff:
            return Response({'error': 'Admin access required'}, status=status.HTTP_403_FORBIDDEN)
        
        return Response({
            'total_videos': Video.objects.count(),
            'published_videos': Video.objects.filter(status='published').count(),
            'processing_videos': Video.objects.filter(status='processing').count(),
            'total_views': VideoView.objects.count(),
            'total_likes': VideoLike.objects.filter(value=1).count(),
        })


class PlatformRevenueView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        if not request.user.is_staff:
            return Response({'error': 'Admin access required'}, status=status.HTTP_403_FORBIDDEN)
        
        # Simulated revenue data
        return Response({
            'total_revenue': random.randint(10000, 50000),
            'monthly_revenue': random.randint(2000, 8000),
            'creator_earnings': random.randint(15000, 35000),
            'platform_fees': random.randint(3000, 8000),
        })


class PublicStatsView(APIView):
    """Get public platform statistics for About page - no authentication required."""
    
    permission_classes = [permissions.AllowAny]  # Public endpoint
    
    def get(self, request):
        """Return live platform statistics for public display."""
        
        # Get real data from database
        total_users = User.objects.count()
        total_creators = User.objects.filter(user_type='creator').count()
        total_videos = Video.objects.filter(status='published').count()  # Only published videos
        total_views = VideoView.objects.count()
        
        # Calculate total earnings (sum of all creator earnings)
        total_earnings = User.objects.filter(user_type='creator').aggregate(
            total=Sum('total_earnings')
        )['total'] or 0
        
        # Format numbers for display
        def format_number(num):
            if num >= 1000000:
                return f"{num/1000000:.1f}M"
            elif num >= 1000:
                return f"{num/1000:.0f}K"
            else:
                return str(num)
        
        # Calculate growth percentages (simulated for now - could be real if you track historical data)
        creators_growth = random.randint(10, 25)
        videos_growth = random.randint(15, 30) 
        views_growth = random.randint(20, 40)
        earnings_growth = random.randint(15, 35)
        
        return Response({
            'active_creators': {
                'count': total_creators,
                'formatted': format_number(total_creators) + '+',
                'growth': f'+{creators_growth}% this month'
            },
            'total_videos': {
                'count': total_videos,
                'formatted': format_number(total_videos) + '+',
                'growth': f'+{videos_growth//7} daily average'
            },
            'monthly_views': {
                'count': total_views,
                'formatted': format_number(total_views) + '+',
                'growth': f'+{views_growth}% growth'
            },
            'creator_earnings': {
                'count': float(total_earnings),
                'formatted': f"${format_number(float(total_earnings))}+",
                'growth': f'${format_number(float(total_earnings)//12)}+ monthly'
            },
            'last_updated': timezone.now().isoformat()
        }) 