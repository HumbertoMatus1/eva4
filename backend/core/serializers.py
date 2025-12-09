# /backend/core/serializers.py

from rest_framework import serializers
from .models import Asignatura, Tarea 

class AsignaturaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Asignatura
        fields = '__all__'
        # ESTA LÍNEA ES LA MAGIA: Le dice a Django que ignore la falta de 'user' en el envío
        read_only_fields = ['user'] 

class TareaSerializer(serializers.ModelSerializer):
    # Campo extra para mostrar el nombre del ramo en lugar de solo el ID
    asignatura_nombre = serializers.ReadOnlyField(source='asignatura.nombre') 

    class Meta:
        model = Tarea
        fields = '__all__'
        # ESTA LÍNEA ES LA MAGIA: Le dice a Django que ignore la falta de 'user' en el envío
        read_only_fields = ['user']