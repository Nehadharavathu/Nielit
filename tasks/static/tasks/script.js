// Function to retrieve CSRF token from cookies or form
function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    if (!cookieValue) {
        const csrfInput = document.querySelector('[name=csrfmiddlewaretoken]');
        if (csrfInput) cookieValue = csrfInput.value;
    }
    return cookieValue;
}

// Function to update statistics counters in Navbar & Quick Stats card
function updateStats(data) {
    if (data.total_count !== undefined) {
        // Nav stats
        const navTotal = document.getElementById('nav-total-val');
        const navCompleted = document.getElementById('nav-completed-val');
        const navPending = document.getElementById('nav-pending-val');
        if (navTotal) navTotal.textContent = data.total_count;
        if (navCompleted) navCompleted.textContent = data.completed_count;
        if (navPending) navPending.textContent = data.pending_count;

        // Quick Stats card
        const statTotal = document.getElementById('stat-total');
        const statCompleted = document.getElementById('stat-completed');
        const statPending = document.getElementById('stat-pending');
        if (statTotal) statTotal.textContent = data.total_count;
        if (statCompleted) statCompleted.textContent = data.completed_count;
        if (statPending) statPending.textContent = data.pending_count;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const taskList = document.getElementById('task-list');
    const taskFilter = document.getElementById('task-filter');
    const themeToggle = document.getElementById('theme-toggle');

    // 1. Dark/Light Theme Toggle
    if (themeToggle) {
        // Load stored theme if available
        if (localStorage.getItem('theme') === 'dark') {
            document.body.classList.add('dark-mode');
            themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
        }

        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            themeToggle.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
    }

    // 2. Filter Dropdown Handler
    if (taskFilter && taskList) {
        taskFilter.addEventListener('change', (e) => {
            const filterValue = e.target.value;
            const tasks = taskList.querySelectorAll('.task-item');

            tasks.forEach(task => {
                const status = task.getAttribute('data-status');
                if (filterValue === 'all') {
                    task.style.display = 'flex';
                } else if (filterValue === 'pending') {
                    task.style.display = status === 'pending' ? 'flex' : 'none';
                } else if (filterValue === 'completed') {
                    task.style.display = status === 'completed' ? 'flex' : 'none';
                }
            });
        });
    }

    // 3. AJAX Complete & Delete Operations
    if (taskList) {
        taskList.addEventListener('click', (e) => {
            const targetBtn = e.target.closest('.complete-btn, .delete-btn');
            if (!targetBtn) return;

            const taskId = targetBtn.getAttribute('data-id');
            const taskCard = document.getElementById(`task-${taskId}`);

            // A) Handle AJAX Complete / Toggle Task
            if (targetBtn.classList.contains('complete-btn')) {
                fetch(`/tasks/${taskId}/complete/`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRFToken': getCookie('csrftoken')
                    }
                })
                .then(response => {
                    if (!response.ok) throw new Error('Network response failed');
                    return response.json();
                })
                .then(data => {
                    if (data.success) {
                        const statusBadge = taskCard.querySelector('.status-badge');
                        const checkBtn = taskCard.querySelector('.check-toggle-btn');
                        const actionBtn = taskCard.querySelector('.btn-action-toggle');

                        if (data.is_completed) {
                            taskCard.classList.remove('pending');
                            taskCard.classList.add('completed');
                            taskCard.setAttribute('data-status', 'completed');

                            statusBadge.className = 'status-badge badge-completed';
                            statusBadge.innerHTML = '<i class="fa-solid fa-check"></i> Completed';

                            if (checkBtn) {
                                checkBtn.innerHTML = '<i class="fa-solid fa-circle-check check-icon-done"></i>';
                            }
                            if (actionBtn) {
                                actionBtn.innerHTML = '<i class="fa-solid fa-rotate-left"></i> Undo';
                            }
                        } else {
                            taskCard.classList.remove('completed');
                            taskCard.classList.add('pending');
                            taskCard.setAttribute('data-status', 'pending');

                            statusBadge.className = 'status-badge badge-pending';
                            statusBadge.innerHTML = '<i class="fa-solid fa-clock"></i> Pending';

                            if (checkBtn) {
                                checkBtn.innerHTML = '<i class="fa-regular fa-circle check-icon-pending"></i>';
                            }
                            if (actionBtn) {
                                actionBtn.innerHTML = '<i class="fa-solid fa-check"></i> Complete';
                            }
                        }

                        // Update dynamic stats
                        updateStats(data);

                        // Trigger filter re-evaluation if active
                        if (taskFilter) {
                            taskFilter.dispatchEvent(new Event('change'));
                        }
                    }
                })
                .catch(error => {
                    console.error('Error toggling task completion:', error);
                });
            }

            // B) Handle AJAX Delete Task
            if (targetBtn.classList.contains('delete-btn')) {
                if (confirm('Are you sure you want to delete this task?')) {
                    fetch(`/tasks/${taskId}/delete/`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'X-CSRFToken': getCookie('csrftoken')
                        }
                    })
                    .then(response => {
                        if (!response.ok) throw new Error('Network response failed');
                        return response.json();
                    })
                    .then(data => {
                        if (data.success) {
                            taskCard.style.transition = 'all 0.3s ease';
                            taskCard.style.opacity = '0';
                            taskCard.style.transform = 'translateY(10px)';

                            setTimeout(() => {
                                taskCard.remove();
                                updateStats(data);

                                const remaining = taskList.querySelectorAll('.task-item');
                                if (remaining.length === 0) {
                                    taskList.innerHTML = `
                                        <div class="empty-state">
                                            <div class="empty-icon"><i class="fa-solid fa-clipboard-list"></i></div>
                                            <h3>No Tasks Available</h3>
                                            <p>Create a task on the left panel to get started!</p>
                                        </div>`;
                                }
                            }, 300);
                        }
                    })
                    .catch(error => {
                        console.error('Error deleting task via AJAX:', error);
                    });
                }
            }
        });
    }
});
