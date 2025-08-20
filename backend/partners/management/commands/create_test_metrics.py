from django.core.management.base import BaseCommand
from partners.models import Partner, PartnerMetric
from datetime import datetime, timedelta
import random


class Command(BaseCommand):
    help = "Cria dados de teste para métricas mensais dos parceiros"

    def handle(self, *args, **options):
        # Buscar parceiros existentes
        partners = Partner.objects.all()

        if not partners.exists():
            msg = "Nenhum parceiro encontrado. " "Execute create_test_users primeiro."
            self.stdout.write(self.style.WARNING(msg))
            return

        # Criar métricas para os últimos 6 meses
        current_date = datetime.now()

        for i in range(6, 0, -1):
            month_date = current_date - timedelta(days=30 * i)
            year = month_date.year
            month = month_date.month

            for partner in partners:
                # Verificar se já existe métrica para este mês/ano
                exists = PartnerMetric.objects.filter(
                    partner=partner, year=year, month=month
                ).exists()
                if exists:
                    continue

                # Criar métricas baseadas na performance base do parceiro
                perf = partner.performance
                base_perf = float(perf) if perf else 70.0

                eng = partner.engagement
                base_eng = float(eng) if eng else 65.0

                prod = partner.productivity
                base_prod = float(prod) if prod else 75.0

                sat = partner.satisfaction
                base_sat = float(sat) if sat else 80.0

                # Adicionar variação mensal
                variation = random.uniform(-10, 15)

                # Calcular novos valores
                new_perf = max(0, min(100, base_perf + variation))
                new_eng = max(0, min(100, base_eng + random.uniform(-8, 12)))
                new_prod = max(0, min(100, base_prod + random.uniform(-5, 10)))
                new_sat = max(0, min(100, base_sat + random.uniform(-3, 8)))

                PartnerMetric.objects.create(
                    partner=partner,
                    year=year,
                    month=month,
                    performance=new_perf,
                    engagement=new_eng,
                    productivity=new_prod,
                    satisfaction=new_sat,
                )

                msg = f"Métrica criada: {partner.name} - {month:02d}/{year}"
                self.stdout.write(msg)

        success_msg = "Dados de métricas mensais criados com sucesso!"
        self.stdout.write(self.style.SUCCESS(success_msg))
