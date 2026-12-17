from django.urls import path

from .views import RegisterView, SellerListView

urlpatterns = [
    path('register/', RegisterView.as_view(), name='account-register'),
    path('sellers/', SellerListView.as_view(), name='seller-list'),
]
