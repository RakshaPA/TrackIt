# issues/serializers.py
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from .models import User, Issue


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=6)

    class Meta:
        model  = User
        fields = ['name', 'email', 'password', 'role']

    def validate(self, data):
        email = data.get('email', '').lower().strip()
        role  = data.get('role', '')

        # Block: same email + same role
        if User.objects.filter(email=email, role=role).exists():
            raise serializers.ValidationError(
                f"An account with this email already exists as a {role}. "
                f"Please use a different email, or choose a different role."
            )
        return data

    def create(self, validated_data):
        email = validated_data['email'].lower().strip()
        role  = validated_data.get('role', 'tester')
        name  = validated_data.get('name', '')

        # username = email_role makes it unique per email+role combination
        username = f"{email}_{role}"

        user = User.objects.create_user(
            username=username,
            email=email,
            password=validated_data['password'],
            name=name,
            role=role,
        )
        return user


class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token['role']     = user.role
        token['name']     = user.name or user.email
        token['email']    = user.email
        token['username'] = user.username
        return token


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model  = User
        fields = ['id', 'name', 'email', 'role', 'username']


class IssueSerializer(serializers.ModelSerializer):
    created_by_name  = serializers.SerializerMethodField()
    assigned_to_name = serializers.SerializerMethodField()

    class Meta:
        model  = Issue
        fields = [
            'id', 'title', 'description', 'status', 'priority', 'severity',
            'created_by', 'created_by_name',
            'assigned_to', 'assigned_to_name',
            'created_at', 'updated_at',
        ]
        read_only_fields = ['created_by', 'created_at', 'updated_at']

    def get_created_by_name(self, obj):
        try:
            return obj.created_by.name or obj.created_by.email
        except Exception:
            return None

    def get_assigned_to_name(self, obj):
        try:
            return obj.assigned_to.name or obj.assigned_to.email if obj.assigned_to else None
        except Exception:
            return None