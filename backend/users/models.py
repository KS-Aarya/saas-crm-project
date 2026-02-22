from django.contrib.auth.models import AbstractUser
from django.db import models
from backend.tenants.models import Tenant


class User(AbstractUser):

    ROLE_CHOICES = [
        ('SUPER_ADMIN', 'Super Admin'),
        ('TENANT_ADMIN', 'Tenant Admin'),
        ('SALES', 'Sales Manager'),
        ('MARKETING', 'Marketing Manager'),
        ('ANALYST', 'Analyst'),
        ('VIEWER', 'Viewer'),
    ]

    role = models.CharField(
        max_length=30,
        choices=ROLE_CHOICES,
        default='VIEWER'
    )

    # 🔥 IMPORTANT FOR SAAS
    tenant = models.ForeignKey(
        Tenant,
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name="users"
    )

    def __str__(self):
        return self.username