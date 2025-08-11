from django.urls import path, include
from rest_framework import routers
from .views import CustomerViewSet, AccountViewSet, TransactionViewSet

router = routers.DefaultRouter()
router.register(r'customers', CustomerViewSet)
router.register(r'accounts', AccountViewSet)
router.register(r'transactions', TransactionViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
