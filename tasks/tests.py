from django.test import TestCase, Client
from django.urls import reverse
from .models import Task
import json

class TaskManagerTestCase(TestCase):
    def setUp(self):
        self.client = Client()
        self.task = Task.objects.create(
            title="Test Task",
            description="Testing task functionality",
            due_date="2026-08-20"
        )

    def test_task_model(self):
        self.assertEqual(str(self.task), "Test Task")
        self.assertFalse(self.task.is_completed)

    def test_task_list_view(self):
        response = self.client.get(reverse('task_list'))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Test Task")

    def test_create_task(self):
        response = self.client.post(reverse('task_list'), {
            'title': 'New Task via Form',
            'description': 'Description for new task',
            'due_date': '2026-08-25'
        })
        self.assertEqual(response.status_code, 302)
        self.assertTrue(Task.objects.filter(title='New Task via Form').exists())

    def test_ajax_toggle_complete(self):
        response = self.client.post(reverse('toggle_complete', kwargs={'task_id': self.task.id}))
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertTrue(data['success'])
        self.assertTrue(data['is_completed'])
        
        self.task.refresh_from_db()
        self.assertTrue(self.task.is_completed)

    def test_ajax_delete_task(self):
        response = self.client.post(reverse('delete_task', kwargs={'task_id': self.task.id}))
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertTrue(data['success'])
        self.assertFalse(Task.objects.filter(id=self.task.id).exists())
