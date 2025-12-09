# /backend/core/apps.py

from django.apps import AppConfig

# ESTA CLASE DEBE ESTAR ALINEADA AL MARGEN IZQUIERDO
class CoreConfig(AppConfig):
    # default_auto_field DEBE TENER 4 ESPACIOS DE INDENTACIÓN
    default_auto_field = 'django.db.models.BigAutoField'
    # name DEBE TENER 4 ESPACIOS DE INDENTACIÓN
    name = 'core'