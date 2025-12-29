#!/usr/bin/env python
"""
Script to set a password for the admin superuser
"""
import os
import sys
import django

# Setup Django
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'agcf_voyage.settings')
django.setup()

from django.contrib.auth import get_user_model

User = get_user_model()

# Set this password for the admin user
ADMIN_PASSWORD = 'admin123'  # Change this to your desired password

def set_admin_password():
    """Set password for admin user"""
    try:
        admin_user = User.objects.get(username='admin')
        admin_user.set_password(ADMIN_PASSWORD)
        admin_user.save()
        print("=" * 60)
        print("✓ Admin password updated successfully!")
        print("=" * 60)
        print(f"Username: admin")
        print(f"Email: {admin_user.email}")
        print(f"Password: {ADMIN_PASSWORD}")
        print("=" * 60)
        print("You can now login to the admin panel at:")
        print("http://127.0.0.1:8000/admin/")
        print("=" * 60)
        return True
    except User.DoesNotExist:
        print("✗ Admin user not found. Creating new admin user...")
        try:
            User.objects.create_superuser(
                username='admin',
                email='admin@agcf-voyages.com',
                password=ADMIN_PASSWORD
            )
            print("=" * 60)
            print("✓ Admin user created successfully!")
            print("=" * 60)
            print(f"Username: admin")
            print(f"Email: admin@agcf-voyages.com")
            print(f"Password: {ADMIN_PASSWORD}")
            print("=" * 60)
            return True
        except Exception as e:
            print(f"✗ Error creating admin user: {e}")
            return False
    except Exception as e:
        print(f"✗ Error: {e}")
        return False

if __name__ == '__main__':
    set_admin_password()

