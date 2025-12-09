# /backend/core/views.py (CÓDIGO FINAL Y FUNCIONAL)

from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated 
from .models import Asignatura, Tarea
from .serializers import AsignaturaSerializer, TareaSerializer

class AsignaturaViewSet(viewsets.ModelViewSet):
    # CORRECCIÓN: El Router DEBE ver el queryset estático aquí para arrancar.
    queryset = Asignatura.objects.all() 
    
    serializer_class = AsignaturaSerializer
    permission_classes = [IsAuthenticated]

    # FILTRADO: Esta función es la que devuelve la data solo del usuario logueado.
    def get_queryset(self):
        return Asignatura.objects.filter(user=self.request.user)

    # ASIGNACIÓN: Asigna el usuario actual al crear un nuevo objeto.
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class TareaViewSet(viewsets.ModelViewSet):
    # CORRECCIÓN: El Router DEBE ver el queryset estático aquí para arrancar.
    queryset = Tarea.objects.all() 
    
    serializer_class = TareaSerializer
    permission_classes = [IsAuthenticated]

    # FILTRADO: Esta función es la que devuelve la data solo del usuario logueado.
    def get_queryset(self):
        # Filtra por usuario y ordena por fecha de entrega
        return Tarea.objects.filter(user=self.request.user).order_by('fecha_entrega')

    # ASIGNACIÓN: Asigna el usuario actual al crear un nuevo objeto.
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)