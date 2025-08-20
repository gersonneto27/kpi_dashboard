from django.contrib import admin
from .models import Partner, PartnerMetric


# Admin para Partner
@admin.register(Partner)
class PartnerAdmin(admin.ModelAdmin):
    list_display = ("name",)

    def get_fields(self, request, obj=None):
        if request.user.is_superuser:
            return [field.name for field in self.model._meta.fields]
        return super().get_fields(request, obj)

    def get_readonly_fields(self, request, obj=None):
        if request.user.is_superuser:
            return []
        return super().get_readonly_fields(request, obj)


# Admin para PartnerMetric
@admin.register(PartnerMetric)
class PartnerMetricAdmin(admin.ModelAdmin):
    def get_fields(self, request, obj=None):
        if request.user.is_superuser:
            return [field.name for field in self.model._meta.fields]
        return super().get_fields(request, obj)

    def get_readonly_fields(self, request, obj=None):
        if request.user.is_superuser:
            return []
        return super().get_readonly_fields(request, obj)
