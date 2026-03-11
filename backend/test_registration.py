import os
import django
import sys

# Setup Django
sys.path.append('/Users/sai/Desktop/Work/Projects/Firehub/backend')
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'erostream.settings')
django.setup()

from users.models import User
from users.serializers import UserRegistrationSerializer

# Test registration data
test_data = {
    'email': 'newviewer@example.com',
    'display_name': 'New Viewer',
    'password': 'testpass123',
    'password_confirm': 'testpass123',
    'user_type': 'viewer'
}

print("Testing registration with data:", test_data)

# Test the serializer
serializer = UserRegistrationSerializer(data=test_data)

if serializer.is_valid():
    try:
        user = serializer.save()
        print(f"✅ Registration successful: {user.email}")
    except Exception as e:
        print(f"❌ Registration failed: {e}")
else:
    print(f"❌ Validation errors: {serializer.errors}")

print("\n📧 Login with existing user: testcreator@example.com / testpass123")
print("🌐 Visit: http://localhost:3000")
