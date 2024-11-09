from rest_framework import serializers
from rest_framework import status
# from django.contrib.auth.models import User
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from .models import Role, UserRole, CustomUser
from backend.utils.constant import credentials_error_msg, non_existent_user_msg, username_already_taken, email_already_exists
from backend.utils.custom_execption import ValidationError


class RoleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Role
        fields = ('id', 'name', 'created_by', 'updated_by', 'created_at', 'updated_at')


class UserRoleSerializer(serializers.ModelSerializer):
    role = RoleSerializer()

    class Meta:
        model = UserRole
        fields = ('id', 'user', 'role', 'created_by', 'updated_by', 'created_at', 'updated_at')


class CustomUserSerializer(serializers.ModelSerializer):
    roles = UserRoleSerializer(source='userrole_set', many=True, read_only=True)

    class Meta:
        model = CustomUser
        fields = ('id', 'username', 'email', 'password', 'roles')
        extra_kwargs = {'password': {'write_only': True}, 'email': {'required': True}}

    def validate(self, attrs):
        # Custom validation for username
        if CustomUser.objects.filter(username=attrs['username']).exists():
            raise ValidationError(username_already_taken, status.HTTP_400_BAD_REQUEST)

        # Custom validation for email
        if CustomUser.objects.filter(email=attrs['email']).exists():
            raise ValidationError(email_already_exists, status.HTTP_400_BAD_REQUEST)

        return attrs

    def create(self, validated_data):
        # Determine role or use default
        role_name = 'user'
        role = Role.objects.get(name=role_name)
        user = CustomUser.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )
        user.userrole_set.create(role=role)
        return user


class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):

    def validate(self, attrs):
        # Check if the user exists
        try:
            user = CustomUser.objects.get(username=attrs['username'])
        except CustomUser.DoesNotExist:
            # raise serializers.ValidationError(non_existent_user_msg)
            raise ValidationError(non_existent_user_msg, status.HTTP_401_UNAUTHORIZED)

        # Validate credentials
        if not user.check_password(attrs['password']):
            # raise serializers.ValidationError(credentials_error_msg)
            raise ValidationError(credentials_error_msg, status.HTTP_401_UNAUTHORIZED)
        data = super().validate(attrs)
        return data

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        # Add custom claims
        roles = user.userrole_set.values_list('role__name', flat=True)
        token['roles'] = list(roles)
        return token
