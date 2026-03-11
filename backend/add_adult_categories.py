import os
import django
import sys

# Setup Django
sys.path.append('/Users/sai/Desktop/Work/Projects/Firehub/backend')
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'erostream.settings')
django.setup()

from content.models import Category, Tag

# Comprehensive adult content categories based on PRD with alternate names
adult_categories = [
    # Popular Categories
    {'name': 'Amateur', 'slug': 'amateur', 'description': 'Homemade, Real Couples, User-Submitted content', 'order': 1},
    {'name': 'MILF', 'slug': 'milf', 'description': 'Cougar, Sexy Mom, Mature Woman content', 'order': 2},
    {'name': 'Teen (18+)', 'slug': 'teen-18plus', 'description': 'Young, Barely Legal, 18+ verified content', 'order': 3},
    {'name': 'BBW', 'slug': 'bbw', 'description': 'Curvy, Plus Size, Thick, Voluptuous performers', 'order': 4},
    {'name': 'Big Tits', 'slug': 'big-tits', 'description': 'Busty, Large Breasts, Huge Boobs content', 'order': 5},
    {'name': 'Anal', 'slug': 'anal', 'description': 'Butt Stuff, Backdoor, Rear Entry content', 'order': 6},
    
    # Orientation Categories
    {'name': 'Lesbian', 'slug': 'lesbian', 'description': 'Girl-on-Girl, Sapphic, WLW (Women Loving Women)', 'order': 7},
    {'name': 'Gay', 'slug': 'gay', 'description': 'Gay male, MLM (Men Loving Men) content', 'order': 8},
    {'name': 'Transgender', 'slug': 'transgender', 'description': 'Trans, TG, Genderfluid Actor content', 'order': 9},
    {'name': 'Couple', 'slug': 'couple', 'description': 'Real couples, relationship content', 'order': 10},
    
    # Ethnicity Categories
    {'name': 'Ebony', 'slug': 'ebony', 'description': 'Black, African-American, Brown-Skinned performers', 'order': 11},
    {'name': 'Asian', 'slug': 'asian', 'description': 'Japanese, Korean, Chinese, East Asian performers', 'order': 12},
    {'name': 'Latina', 'slug': 'latina', 'description': 'Hispanic, Latin American performers', 'order': 13},
    {'name': 'Interracial', 'slug': 'interracial', 'description': 'Mixed Race, Ebony & White, IR content', 'order': 14},
    
    # Content Style Categories
    {'name': 'Blowjob', 'slug': 'blowjob', 'description': 'BJ, Oral Sex, Head, Mouth Action', 'order': 15},
    {'name': 'Facial', 'slug': 'facial', 'description': 'Money Shot, Cum on Face, Finishing Move', 'order': 16},
    {'name': 'Creampie', 'slug': 'creampie', 'description': 'Internal Cumshot, Finished Inside, Cream-Filled', 'order': 17},
    {'name': 'Squirt', 'slug': 'squirt', 'description': 'Female Ejaculation, Wet Orgasm, Splash content', 'order': 18},
    {'name': 'Hardcore', 'slug': 'hardcore', 'description': 'Rough, Intense, No Limits content', 'order': 19},
    {'name': 'Solo Female', 'slug': 'solo-female', 'description': 'Self-Pleasure, Masturbation, Alone Time', 'order': 20},
    
    # Group & Multi-Partner
    {'name': 'Threesome', 'slug': 'threesome', 'description': 'MFF, MMF, Group of Three content', 'order': 21},
    {'name': 'Gangbang', 'slug': 'gangbang', 'description': 'Orgy, Group Sex, Multiple Partners', 'order': 22},
    
    # Fetish & Kink
    {'name': 'Fetish', 'slug': 'fetish', 'description': 'Kink, Taboo, Niche, Extreme Preference', 'order': 23},
    {'name': 'BDSM', 'slug': 'bdsm', 'description': 'Bondage, Discipline, Dominance, Submission', 'order': 24},
    {'name': 'Cuckold', 'slug': 'cuckold', 'description': 'Hotwife, Watching, Bull & Cuck scenarios', 'order': 25},
    {'name': 'Voyeur', 'slug': 'voyeur', 'description': 'Hidden Cam, Spy View, Watching Others', 'order': 26},
    {'name': 'Public', 'slug': 'public', 'description': 'Outdoor, Exhibitionist, In Public spaces', 'order': 27},
    
    # Role Play & Fantasy
    {'name': 'Schoolgirl', 'slug': 'schoolgirl', 'description': 'Student Roleplay, Uniform Fetish, Teen Cosplay', 'order': 28},
    {'name': 'POV', 'slug': 'pov', 'description': 'First Person, Through My Eyes, Camera View', 'order': 29},
    
    # Technology & Premium
    {'name': 'VR', 'slug': 'vr', 'description': 'Virtual Reality, Immersive content', 'order': 30},
    {'name': 'Live Cam', 'slug': 'live-cam', 'description': 'Live streaming, Real-time interaction', 'order': 31},
    {'name': 'Premium', 'slug': 'premium', 'description': 'Exclusive, High-quality, Professional content', 'order': 32},
    {'name': 'Compilation', 'slug': 'compilation', 'description': 'Best Of, Highlights, Clip Collection', 'order': 33},
]

