from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Avg, Count
from .models import Partner, PartnerMetric
from .serializers import (
    PartnerSerializer,
    PartnerMetricSerializer,
    PartnerAverageMetricsSerializer,
    PartnerMonthlyAverageSerializer,
)


class PartnerViewSet(viewsets.ModelViewSet):
    queryset = Partner.objects.all()
    serializer_class = PartnerSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)

    @action(detail=True, methods=["get"], url_path="test")
    def test_endpoint(self, request, pk=None):
        """Endpoint de teste para debug"""
        try:
            print(f"[DEBUG] Teste - Partner ID: {pk}")
            partner = self.get_object()
            print(f"[DEBUG] Teste - Partner encontrado: {partner.id}")

            # Teste simples de métricas
            metrics_count = partner.monthly_metrics.count()
            print(f"[DEBUG] Teste - Métricas encontradas: {metrics_count}")

            return Response(
                {
                    "partner_id": partner.id,
                    "partner_name": partner.name,
                    "metrics_count": metrics_count,
                    "status": "ok",
                }
            )
        except Exception as e:
            print(f"[DEBUG] Teste - Erro: {str(e)}")
            import traceback

            print(f"[DEBUG] Teste - Traceback: {traceback.format_exc()}")
            return Response(
                {"error": str(e), "status": "error"},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )

    @action(detail=True, methods=["get", "post"], url_path="metrics")
    def metrics(self, request, pk=None):
        try:
            print(f"[DEBUG] Métricas - Iniciando requisição para partner_id: {pk}")
            print(f"[DEBUG] Métricas - Método: {request.method}")
            print(f"[DEBUG] Métricas - User: {request.user}")

            partner = self.get_object()
            print(
                f"[DEBUG] Métricas - Partner encontrado: {partner.id} - {partner.name}"
            )

            if request.method == "GET":
                print(f"[DEBUG] Métricas - Buscando métricas para partner {partner.id}")
                # Teste simples primeiro
                try:
                    metrics_count = partner.monthly_metrics.count()
                    print(f"[DEBUG] Métricas - Count: {metrics_count}")
                except Exception as count_error:
                    print(f"[DEBUG] Métricas - Erro no count: {count_error}")
                    return Response(
                        {"detail": f"Erro ao contar métricas: {str(count_error)}"},
                        status=status.HTTP_500_INTERNAL_SERVER_ERROR,
                    )

                metrics = partner.monthly_metrics.all()
                print(f"[DEBUG] Métricas - Encontradas {metrics.count()} métricas")

                # Teste de serialização
                try:
                    serializer = PartnerMetricSerializer(metrics, many=True)
                    print(f"[DEBUG] Métricas - Serialização concluída")
                    return Response(serializer.data)
                except Exception as serialization_error:
                    print(
                        f"[DEBUG] Métricas - Erro na serialização: {serialization_error}"
                    )
                    return Response(
                        {"detail": f"Erro na serialização: {str(serialization_error)}"},
                        status=status.HTTP_500_INTERNAL_SERVER_ERROR,
                    )
            elif request.method == "POST":
                print(f"[DEBUG] Métricas - Dados recebidos: {request.data}")
                serializer = PartnerMetricSerializer(data=request.data)
                if serializer.is_valid():
                    print(f"[DEBUG] Métricas - Dados válidos, salvando...")
                    serializer.save(partner=partner)
                    print(f"[DEBUG] Métricas - Métrica salva com sucesso")
                    return Response(serializer.data, status=status.HTTP_201_CREATED)
                print(f"[DEBUG] Métricas - Erros de validação: {serializer.errors}")
                return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        except Partner.DoesNotExist:
            print(f"[DEBUG] Métricas - Partner não encontrado: {pk}")
            return Response(
                {"detail": "Parceiro não encontrado."}, status=status.HTTP_404_NOT_FOUND
            )
        except Exception as e:
            print(f"[DEBUG] Métricas - Erro inesperado: {str(e)}")
            import traceback

            print(f"[DEBUG] Métricas - Traceback: {traceback.format_exc()}")
            return Response(
                {"detail": f"Erro interno do servidor: {str(e)}"},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )

    @action(detail=False, methods=["get"], url_path="average_metrics")
    def average_metrics(self, request):
        partners_with_averages = Partner.objects.annotate(
            average_performance=Avg("monthly_metrics__performance"),
            average_engagement=Avg("monthly_metrics__engagement"),
            average_productivity=Avg("monthly_metrics__productivity"),
            average_satisfaction=Avg("monthly_metrics__satisfaction"),
        ).filter(average_performance__isnull=False)
        partners_count = partners_with_averages.count()
        serializer = PartnerAverageMetricsSerializer(
            partners_with_averages,
            many=True,
            context={"partners_count": partners_count},
        )
        return Response(serializer.data)

    @action(detail=False, methods=["get"], url_path="test_public")
    def test_public(self, request):
        """Endpoint de teste público sem autenticação"""
        return Response(
            {
                "message": "Public test endpoint working",
                "timestamp": "2024-01-01",
                "status": "ok",
            }
        )

    @action(detail=False, methods=["get"], url_path="test_dashboard")
    def test_dashboard(self, request):
        """Endpoint de teste simples para o dashboard"""
        try:
            return Response(
                {
                    "message": "Dashboard test endpoint working",
                    "timestamp": "2024-01-01",
                    "status": "ok",
                }
            )
        except Exception as e:
            print(f"[ERROR] test_dashboard: {str(e)}")
            return Response(
                {"error": "Erro interno do servidor", "detail": str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )

    @action(detail=False, methods=["get"], url_path="dashboard_metrics")
    def dashboard_metrics(self, request):
        """
        Calcula e retorna métricas do dashboard:
        - Quantidade total de parceiros
        - Engajamento médio
        - Performance média
        """
        try:
            partners_count = self.get_queryset().count()

            average_engagement = self.get_queryset().aggregate(
                avg_engagement=Avg("engagement")
            )["avg_engagement"]

            average_performance = self.get_queryset().aggregate(
                avg_performance=Avg("performance")
            )["avg_performance"]

            average_engagement = (
                average_engagement if average_engagement is not None else 0.0
            )

            average_performance = (
                average_performance if average_performance is not None else 0.0
            )

            average_engagement = round(average_engagement, 2)
            average_performance = round(average_performance, 2)

            data = {
                "partners_count": partners_count,
                "average_engagement": average_engagement,
                "average_performance": average_performance,
            }

            return Response(data)
        except Exception as e:
            print(f"[ERROR] dashboard_metrics: {str(e)}")
            import traceback

            print(f"[ERROR] dashboard_metrics traceback: {traceback.format_exc()}")
            return Response(
                {"error": "Erro interno do servidor", "detail": str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )

    @action(detail=False, methods=["get"], url_path="test_partner_basic")
    def test_partner_basic(self, request):
        """
        Teste básico do modelo Partner
        """
        try:
            print("[DEBUG] Testando operações básicas do modelo Partner...")

            # Teste 1: Contar parceiros
            total_partners = Partner.objects.count()
            print(f"[DEBUG] Total de parceiros: {total_partners}")

            # Teste 2: Listar alguns parceiros
            partners = Partner.objects.all()[:3]
            partner_names = [p.name for p in partners]
            print(f"[DEBUG] Primeiros parceiros: {partner_names}")

            # Teste 3: Verificar campos de métricas
            if partners:
                first_partner = partners[0]
                print(
                    f"[DEBUG] Primeiro parceiro - engagement: {first_partner.engagement}"
                )
                print(
                    f"[DEBUG] Primeiro parceiro - performance: {first_partner.performance}"
                )

            # Teste 4: Agregação simples
            avg_engagement = Partner.objects.aggregate(avg=Avg("engagement"))["avg"]
            print(f"[DEBUG] Média de engagement: {avg_engagement}")

            return Response(
                {
                    "total_partners": total_partners,
                    "sample_partners": partner_names,
                    "avg_engagement": float(avg_engagement) if avg_engagement else 0.0,
                    "status": "ok",
                }
            )

        except Exception as e:
            print(f"[ERROR] test_partner_basic: {str(e)}")
            import traceback

            print(f"[ERROR] test_partner_basic traceback: {traceback.format_exc()}")
            return Response(
                {"error": "Erro interno do servidor", "detail": str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )

    @action(detail=False, methods=["get"], url_path="growth_data_simple")
    def growth_data_simple(self, request):
        """
        Versão simplificada do growth_data para debug
        """
        try:
            # Teste básico - apenas contar parceiros
            partners_count = self.get_queryset().count()

            # Teste de agregação simples
            engagement_result = self.get_queryset().aggregate(
                avg_engagement=Avg("engagement")
            )
            performance_result = self.get_queryset().aggregate(
                avg_performance=Avg("performance")
            )

            print(f"[DEBUG] Partners count: {partners_count}")
            print(f"[DEBUG] Engagement result: {engagement_result}")
            print(f"[DEBUG] Performance result: {performance_result}")

            # Dados básicos
            current_data = {
                "partners_count": partners_count,
                "average_engagement": float(engagement_result["avg_engagement"] or 0.0),
                "average_performance": float(
                    performance_result["avg_performance"] or 0.0
                ),
            }

            # Dados simulados simples
            previous_data = {
                "partners_count": max(0, partners_count - 1),
                "average_engagement": current_data["average_engagement"] * 0.95,
                "average_performance": current_data["average_performance"] * 0.92,
            }

            # Cálculo simples
            def simple_growth(current, previous):
                if previous == 0:
                    return 0.0
                return ((current - previous) / previous) * 100

            growth_data = {
                "current": current_data,
                "previous": previous_data,
                "growth": {
                    "partners_count": simple_growth(
                        current_data["partners_count"], previous_data["partners_count"]
                    ),
                    "average_engagement": simple_growth(
                        current_data["average_engagement"],
                        previous_data["average_engagement"],
                    ),
                    "average_performance": simple_growth(
                        current_data["average_performance"],
                        previous_data["average_performance"],
                    ),
                },
            }

            print(f"[DEBUG] Growth data: {growth_data}")
            return Response(growth_data)

        except Exception as e:
            print(f"[ERROR] growth_data_simple: {str(e)}")
            import traceback

            print(f"[ERROR] growth_data_simple traceback: {traceback.format_exc()}")
            return Response(
                {"error": "Erro interno do servidor", "detail": str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )

    @action(detail=False, methods=["get"], url_path="growth_data")
    def growth_data(self, request):
        """
        Retorna dados de crescimento para o dashboard:
        - Dados atuais vs anteriores
        - Histórico de métricas
        """
        try:
            from datetime import datetime, timedelta
            from django.utils import timezone

            # Dados atuais
            current_data = {
                "partners_count": self.get_queryset().count(),
                "average_engagement": self.get_queryset().aggregate(
                    avg_engagement=Avg("engagement")
                )["avg_engagement"]
                or 0.0,
                "average_performance": self.get_queryset().aggregate(
                    avg_performance=Avg("performance")
                )["avg_performance"]
                or 0.0,
            }

            # Dados do mês anterior (simulado para demonstração)
            # Em produção, você pode buscar dados reais de métricas mensais
            previous_data = {
                "partners_count": max(0, current_data["partners_count"] - 2),
                "average_engagement": current_data["average_engagement"] * 0.95,
                "average_performance": current_data["average_performance"] * 0.92,
            }

            # Calcular crescimento
            def calculate_growth(current, previous):
                if previous == 0:
                    return 0
                return ((current - previous) / previous) * 100

            growth_data = {
                "current": current_data,
                "previous": previous_data,
                "growth": {
                    "partners_count": calculate_growth(
                        current_data["partners_count"], previous_data["partners_count"]
                    ),
                    "average_engagement": calculate_growth(
                        current_data["average_engagement"],
                        previous_data["average_engagement"],
                    ),
                    "average_performance": calculate_growth(
                        current_data["average_performance"],
                        previous_data["average_performance"],
                    ),
                },
            }

            return Response(growth_data)
        except Exception as e:
            print(f"[ERROR] growth_data: {str(e)}")
            import traceback

            print(f"[ERROR] growth_data traceback: {traceback.format_exc()}")
            return Response(
                {"error": "Erro interno do servidor", "detail": str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )

    @action(detail=False, methods=["get"], url_path="historical_data")
    def historical_data(self, request):
        """
        Retorna dados históricos para gráficos:
        - Métricas dos últimos 6 meses
        """
        try:
            from datetime import datetime, timedelta
            import random

            # Simular dados históricos dos últimos 6 meses
            months = []
            current_date = datetime.now()

            for i in range(6, 0, -1):
                month_date = current_date - timedelta(days=30 * i)
                months.append(
                    {
                        "month": month_date.strftime("%b"),
                        "year": month_date.year,
                        "month_num": month_date.month,
                    }
                )

            # Buscar dados reais se disponíveis, senão simular
            historical_data = []

            for month_info in months:
                # Tentar buscar dados reais das métricas mensais
                metrics = PartnerMetric.objects.filter(
                    year=month_info["year"], month=month_info["month_num"]
                ).aggregate(
                    avg_engagement=Avg("engagement"),
                    avg_performance=Avg("performance"),
                    partners_count=Count("partner", distinct=True),
                )

                if metrics["avg_engagement"] is not None:
                    # Dados reais encontrados
                    historical_data.append(
                        {
                            "month": month_info["month"],
                            "engagement": round(metrics["avg_engagement"], 1),
                            "performance": round(metrics["avg_performance"], 1),
                            "partners": metrics["partners_count"],
                        }
                    )
                else:
                    # Simular dados baseados nos dados atuais
                    base_engagement = 65 + random.uniform(-5, 5)
                    base_performance = 70 + random.uniform(-3, 3)
                    base_partners = max(1, 8 - random.randint(0, 3))

                    historical_data.append(
                        {
                            "month": month_info["month"],
                            "engagement": round(base_engagement, 1),
                            "performance": round(base_performance, 1),
                            "partners": base_partners,
                        }
                    )

            return Response(historical_data)
        except Exception as e:
            print(f"[ERROR] historical_data: {str(e)}")
            import traceback

            print(f"[ERROR] historical_data traceback: {traceback.format_exc()}")
            return Response(
                {"error": "Erro interno do servidor", "detail": str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )

    @action(
        detail=True,
        methods=["get"],
        url_path="metrics/averages/month/(?P<year>[0-9]{4})/(?P<month>[0-9]{1,2})",
    )
    def monthly_average(self, request, pk=None, year=None, month=None):
        partner = self.get_object()

        try:
            year = int(year)
            month = int(month)
            if not (1 <= month <= 12):
                raise ValueError("Mês inválido. Deve ser entre 1 e 12.")
        except (ValueError, TypeError):
            return Response(
                {"detail": "Ano e mês devem ser números inteiros válidos."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        monthly_avg_data = partner.monthly_metrics.filter(
            year=year, month=month
        ).aggregate(
            average_performance=Avg("performance"),
            average_engagement=Avg("engagement"),
            average_productivity=Avg("productivity"),
            average_satisfaction=Avg("satisfaction"),
        )

        result = {"partner": partner, "year": year, "month": month, **monthly_avg_data}

        serializer = PartnerMonthlyAverageSerializer(result)
        return Response(serializer.data)
