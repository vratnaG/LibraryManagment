from django.shortcuts import render
from rest_framework import generics
# from django.contrib.auth.models import User
from rest_framework import serializers
from rest_framework import status
from rest_framework.response import Response
from django.contrib.auth import get_user_model
from .serializers import CustomUserSerializer, CustomTokenObtainPairSerializer
from rest_framework_simplejwt.views import TokenObtainPairView
from backend.utils.custom_execption import ValidationError
from backend.utils.constant import internal_server_error
from backend.utils.constant import username_already_taken


User = get_user_model()


class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = CustomUserSerializer
    authentication_classes = []  # Ensure no authentication classes are used
    permission_classes = []  # Ensure no permission classes are used

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user, updated_by=self.request.user)

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        try:
            serializer.is_valid(raise_exception=True)
            serializer.save()
        # except serializers.ValidationError as e:
        except ValidationError as e:
            return Response({'detail': e.message}, status=e.status)
        except serializers.ValidationError as e:
            return Response({'detail': username_already_taken}, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            return Response({'detail': internal_server_error}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

        return Response(serializer.validated_data, status=status.HTTP_201_CREATED)


class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer
    authentication_classes = []  # Ensure no authentication classes are used
    permission_classes = []  # Ensure no permission classes are used

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        try:
            serializer.is_valid(raise_exception=True)
        # except serializers.ValidationError as e:
        except ValidationError as e:
            return Response({'detail': e.message}, status=e.status)
        except Exception as e:
            return Response({'detail': internal_server_error}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

        return Response(serializer.validated_data, status=status.HTTP_200_OK)
