from django.db import models
from django.contrib.auth.models import User  # IMPORTACIÓN CRUCIAL

# --- MODELO ASIGNATURA ---
class Asignatura(models.Model):
    # Campo OBLIGATORIO para que el guardado funcione:
    user = models.ForeignKey(User, on_delete=models.CASCADE) 
    
    nombre = models.CharField(max_length=100)
    docente = models.CharField(max_length=100)

    def __str__(self):
        return self.nombre

# --- RESTO DE CHOICES Y MODELO TAREA (Debe tener user también) ---
TIPO_CHOICES = (
    ('TRB', 'Trabajo o Proyecto'),
    ('EVA', 'Evaluación / Prueba'),
    ('PRE', 'Presentación / Exposición'),
    ('EXA', 'Examen Final'),
)

ESTADO_CHOICES = (
    ('P', 'Pendiente'),
    ('E', 'Entregado'),
)

class Tarea(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    asignatura = models.ForeignKey(Asignatura, on_delete=models.CASCADE, related_name='tareas')
    titulo = models.CharField(max_length=200)
    descripcion = models.TextField(blank=True, null=True)
    fecha_entrega = models.DateField()
    tipo = models.CharField(max_length=3, choices=TIPO_CHOICES, default='TRB')
    estado = models.CharField(max_length=1, choices=ESTADO_CHOICES, default='P')

    def __str__(self):
        return f"{self.titulo}"