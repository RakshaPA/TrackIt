# issues/apps.py
from django.apps import AppConfig


class IssuesConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'issues'

    def ready(self):
        # Wrap in try/except so it never crashes on first run before migrations
        try:
            from django.contrib.auth.models import Group, Permission
            from django.contrib.contenttypes.models import ContentType
            from django.db import connection
            from .models import Issue

            # Only run if tables actually exist
            if 'django_content_type' not in connection.introspection.table_names():
                return

            ct = ContentType.objects.get_for_model(Issue)

            perms = {
                'add_issue':    'Can add issue',
                'change_issue': 'Can change issue',
                'delete_issue': 'Can delete issue',
                'view_issue':   'Can view issue',
                'assign_issue': 'Can assign issue',
            }
            for codename, name in perms.items():
                Permission.objects.get_or_create(
                    codename=codename, name=name, content_type=ct
                )

            groups = {
                'Manager':   ['add_issue', 'change_issue', 'delete_issue', 'view_issue', 'assign_issue'],
                'Developer': ['view_issue', 'change_issue'],
                'Tester':    ['add_issue', 'view_issue'],
            }
            for group_name, perm_list in groups.items():
                group, _ = Group.objects.get_or_create(name=group_name)
                for perm in perm_list:
                    try:
                        p = Permission.objects.get(codename=perm, content_type=ct)
                        group.permissions.add(p)
                    except Permission.DoesNotExist:
                        pass
        except Exception:
            pass