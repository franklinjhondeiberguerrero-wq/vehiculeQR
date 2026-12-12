from django.urls import path
from . import views

app_name = "main"  # es el "namespace", como la forma de django de reconocerlo
urlpatterns = [
    path("", views.main, name="main"),
    path("qr/", views.createQr, name="createQr"),
    path("consultQr/<str:hashOfQr>/", views.consultQr, name="consultQr"),
]