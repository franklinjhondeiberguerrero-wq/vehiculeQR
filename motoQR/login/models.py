from django.db import models


class login(models.Model):
    usuario = models.CharField(max_length=256)
    contrasena = models.CharField(max_length=256)

    def __str__(self):
        return f"{self.usuario} (contrasena: {self.contrasena})"
