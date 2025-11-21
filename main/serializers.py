

from rest_framework import serializers
from .models import Doctor, Review

class ReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = '__all__'


class DoctorListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Doctor
        fields = [
            'id', 
            'name', 
            'specialty', 
            'image',
            'online_consultation_price',
            'ask_question_price',
            'whatsapp_number',
        ]


class DoctorDetailSerializer(serializers.ModelSerializer):
    reviews = ReviewSerializer(many=True, read_only=True)
    
    class Meta:
        model = Doctor
        fields = [
            'id', 
            'name', 
            'specialty', 
            'image', 
            'bio', 
            'reviews',
            'online_consultation_price',
            'ask_question_price',
            'whatsapp_number',
        ]