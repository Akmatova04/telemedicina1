

from rest_framework import viewsets
from .models import Doctor

from .serializers import DoctorListSerializer, DoctorDetailSerializer 

class DoctorViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Doctor.objects.filter(is_active=True) 


    def get_serializer_class(self):

        if self.action == 'list':
            return DoctorListSerializer

        return DoctorDetailSerializer