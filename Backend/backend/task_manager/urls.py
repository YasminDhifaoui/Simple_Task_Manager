from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import TaskViewSet

# Task router
task_router = DefaultRouter()
task_router.register(r'tasks', TaskViewSet, basename='task')
urlpatterns = [
    path('', include(task_router.urls)),   
]
