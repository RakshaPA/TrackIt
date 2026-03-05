# issues/urls.py
from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from .views import (
    RegisterView,
    LoginView,
    UserListView,
    MeView,
    IssueListCreateView,
    IssueDetailView,
)

urlpatterns = [
    path('register/',        RegisterView.as_view(),      name='register'),
    path('token/',           LoginView.as_view(),         name='login'),
    path('token/refresh/',   TokenRefreshView.as_view(),  name='token_refresh'),
    path('users/',           UserListView.as_view(),      name='user_list'),
    path('users/me/',        MeView.as_view(),            name='user_me'),
    path('issues/',          IssueListCreateView.as_view(),   name='issue_list_create'),
    path('issues/<int:pk>/', IssueDetailView.as_view(),       name='issue_detail'),
]