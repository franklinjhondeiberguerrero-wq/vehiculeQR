from django.urls import path
from . import views

app_name = "login"  # es el "namespace", como la forma de django de reconocerlo
urlpatterns = [
    path("", views.index, name="to_login"),
]
