from rest_framework.routers import DefaultRouter
from .views import AsignaturaViewSet, TareaViewSet

router = DefaultRouter()
router.register(r'asignaturas', AsignaturaViewSet)
router.register(r'tareas', TareaViewSet)

urlpatterns = router.urls
 