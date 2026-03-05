# issues/admin.py
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User, Issue


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display  = ['email', 'name', 'role', 'is_staff']
    list_filter   = ['role', 'is_staff']
    search_fields = ['email', 'name']
    ordering      = ['email']

    fieldsets = BaseUserAdmin.fieldsets + (
        ('Role Info', {'fields': ('name', 'role')}),
    )


@admin.register(Issue)
class IssueAdmin(admin.ModelAdmin):
    list_display  = ['title', 'status', 'priority', 'created_by', 'assigned_to', 'created_at']
    list_filter   = ['status', 'priority', 'severity']
    search_fields = ['title', 'description']
    ordering      = ['-created_at']