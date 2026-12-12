from django.db import models
# External
from hashlib import sha256

class qrs(models.Model):
    hashed = models.CharField(max_length=256, unique=True)
    fernetKey = models.CharField(max_length=1, null=False, unique=True)
    fechaCreado = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"QR: {self.fernetKey} (Fecha de creado: {self.fechaCreado})"
    
    def save(self, *args, **kwargs):
        # Only if fernet its available
        if self.fernetKey:
            # We generate its hash
            self.hashed = sha256(self.fernetKey.encode("utf-8")).hexdigest()
            
        super().save(*args, **kwargs)
        
class fichasDeVehiculos(models.Model):
    # Falta la lista de marcas xd
    qrRelacionado = models.ForeignKey(qrs, on_delete=models.CASCADE, editable=True, default=None)
    fechaDeGuardado = models.DateTimeField(auto_now_add=True)
    marca = models.CharField(max_length=256, null=False, )
    ano = models.CharField(max_length=256)
    pais = models.CharField(max_length=256, unique=True)
    estado = models.CharField(max_length=256, unique=True)
    numeroDePlaca = models.CharField(max_length=256, unique=True)
    kilometrajeInicialEnSistema = models.DateTimeField()
    # Editable
    kilometrajeActual = models.CharField(max_length=256, null=False, )
    trabajadoEnLocal = models.CharField(max_length=256, default="Inversiones J&R")

    def __str__(self):
        return f"Marca: {self.qrRelacionado} (Tipo: {self.fechaCreado})"