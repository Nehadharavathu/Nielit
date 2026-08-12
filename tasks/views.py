from django.shortcuts import render, redirect, get_object_or_404
from django.http import JsonResponse
from django.views.decorators.http import require_POST
from .models import Task
from .forms import TaskForm

def task_list(request):
    if request.method == 'POST':
        form = TaskForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect('task_list')
    else:
        form = TaskForm()
    
    tasks = Task.objects.all()
    total_count = tasks.count()
    completed_count = tasks.filter(is_completed=True).count()
    pending_count = total_count - completed_count

    return render(request, 'tasks/index.html', {
        'tasks': tasks,
        'form': form,
        'total_count': total_count,
        'completed_count': completed_count,
        'pending_count': pending_count,
    })

@require_POST
def toggle_complete(request, task_id):
    task = get_object_or_404(Task, id=task_id)
    task.is_completed = not task.is_completed
    task.save()

    tasks = Task.objects.all()
    total_count = tasks.count()
    completed_count = tasks.filter(is_completed=True).count()
    pending_count = total_count - completed_count

    return JsonResponse({
        'success': True,
        'task_id': task.id,
        'is_completed': task.is_completed,
        'total_count': total_count,
        'completed_count': completed_count,
        'pending_count': pending_count,
    })

@require_POST
def delete_task(request, task_id):
    task = get_object_or_404(Task, id=task_id)
    task.delete()

    tasks = Task.objects.all()
    total_count = tasks.count()
    completed_count = tasks.filter(is_completed=True).count()
    pending_count = total_count - completed_count

    return JsonResponse({
        'success': True,
        'task_id': task_id,
        'total_count': total_count,
        'completed_count': completed_count,
        'pending_count': pending_count,
    })
