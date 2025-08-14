from rest_framework import serializers
from .models import Task


class TaskListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = ['id', 'task_title', 'task_description', 'is_completed', 'created_at']


class TaskDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = '__all__'


class TaskCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = ['task_title', 'task_description', 'is_completed']


class TaskUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = ['id','task_title', 'task_description', 'is_completed', 'created_at']

class TaskDeleteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = ['id']
