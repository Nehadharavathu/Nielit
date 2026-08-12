# Task Management Application

A full-stack Django task management web application built as an integrated project combining backend database models, asynchronous AJAX interactions, responsive frontend styling, and structured Git version control.

---

## Features

- **Task Creation**: Add new tasks with title, detailed description, and due date using Django forms.
- **Task Listing**: Display all tasks on the dashboard with title, description, due date, status badge, and action controls.
- **AJAX Task Completion**: Toggle task completion status (`is_completed`) asynchronously using JavaScript `fetch()` API without reloading the page.
- **AJAX Task Deletion**: Remove tasks dynamically from the database and DOM with smooth UI updates.
- **Visual Status Differentiation**: Distinct card styling and status badges (`Pending` vs `Completed`) for clear visual feedback.
- **Responsive Modern UI**: Clean, professional academic-level interface styled with modern CSS.

---

## Technologies Used

- **Backend**: Python, Django 6.1
- **Database**: SQLite3
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla ES6 / Fetch API)
- **Version Control**: Git

---

## Installation & Setup Instructions

Follow these steps to set up and run the application locally:

### 1. Clone Repository & Navigate to Folder
```bash
git clone <repository-url>
cd django-task-manager
```

### 2. Create and Activate Virtual Environment
```bash
python -m venv venv
```

**On Windows:**
```bash
venv\Scripts\activate
```

**On macOS/Linux:**
```bash
source venv/bin/activate
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

### 4. Run Migrations
```bash
python manage.py migrate
```

### 5. Start Development Server
```bash
python manage.py runserver
```

Open your browser and navigate to: `http://127.0.0.1:8000/`

---

## Screenshots

### Task Manager Homepage
![Homepage](screenshots/homepage.png)

### Task Added
![Add Task](screenshots/add-task.png)

### Completed Task
![Completed Task](screenshots/completed-task.png)

---

## Project Structure

```text
d:\Nielit\
├── manage.py                # Django administrative utility
├── requirements.txt         # Project dependencies
├── .gitignore               # Git ignore rules for Django & venv
├── README.md                # Project documentation
├── db.sqlite3               # SQLite database (ignored by git)
│
├── screenshots/             # Application feature screenshots
│   ├── homepage.png
│   ├── add-task.png
│   └── completed-task.png
│
├── task_manager/            # Core Django project configuration
│   ├── settings.py          # Project settings & INSTALLED_APPS
│   ├── urls.py              # Root URL routing
│   └── wsgi.py              # WSGI configuration
│
└── tasks/                   # Django application for Task Management
    ├── models.py            # Task model definition
    ├── forms.py             # TaskForm specification
    ├── views.py             # Views & AJAX JSON endpoints
    ├── urls.py              # App URL patterns
    ├── migrations/          # Database migration files
    │   └── 0001_initial.py
    ├── static/
    │   └── tasks/
    │       ├── style.css    # Custom CSS styling
    │       └── script.js    # Vanilla JS for AJAX requests
    └── templates/
        └── tasks/
            └── index.html   # Main dashboard HTML template
```
