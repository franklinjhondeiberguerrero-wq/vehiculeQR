from rest_framework import serializers
from .models import fichasDeVehiculos
 
class fichaDeVehiculosSerializer(serializers.ModelSerializer):
    class Meta:
        model = fichasDeVehiculos
        fields = "__all__"
        
        #fields = ("id", "marca", "ano", "pais", "estado", "numeroDePlaca", "kilometrajeInicialEnSistema", "kilometrajeActual", "trabajadoEnLocal")