from django.shortcuts import render, redirect, HttpResponse

# External
import base64
from io import BytesIO
import qrcode
from cryptography.fernet import Fernet
from rest_framework import viewsets

# Internal
from .serializer import fichaDeVehiculosSerializer
from .models import qrs, fichasDeVehiculos
from motoQR.settings import ALLOWED_HOSTS

def main(request, nickname=None):
    if request.method == "GET":
        CONTEXTO_SERVER = {
            "nickname": nickname,
        }
        return render(request, "index.html", CONTEXTO_SERVER)
    if request.method == "POST":
        pass

    return redirect("login:to_login")

def createQr(request):
    if request.method == "GET":
        # We generate the fernet of the qr
        fernetOfQR = Fernet.generate_key().decode("utf-8")

        # We create the construct to orginze the
        # thinks that are not automaticly generated on the model
        uploadConstruct = qrs(
            fernetKey = fernetOfQR,
        )
        uploadConstruct.save()
        
        qrCreatedInBD = qrs.objects.filter(fernetKey=fernetOfQR).first()
        
        # We prepare the text thatll
        # be converted into a qrCode
        # Also we took the first alowed
        # host, wich HAVE to be the one allowed
        # on the local server/computer hosting the djago project,
        # and have to be change for the deployment in the future
        text2MakeQr = f"http://{ALLOWED_HOSTS[0]}:8000/main/consultQr/{qrCreatedInBD.hashed}/"


        # We declare a buffer to save the image
        qrImgBuffer = BytesIO()

        # Se crea el qr con el hash como string
        # y se guarda en el buffer
        qrcode.make(text2MakeQr).save(qrImgBuffer, format="PNG")

        # We encode the qr to base64 so code is mo' simple
        # We get the values, then encode in base64,
        # and then decode in utf-8
        qrImg = base64.b64encode(qrImgBuffer.getvalue()).decode("utf-8")
        qrImg = f"data:image/png;base64,{qrImg}"

        CONTEXTO_SERVER = {
            "qrImg" : qrImg,
        }

        return render(request, "giveImageOfQR.html", CONTEXTO_SERVER)
        
    # If its a POST we ignore it
    return redirect('main:main')

def consultQr(request, hashOfQr=None):
    # If hash not given or length not
    # normal we dont process anything 
    if not hashOfQr or len(hashOfQr) < 16:
        return redirect('main:main')

    if request.method == "GET":
        #CONTEXTO_SERVER = {
        #    "hashOfQr": 
        #}
        return HttpResponse(f"{hashOfQr}")
    
    
        return redirect('main:main')
    return redirect('main:main')

class fichasDeVehiculosView(viewsets.ModelViewSet):
    # Se declara la clase del serealizador
    # que manejara la api
    serializer_class = fichaDeVehiculosSerializer
    # Se define el queryset por defecto 
    queryset = fichasDeVehiculos.objects.all()
    
    
    
'''
def createCard(request):

def editCard(request):

'''