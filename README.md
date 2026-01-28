# Staff Management System

This is a Django-based backend for the Staff Management System.

## Setup

1. Install Python and Django.
2. Run `pip install -r requirements.txt` (or use system packages).
3. Run `python3 manage.py migrate`.
4. Run `python3 manage.py createsuperuser` to create an admin user.

## For PostgreSQL (Optional)

To use PostgreSQL instead of SQLite:

1. Install PostgreSQL: `sudo apt install postgresql postgresql-contrib`
2. Start PostgreSQL: `sudo systemctl start postgresql`
3. Create user and database:
   ```
   sudo -u postgres psql -c "CREATE USER your_db_user WITH PASSWORD 'your_db_password';"
   sudo -u postgres psql -c "CREATE DATABASE staff_management_db OWNER your_db_user;"
   ```
4. Update `settings.py` DATABASES to PostgreSQL config.
5. Run `python3 manage.py migrate`.

## Running the Server

```bash
python3 manage.py runserver
```

Access the admin at `http://127.0.0.1:8000/admin/` with username `admin` and password `admin123`.

## Models

- **Department**: Manages departments.
- **Staff**: Manages staff information linked to departments.
- **User**: Uses Django's built-in User model for authentication.# StaffInfoSystem
