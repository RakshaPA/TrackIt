# issues/views.py
from rest_framework              import generics, permissions, filters, status
from rest_framework.response     import Response
from rest_framework.views        import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from django_filters.rest_framework   import DjangoFilterBackend

from .models      import User, Issue
from .serializers import (
    RegisterSerializer,
    UserSerializer,
    IssueSerializer,
)


# ── Register ──────────────────────────────────────────────────
class RegisterView(generics.CreateAPIView):
    queryset           = User.objects.all()
    serializer_class   = RegisterSerializer
    permission_classes = [permissions.AllowAny]


# ── Login ─────────────────────────────────────────────────────
class LoginView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        email    = request.data.get('email', '').lower().strip()
        password = request.data.get('password', '')

        if not email or not password:
            return Response(
                {'detail': 'Email and password are required.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Find all accounts with this email (could be multiple roles)
        users = User.objects.filter(email=email)

        if not users.exists():
            return Response(
                {'detail': 'No account found with this email. Please create an account.'},
                status=status.HTTP_404_NOT_FOUND
            )

        # Find the one where password matches
        matched_user = None
        for u in users:
            if u.check_password(password):
                matched_user = u
                break

        if not matched_user:
            return Response(
                {'detail': 'Incorrect password.'},
                status=status.HTTP_401_UNAUTHORIZED
            )

        # Build JWT
        refresh = RefreshToken.for_user(matched_user)
        refresh['role']  = matched_user.role
        refresh['name']  = matched_user.name or matched_user.email
        refresh['email'] = matched_user.email

        return Response({
            'access':  str(refresh.access_token),
            'refresh': str(refresh),
            'role':    matched_user.role,
            'name':    matched_user.name or matched_user.email,
            'email':   matched_user.email,
        })


# ── Users ─────────────────────────────────────────────────────
class UserListView(generics.ListAPIView):
    serializer_class   = UserSerializer
    permission_classes = [permissions.IsAuthenticated]
    filter_backends    = [DjangoFilterBackend]
    filterset_fields   = ['role']

    def get_queryset(self):
        return User.objects.all()


class MeView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        return Response(UserSerializer(request.user).data)


# ── Issues ────────────────────────────────────────────────────
class IssueListCreateView(generics.ListCreateAPIView):
    serializer_class   = IssueSerializer
    permission_classes = [permissions.IsAuthenticated]
    filter_backends    = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields   = ['status', 'priority', 'assigned_to']
    search_fields      = ['title', 'description']

    def get_queryset(self):
        user = self.request.user
        if user.role == 'developer':
            return Issue.objects.filter(assigned_to=user).order_by('-created_at')
        if user.role == 'tester':
            return Issue.objects.filter(created_by=user).order_by('-created_at')
        return Issue.objects.all().order_by('-created_at')

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user, status='open')


class IssueDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class   = IssueSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'developer':
            return Issue.objects.filter(assigned_to=user)
        if user.role == 'tester':
            return Issue.objects.filter(created_by=user)
        return Issue.objects.all()