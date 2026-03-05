import os
os.environ.setdefault('DJANGO_SETTINGS_MODULE','issueflow_project.settings')
import django
django.setup()
from django.contrib.auth.models import Group
print('Groups', list(Group.objects.values_list('name', flat=True)))
