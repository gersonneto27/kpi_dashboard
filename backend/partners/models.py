from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()


class Partner(models.Model):
    STATUS_CHOICES = [
        ("ativo", "Ativo"),
        ("inativo", "Inativo"),
        ("pendente", "Pendente"),
    ]

    DEPARTMENT_CHOICES = [
        ("backoffice", "Backoffice"),
        ("analistas", "Analistas"),
    ]

    ROLE_CHOICES = [
        ("agentes", "Agentes"),
        ("head", "Head"),
        ("backoffice", "Backoffice"),
    ]

    name = models.CharField(max_length=255)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=20)
    role = models.CharField(max_length=50, choices=ROLE_CHOICES)
    department = models.CharField(max_length=50, choices=DEPARTMENT_CHOICES)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="ativo")

    performance = models.DecimalField(max_digits=5, decimal_places=2, default=0.00)
    engagement = models.DecimalField(max_digits=5, decimal_places=2, default=0.00)
    productivity = models.DecimalField(max_digits=5, decimal_places=2, default=0.00)
    satisfaction = models.DecimalField(max_digits=5, decimal_places=2, default=0.00)

    notes = models.TextField(blank=True)
    join_date = models.DateField(auto_now_add=True)
    last_activity = models.DateTimeField(auto_now=True)
    created_by = models.ForeignKey(User, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]


class PartnerMetric(models.Model):
    partner = models.ForeignKey(
        Partner, on_delete=models.CASCADE, related_name="monthly_metrics"
    )
    year = models.IntegerField()
    month = models.IntegerField()
    performance = models.DecimalField(max_digits=5, decimal_places=2)
    engagement = models.DecimalField(max_digits=5, decimal_places=2)
    productivity = models.DecimalField(max_digits=5, decimal_places=2)
    satisfaction = models.DecimalField(max_digits=5, decimal_places=2)
    recorded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("partner", "year", "month")
        ordering = ["-year", "-month"]
        verbose_name = "Métrica do Parceiro (Mensal)"
        verbose_name_plural = "Métricas do Parceiro (Mensais)"

    def __str__(self):
        return f"{self.partner.name} - {self.month}/{self.year}"
