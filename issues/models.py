# issues/models.py
from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    ROLE_CHOICES = [
        ('tester',    'Tester'),
        ('developer', 'Developer'),
        ('manager',   'Manager'),
    ]
    name  = models.CharField(max_length=150, blank=True)
    email = models.EmailField(unique=True)
    role  = models.CharField(max_length=20, choices=ROLE_CHOICES, default='tester')

    USERNAME_FIELD  = 'email'
    REQUIRED_FIELDS = ['username']

    def __str__(self):
        return f"{self.email} ({self.role})"


class Issue(models.Model):
    STATUS_CHOICES = [
        ('open',        'Open'),
        ('assigned',    'Assigned'),
        ('in_progress', 'In Progress'),
        ('resolved',    'Resolved'),
        ('closed',      'Closed'),
        ('reopened',    'Reopened'),
    ]
    PRIORITY_CHOICES = [
        ('low',    'Low'),
        ('medium', 'Medium'),
        ('high',   'High'),
    ]
    SEVERITY_CHOICES = [
        ('minor',    'Minor'),
        ('medium',   'Medium'),
        ('critical', 'Critical'),
    ]

    title       = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    status      = models.CharField(max_length=20, choices=STATUS_CHOICES,    default='open')
    priority    = models.CharField(max_length=10, choices=PRIORITY_CHOICES,  default='medium')
    severity    = models.CharField(max_length=10, choices=SEVERITY_CHOICES,  default='medium')

    created_by  = models.ForeignKey(User, on_delete=models.CASCADE,
                                    related_name='reported_issues')
    assigned_to = models.ForeignKey(User, on_delete=models.SET_NULL,
                                    null=True, blank=True,
                                    related_name='assigned_issues')
    created_at  = models.DateTimeField(auto_now_add=True)
    updated_at  = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title