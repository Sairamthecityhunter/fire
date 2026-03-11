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
import random

# Get the test creator user
try:
    user = User.objects.get(email='testcreator@example.com')
except User.DoesNotExist:
    print("Test creator not found. Creating one...")
    user = User.objects.create_user(
        email='testcreator@example.com',
        username='testcreator',
        display_name='Test Creator',
        user_type='creator',
        verification_status='verified'
    )
    user.set_password('testpass123')
    user.save()

# Get categories and tags
categories = list(Category.objects.all())
tags = list(Tag.objects.all())

# Sample adult content videos (appropriate titles for demonstration)
sample_videos = [
    {
        'title': 'Beautiful Sunset Romance',
        'description': 'A romantic evening scene with beautiful cinematography',
        'duration': 780,
        'views': 45000,
        'likes': 1200,
        'category_slug': 'amateur',
        'tags': ['romantic', 'beautiful', 'professional'],
        'access_level': 'public',
        'is_premium': False,
    },
    {
        'title': 'Exclusive Premium Content',
        'description': 'High-quality exclusive content for premium members',
        'duration': 1200,
        'views': 18000,
        'likes': 890,
        'category_slug': 'premium',
        'tags': ['exclusive', 'premium', 'verified'],
        'access_level': 'premium',
        'is_premium': True,
    },
    {
        'title': 'Amateur Night Session',
        'description': 'Authentic amateur content from verified creators',
        'duration': 920,
        'views': 32000,
        'likes': 1450,
        'category_slug': 'amateur',
        'tags': ['amateur', 'homemade', 'authentic'],
        'access_level': 'public',
        'is_premium': False,
    },
    {
        'title': 'Sensual Dance Performance',
        'description': 'Artistic dance performance with beautiful choreography',
        'duration': 480,
        'views': 67000,
        'likes': 2100,
        'category_slug': 'solo',
        'tags': ['dance', 'artistic', 'beautiful'],
        'access_level': 'public',
        'is_premium': False,
    },
    {
        'title': 'Couples Intimacy Guide',
        'description': 'Educational content for couples looking to enhance intimacy',
        'duration': 1800,
        'views': 89000,
        'likes': 3200,
        'category_slug': 'couple',
        'tags': ['educational', 'couple', 'romantic'],
        'access_level': 'subscribers',
        'is_premium': False,
    },
    {
        'title': 'Asian Beauty Showcase',
        'description': 'Celebrating beauty and elegance in Asian culture',
        'duration': 600,
        'views': 54000,
        'likes': 1800,
        'category_slug': 'asian',
        'tags': ['asian', 'beautiful', 'elegant'],
        'access_level': 'public',
        'is_premium': False,
    },
    {
        'title': 'Latina Passion',
        'description': 'Passionate performance celebrating Latina culture',
        'duration': 750,
        'views': 41000,
        'likes': 1650,
        'category_slug': 'latina',
        'tags': ['latina', 'passionate', 'culture'],
        'access_level': 'public',
        'is_premium': False,
    },
    {
        'title': 'VR Experience Demo',
        'description': 'Immersive VR content showcase and demonstration',
        'duration': 360,
        'views': 15000,
        'likes': 720,
        'category_slug': 'vr',
        'tags': ['vr', 'immersive', 'technology'],
        'access_level': 'pay_per_view',
        'is_premium': True,
        'price': 4.99,
    },
    {
        'title': 'Ebony Goddess',
        'description': 'Celebrating natural beauty and confidence',
        'duration': 680,
        'views': 72000,
        'likes': 2400,
        'category_slug': 'ebony',
        'tags': ['ebony', 'beautiful', 'confident'],
        'access_level': 'public',
        'is_premium': False,
    },
    {
        'title': 'Fetish Fashion Show',
        'description': 'Artistic fashion showcase with fetish elements',
        'duration': 540,
        'views': 28000,
        'likes': 980,
        'category_slug': 'fetish',
        'tags': ['fetish', 'fashion', 'artistic'],
        'access_level': 'subscribers',
        'is_premium': True,
    },
]

print("🎬 Creating sample adult content videos...")

for video_data in sample_videos:
    # Check if video already exists
    if Video.objects.filter(title=video_data['title']).exists():
        print(f"⚠️  Video '{video_data['title']}' already exists, skipping...")
        continue
    
    # Find category
    category = None
    try:
        category = Category.objects.get(slug=video_data['category_slug'])
    except Category.DoesNotExist:
        category = categories[0] if categories else None
    
    # Create video
    video = Video.objects.create(
        creator=user,
        title=video_data['title'],
        description=video_data['description'],
        duration=video_data['duration'],
        views=video_data['views'],
        likes=video_data['likes'],
        status='published',
        access_level=video_data['access_level'],
        is_premium=video_data['is_premium'],
        price=video_data.get('price'),
        published_at=timezone.now(),
        thumbnail=f'https://via.placeholder.com/300x200/{random.choice(["ff6b6b", "4ecdc4", "45b7d1", "96ceb4", "feca57", "ff9ff3", "54a0ff"])}/ffffff?text={video_data["title"][:8]}'
    )
    
    # Add category
    if category:
        video.categories.add(category)
    
    # Add tags
    for tag_name in video_data['tags']:
        try:
            tag = Tag.objects.get(name=tag_name)
            video.tags.add(tag)
        except Tag.DoesNotExist:
            pass
    
    print(f"✅ Created: {video.title} ({video.access_level})")

print(f"\n🎯 Sample videos created successfully!")
print(f"📧 Login with: testcreator@example.com / testpass123")
print(f"🌐 Visit: http://localhost:3000")
print(f"🔍 Explore categories at: http://localhost:3000/explore")
print(f"📤 Upload videos at: http://localhost:3000/dashboard/upload")
