from django.shortcuts import render, redirect

# external importation
from .forms import formLogin

from .models import login


def index(request):
    if request.method == "GET":
        CONTEXTO_SERVER = {
            "formLogin": formLogin,
        }
        return render(request, "to_login.html", CONTEXTO_SERVER)

    if request.method == "POST":
        formData = formLogin(request.POST)

        if formData.is_valid():
            # En ambos casos retiramos los datos del forms de-codificamos los datos
            # .strip() para limpiar los datos de espacios extras
            usuarioIngresado = formData.cleaned_data["usuario"].strip()
            contrasenaIngresada = formData.cleaned_data["contrasena"].strip()

            loginData = login.objects.all()

            print(usuarioIngresado, contrasenaIngresada)
            # Iteramos los usuarios registrados
            for usuario in loginData:
                if usuario.usuario == usuarioIngresado.strip():
                    if usuario.contrasena == contrasenaIngresada.strip():
                        return redirect(
                            "main:main"#, nickname=usuario.usuario
                        )
        # Si el formulario no es valido, osea no cumple los requisitos
        # se recarga la pagina
        return redirect("login:to_login")
