from django.db import models


class qrs(models.Model):
    hashed = models.CharField(max_length=256, )
    fernetId = models.CharField(max_length=1, )
    fechaCreado = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"QR: {self.fernetId} (Fecha de creado: {self.fechaCreado})"

class fichasDeVehiculos(models.Model):
    # Falta la lista de marcas xd
    qrRelacionado = models.ForeignKey(qrs, on_delete=models.CASCADE, editable=True, default=None)
    guardado = models.DateTimeField(auto_now_add=True)
    marca = models.CharField(max_length=256, null=False, )
    ultimoKilometraje = models.CharField(max_length=256, null=False, )
    ultimoServicio = models.DateTimeField()
    trabajadoEnLocal = models.CharField(max_length=256, default="Inversiones J&R")

    def __str__(self):
        return f"Marca: {self.fernetId} (Tipo: {self.fechaCreado})"