# IssueFlow (backend scaffold)

This repository contains a Django + DRF backend scaffold for IssueFlow: a bug tracking and workflow management system.

Quick start (Windows, Python 3.11):

1. Create a virtual environment and activate it:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

2. Create `.env` if you want to configure Postgres or set `DJANGO_SECRET_KEY`.

3. Run migrations and create a superuser:

```powershell
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

4. API endpoints:
- `POST /api/auth/token/` - obtain JWT access/refresh pair (username & password)
- `POST /api/auth/token/refresh/` - refresh access token
- `GET /api/tickets/` - list tickets
- `POST /api/tickets/` - create ticket (Tester or Admin role)
- `POST /api/tickets/{id}/assign/` - assign ticket (Admin or Project Manager)
- `POST /api/tickets/{id}/upload_attachment/` - upload file attachment
- `GET /api/tickets/dashboard/` - admin/PM dashboard

Notes:
- `Ticket` model enforces workflow transitions (Open→In Progress→Code Review→Testing→Closed→Reopened). Invalid moves raise validation errors.
- History records old/new status, priority, assignee, and who made the change.
- JWT authentication (`simplejwt`); include `Authorization: Bearer <token>` header for all API calls.
- File uploads are validated (size/type) and require authentication.
- Emails for assignment/status/closure are printed to console in development.

## Deployment

1. Set `DEBUG=False` and configure `ALLOWED_HOSTS` (e.g. your Render/Railway domain).
2. Set `DJANGO_SECRET_KEY` and database credentials via environment variables.
3. Install requirements and run `python manage.py migrate`.
4. Collect static files with `python manage.py collectstatic`.
5. Serve the app with a WSGI server (e.g. gunicorn) and configure media/static handling according to the platform.

For Render/Railway, point the service to the Git repository, set runtime to Python 3.11, and provide environment variables (DATABASE_URL, DJANGO_SECRET_KEY, DEBUG).

