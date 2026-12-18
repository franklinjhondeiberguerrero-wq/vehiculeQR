from django.urls import path, include

from rest_framework import routers
from . import views

# Crear el router para generar los
# urls en base al rest_framework
router = routers.DefaultRouter()
# Se registra la view de las fichas de vehiculos
router.register(r"fichasDeVehiculos", views.fichasDeVehiculosView, "fichasDeVehiculos")

app_name = "main"  # es el "namespace", como la forma de django de reconocerlo


urlpatterns = [
    path("", views.main, name="main"),
    path("qr/", views.createQr, name="createQr"),
    path("consultQr/<str:hashOfQr>/", views.consultQr, name="consultQr"),
    
    # API
    path("api/v1/", include(router.urls))
]