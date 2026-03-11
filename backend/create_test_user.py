import os
import django
import sys

# Setup Django
sys.path.append('/Users/sai/Desktop/Work/Projects/Firehub/backend')
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'erostream.settings')
django.setup()

from users.models import User

# Create test creator user
user, created = User.objects.get_or_create(
    email='testcreator@example.com',
    defaults={
        'display_name': 'Test Creator',
        'user_type': 'creator',
        'verification_status': 'verified',
        'username': 'testcreator'
    }
)

if created:
    user.set_password('testpass123')
    user.save()
    print(f"✅ Created test user: {user.email}")
    print(f"📧 Email: testcreator@example.com")
    print(f"🔑 Password: testpass123")
else:
    print(f"✅ Test user already exists: {user.email}")
    print(f"📧 Email: testcreator@example.com")
    print(f"🔑 Password: testpass123")

print(f"🎯 You can now login and upload videos!")
