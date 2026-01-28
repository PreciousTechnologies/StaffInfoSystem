from django.contrib import admin
from .models import Department, Staff

@admin.register(Department)
class DepartmentAdmin(admin.ModelAdmin):
    list_display = ('department_name', 'description')
    search_fields = ('department_name',)

@admin.register(Staff)
class StaffAdmin(admin.ModelAdmin):
    list_display = ('first_name', 'last_name', 'email', 'position', 'department', 'date_joined')
    list_filter = ('department', 'position', 'date_joined')
    search_fields = ('first_name', 'last_name', 'email')
    ordering = ('last_name', 'first_name')
