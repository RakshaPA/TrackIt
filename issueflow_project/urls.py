# issueflow_project/urls.py  — REPLACE your existing file with this
from django.contrib import admin
from django.urls    import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/',   include('issues.urls')),
]