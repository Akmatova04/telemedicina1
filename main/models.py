

from django.db import models


class Doctor(models.Model):

    name = models.CharField(max_length=200)
    specialty = models.CharField(max_length=300)
    image = models.ImageField(upload_to='doctors/')
    bio = models.JSONField(default=dict, blank=True, null=True) 


    online_consultation_price = models.DecimalField(
        max_digits=10, 
        decimal_places=2, 
        default=0.00
    )


    ask_question_price = models.DecimalField(
        max_digits=10, 
        decimal_places=2, 
        default=0.00
    )


    whatsapp_number = models.CharField(
        max_length=20, 
        blank=True,  
        help_text="Эл аралык форматта, бирок '+' белгиси жок. Мисалы: 996555123456"
    )

  
    is_active = models.BooleanField(default=True)


    def __str__(self):
        return self.name

class Review(models.Model):
    doctor = models.ForeignKey(Doctor, related_name='reviews', on_delete=models.CASCADE)
    text = models.TextField()

    def __str__(self):
        return f"Review for {self.doctor.name}"