# Enhanced popular tags with alternate names
popular_tags = [
    # Physical attributes
    'hot', 'sexy', 'beautiful', 'gorgeous', 'stunning',
    'blonde', 'brunette', 'redhead', 'black-hair',
    'big-tits', 'huge-boobs', 'busty', 'small-tits', 'petite-tits',
    'big-ass', 'huge-ass', 'bubble-butt', 'thick-ass',
    'petite', 'tiny', 'small', 'curvy', 'thick', 'voluptuous',
    'tall', 'short', 'athletic', 'fit', 'muscular',
    'tattoo', 'tattooed', 'piercing', 'pierced',
    
    # Actions & Activities
    'orgasm', 'cumming', 'climax', 'multiple-orgasms',
    'creampie', 'internal-cumshot', 'cream-filled',
    'facial', 'money-shot', 'cum-on-face',
    'cumshot', 'ejaculation', 'finish',
    'squirting', 'female-ejaculation', 'wet-orgasm',
    'masturbation', 'self-pleasure', 'solo-play',
    'fingering', 'touching', 'rubbing',
    
    # Intensity & Style
    'rough', 'hard', 'intense', 'extreme',
    'gentle', 'soft', 'tender', 'sensual',
    'romantic', 'passionate', 'intimate',
    'hardcore', 'rough-sex', 'aggressive',
    'softcore', 'erotic', 'artistic',
    
    # Locations & Settings
    'public', 'outdoor', 'outside', 'nature',
    'homemade', 'amateur', 'real',
    'professional', 'studio', 'high-quality',
    'bedroom', 'shower', 'bathroom', 'kitchen',
    'beach', 'pool', 'car', 'office',
    'party', 'club', 'hotel',
    
    # Camera & POV
    'pov', 'first-person', 'camera-view',
    'voyeur', 'hidden-cam', 'spy-cam',
    'exhibitionist', 'public-display', 'showing-off',
    
    # Clothing & Accessories
    'roleplay', 'role-play', 'fantasy',
    'cosplay', 'costume', 'dress-up',
    'uniform', 'schoolgirl', 'nurse', 'secretary',
    'lingerie', 'sexy-lingerie', 'underwear',
    'nude', 'naked', 'undressed', 'topless',
    'stockings', 'pantyhose', 'heels', 'boots',
    
    # Toys & Equipment
    'toys', 'sex-toys', 'adult-toys',
    'dildo', 'vibrator', 'toy-play',
    'massage', 'oil', 'lotion',
    
    # Quality & Special
    'compilation', 'best-of', 'highlights',
    'vintage', 'retro', 'classic',
    'exclusive', 'premium', 'vip',
    'verified', 'authenticated', 'real',
    'new', 'latest', 'fresh', 'recent',
    'popular', 'trending', 'viral', 'famous'
]

print("🏷️ Adding comprehensive adult content categories...")
created_categories = 0
for cat_data in adult_categories:
    category, created = Category.objects.get_or_create(
        slug=cat_data['slug'],
        defaults={
            'name': cat_data['name'],
            'description': cat_data['description'],
            'is_active': True,
            'order': cat_data.get('order', 0)
        }
    )
    if created:
        created_categories += 1
        print(f"✅ Created category: {category.name}")
    else:
        # Update existing category with new description and order
        category.description = cat_data['description']
        category.order = cat_data.get('order', 0)
        category.save()
        print(f"📝 Updated category: {category.name}")

print(f"\n🏷️ Adding enhanced popular tags...")
created_tags = 0
for tag_name in popular_tags:
    tag, created = Tag.objects.get_or_create(
        name=tag_name,
        defaults={'slug': tag_name.replace(' ', '-').replace('_', '-')}
    )
    if created:
        created_tags += 1
        print(f"✅ Created tag: {tag.name}")

print(f"\n🎯 Processed {len(adult_categories)} categories ({created_categories} new) and {len(popular_tags)} tags ({created_tags} new)!")
print("✨ Your platform now has comprehensive adult content categorization with alternate names!")
print("🔍 Categories include popular terms, orientations, ethnicities, styles, and premium content types.")
