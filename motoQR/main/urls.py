from django.urls import path
from . import views

app_name = "main"  # es el "namespace", como la forma de django de reconocerlo
urlpatterns = [
    path("<nickname>", views.main, name="main"),
]