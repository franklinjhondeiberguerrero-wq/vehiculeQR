from django import forms
from django.core.validators import RegexValidator
import hashlib


class formLogin(forms.Form):
    usuario = forms.CharField(label="Usuario", required=True)
    contrasena = forms.CharField(
        label="Contraseña", required=True, widget=forms.PasswordInput()
    )

    def clean_usuario(self):
        usuario = self.cleaned_data.get("usuario")

        if not usuario:
            self.add_error("usuario", "Debe ingresar el usuario")

        return usuario

    def clean_contrasena(self):
        contrasena = self.cleaned_data.get("contrasena")

        if not contrasena:
            self.add_error("contrasena", "Debe ingresar una contraseña")

        if len(contrasena) < 4:
            self.add_error(
                "contrasena", "La contraseña debe tener al menos 4 caracteres"
            )

        return contrasena
