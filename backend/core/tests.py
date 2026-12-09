from django.contrib.auth.models import User
from django.test import TestCase
from rest_framework.test import APIClient

from .models import SiteSettings
from .serializers import SiteSettingsSerializer


class SiteSettingsContactPhoneTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.admin = User.objects.create_superuser(
            username='admin_test',
            email='admin@example.com',
            password='password123',
        )
        self.settings = SiteSettings.objects.create(
            site_name='Paramarsh Construction',
            contact_email='cparamarsh@gmail.com',
            contact_phone='+91 9909579656',
        )

    def test_serializer_strips_whitespace_contact_phone(self):
        serializer = SiteSettingsSerializer(
            instance=self.settings,
            data={'contact_phone': '   '},
            partial=True,
        )
        self.assertTrue(serializer.is_valid(), serializer.errors)
        updated = serializer.save()
        self.assertEqual(updated.contact_phone, '')

    def test_public_settings_api_reflects_empty_and_valid_phone(self):
        self.client.force_authenticate(user=self.admin)

        # Clear contact_phone via PATCH (matching admin dashboard behavior)
        res = self.client.patch(
            f'/api/settings/{self.settings.id}/',
            {'contact_phone': ''},
            format='json',
        )
        self.assertEqual(res.status_code, 200)

        self.client.force_authenticate(user=None)
        public_res = self.client.get('/api/settings/')
        self.assertEqual(public_res.status_code, 200)
        self.assertEqual(public_res.data[0]['contact_phone'], '')

        # Set a valid contact_phone again
        self.client.force_authenticate(user=self.admin)
        res = self.client.patch(
            f'/api/settings/{self.settings.id}/',
            {'contact_phone': '+91 9909579656'},
            format='json',
        )
        self.assertEqual(res.status_code, 200)

        self.client.force_authenticate(user=None)
        public_res = self.client.get('/api/settings/')
        self.assertEqual(public_res.status_code, 200)
        self.assertEqual(public_res.data[0]['contact_phone'], '+91 9909579656')
