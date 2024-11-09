import uuid
from django.db import models
from django.contrib.auth.models import AbstractUser
#from django.contrib.auth.models import User
from django.utils import timezone


class PrimaryUUID(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)

    class Meta:
        abstract = True


class CustomUser(PrimaryUUID, AbstractUser):
    pass


class TrackUser(models.Model):
    created_by = models.ForeignKey(CustomUser, related_name='created_%(class)s_set', on_delete=models.SET_NULL, null=True)
    updated_by = models.ForeignKey(CustomUser, related_name='updated_%(class)s_set', on_delete=models.SET_NULL, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True



class Role(PrimaryUUID, TrackUser):
    ROLE_CHOICES = (
        ('admin', 'Admin'),
        ('organization', 'Organization'),
        ('user', 'User'),
    )
    name = models.CharField(max_length=20, choices=ROLE_CHOICES, unique=True)

    def __str__(self):
        return self.get_name_display()


class UserRole(PrimaryUUID, TrackUser):
    user = models.ForeignKey(CustomUser, on_delete=models.CASCADE)
    role = models.ForeignKey(Role, on_delete=models.CASCADE)

    class Meta:
        unique_together = ('user', 'role')

