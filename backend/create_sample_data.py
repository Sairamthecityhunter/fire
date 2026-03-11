import os
import django
import sys

# Setup Django
sys.path.append('/Users/sai/Desktop/Work/Projects/Firehub/backend')
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'erostream.settings')
django.setup()

from users.models import User
from content.models import Video, Category, Tag
from django.utils import timezone
import uuid

# Create sample categories
categories_data = [
    {'name': 'Entertainment', 'slug': 'entertainment'},
    {'name': 'Education', 'slug': 'education'},
    {'name': 'Music', 'slug': 'music'},
    {'name': 'Gaming', 'slug': 'gaming'},
]

categories = []
for cat_data in categories_data:
    category, created = Category.objects.get_or_create(
        slug=cat_data['slug'],
        defaults={'name': cat_data['name']}
    )
    categories.append(category)
    if created:
        print(f"Created category: {category.name}")

# Create sample tags
tags_data = ['trending', 'popular', 'new', 'featured', 'premium']
tags = []
for tag_name in tags_data:
    tag, created = Tag.objects.get_or_create(
        name=tag_name,
        defaults={'slug': tag_name}
    )
    tags.append(tag)
    if created:
        print(f"Created tag: {tag.name}")

# Get or create a user for videos
user, created = User.objects.get_or_create(
    email='creator@example.com',
    defaults={
        'display_name': 'Sample Creator',
        'user_type': 'creator',
        'verification_status': 'verified',
        'username': 'samplecreator'
    }
)
if created:
    user.set_password('password123')
    user.save()
    print(f"Created user: {user.email}")

# Create sample videos
videos_data = [
    {
        'title': 'Amazing Tutorial Video',
        'description': 'Learn something amazing in this tutorial',
        'duration': 300,
        'views': 15000,
        'likes': 500,
        'is_premium': False,
    },
    {
        'title': 'Premium Content Sample',
        'description': 'Exclusive premium content for subscribers',
        'duration': 600,
        'views': 8000,
        'likes': 320,
        'is_premium': True,
    },
    {
        'title': 'Popular Gaming Stream',
        'description': 'Epic gaming session highlights',
        'duration': 1200,
        'views': 25000,
        'likes': 890,
        'is_premium': False,
    },
    {
        'title': 'Music Performance',
        'description': 'Live music performance recording',
        'duration': 450,
        'views': 12000,
        'likes': 670,
        'is_premium': False,
    },
]

for video_data in videos_data:
    video, created = Video.objects.get_or_create(
        title=video_data['title'],
        defaults={
            'creator': user,
            'description': video_data['description'],
            'duration': video_data['duration'],
            'views': video_data['views'],
            'likes': video_data['likes'],
            'status': 'published',
            'access_level': 'premium' if video_data['is_premium'] else 'public',
            'published_at': timezone.now(),
            'thumbnail': f'https://via.placeholder.com/300x200/{uuid.uuid4().hex[:6]}/ffffff?text={video_data["title"][:10]}'
        }
    )
    if created:
        video.categories.add(categories[0])  # Add to first category
        video.tags.add(tags[0])  # Add trending tag
        print(f"Created video: {video.title}")

print("Sample data creation completed!")
