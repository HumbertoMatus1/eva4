# /backend/core/admin.py (CÓDIGO CORREGIDO)

from django.contrib import admin
# Cambiamos 'Entrega' por 'Tarea'
from .models import Asignatura, Tarea 

# Registra la Asignatura en el panel de Admin
admin.site.register(Asignatura)
# Registra la Tarea en el panel de Admin
admin.site.register(Tarea)