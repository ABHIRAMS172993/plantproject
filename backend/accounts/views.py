from rest_framework import generics, permissions, status
from rest_framework.response import Response

from .models import SellerProfile
from .serializers import (
    CustomUserSerializer,
    SellerProfileSerializer,
    UserRegistrationSerializer,
)


class RegisterView(generics.CreateAPIView):
    """Register a new Buyer or Seller (with SellerProfile when role='SELLER')."""

    serializer_class = UserRegistrationSerializer
    permission_classes = [permissions.AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        output = CustomUserSerializer(user).data
        return Response(output, status=status.HTTP_201_CREATED)


class SellerListView(generics.ListAPIView):
    """List neighbourhood seller profiles."""

    queryset = SellerProfile.objects.select_related('user').order_by('-created_at')
    serializer_class = SellerProfileSerializer
    permission_classes = [permissions.AllowAny]
