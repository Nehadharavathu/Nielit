from django.urls import path
from . import views

urlpatterns = [
    path('', views.task_list, name='task_list'),
    path('tasks/<int:task_id>/complete/', views.toggle_complete, name='toggle_complete'),
    path('tasks/<int:task_id>/delete/', views.delete_task, name='delete_task'),
]
