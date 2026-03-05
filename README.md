# TrackIt – Bug Tracking & Workflow Management System

TrackIt is a bug tracking and workflow management system built using Django and Django REST Framework.  
It helps development teams report, track, assign, and resolve software bugs efficiently through a structured workflow and role-based access control (RBAC).

---

## Tech Stack

Backend
- Python
- Django
- Django REST Framework

Authentication
- JWT Authentication (SimpleJWT)

Database
- SQLite (Development)
- PostgreSQL (Production)

Tools
- Environment Variables (.env)
- REST API Architecture

---

## Features

- Role Based Access Control (Admin, Project Manager, Developer, Tester)
- Ticket creation and assignment
- Workflow tracking system
- Ticket history tracking
- File attachment support
- JWT based authentication
- Admin dashboard for monitoring tickets
- Email notifications (console in development)

---

## Workflow

TrackIt follows a controlled bug lifecycle workflow:

Open → In Progress → Code Review → Testing → Closed → Reopened

Invalid status transitions are prevented using backend validation.

---

## Project Structure

```
issueflow_project/   → Django project configuration
issues/              → Ticket management app
manage.py            → Django management script
requirements.txt     → Python dependencies
README.md            → Project documentation
```

---

## Quick Start (Windows – Python 3.11)

### 1. Clone the repository

```
git clone https://github.com/yourusername/Trackit.git
cd Trackit
```

### 2. Create and activate virtual environment

```
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

### 3. Install dependencies

```
pip install -r requirements.txt
```

### 4. Configure environment variables (optional)

Create a `.env` file if you want to configure:

- `DJANGO_SECRET_KEY`
- PostgreSQL database credentials

---

### 5. Run database migrations

```
python manage.py migrate
```

---

### 6. Create admin user

```
python manage.py createsuperuser
```

---

### 7. Run the development server

```
python manage.py runserver
```

Open in browser:

```
http://127.0.0.1:8000/admin
```

---

## API Endpoints

### Authentication

POST `/api/auth/token/`  
Obtain JWT access and refresh token.

POST `/api/auth/token/refresh/`  
Refresh the access token.

---

### Ticket Management

GET `/api/tickets/`  
List all tickets.

POST `/api/tickets/`  
Create a new ticket.

POST `/api/tickets/{id}/assign/`  
Assign ticket to a developer.

POST `/api/tickets/{id}/upload_attachment/`  
Upload a file attachment.

GET `/api/tickets/dashboard/`  
Admin / Project Manager dashboard.

---

## Ticket History

Each ticket stores history records including:

- Previous status
- New status
- Priority changes
- Assigned developer
- User who made the change

This helps track the full lifecycle of a bug.

---

## Deployment

To deploy the application:

1. Set `DEBUG=False`
2. Configure `ALLOWED_HOSTS`
3. Set environment variables:
   - `DJANGO_SECRET_KEY`
   - `DATABASE_URL`

Install dependencies:

```
pip install -r requirements.txt
```

Run migrations:

```
python manage.py migrate
```

Collect static files:

```
python manage.py collectstatic
```

Run using a WSGI server such as **Gunicorn**.

---

## Future Improvements

- React frontend dashboard
- Email notifications using SMTP
- Ticket analytics dashboard
- CI/CD pipeline integration
- Docker containerization

---

## Author

Raksha P A
