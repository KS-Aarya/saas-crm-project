from django.db import models
from django.conf import settings
from backend.tenants.models import Tenant


class Lead(models.Model):

    STATUS_CHOICES = [
        ('NEW', 'New'),
        ('CONTACTED', 'Contacted'),
        ('WON', 'Won'),
        ('LOST', 'Lost'),
    ]

    name = models.CharField(max_length=100)
    email = models.EmailField()
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='NEW'
    )

    # 🔥 Multi-tenant fields
    tenant = models.ForeignKey(
        Tenant,
        on_delete=models.CASCADE,
        related_name="leads"
    )

    assigned_to = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="assigned_leads"
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name