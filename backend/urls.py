from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenRefreshView

from backend.users.views import CustomTokenObtainPairView
from backend.leads.views import LeadViewSet
# Add other viewsets later like:
# from tenants.views import TenantViewSet
# from campaigns.views import CampaignViewSet

router = DefaultRouter()

# Register all API ViewSets here
router.register(r'leads', LeadViewSet, basename='leads')
# router.register(r'tenants', TenantViewSet, basename='tenants')
# router.register(r'campaigns', CampaignViewSet, basename='campaigns')

urlpatterns = [
    # Admin panel
    path('admin/', admin.site.urls),

    # JWT Authentication
    path('api/token/', CustomTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    # API Routes
    path('api/', include(router.urls)),
]