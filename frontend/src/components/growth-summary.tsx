import {
  TrendingUp,
  TrendingDown,
  Minus,
  Target,
  Users,
  BarChart3,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { partnersApi } from "@/lib/api";
import { useEffect, useState, useCallback } from "react";

interface GrowthSummary {
  metric: string;
  currentValue: number;
  previousValue: number;
  percentageChange: number;
  trend: "up" | "down" | "neutral";
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

export function GrowthSummary() {
  const [growthData, setGrowthData] = useState<GrowthSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchGrowthData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      console.log("[DEBUG] Iniciando busca de dados de crescimento...");

      // Primeiro testar o endpoint simplificado
      try {
        console.log("[DEBUG] Testando endpoint simplificado...");
        const simpleResult = await partnersApi.getGrowthDataSimple();
        console.log(
          "[DEBUG] Resultado do endpoint simplificado:",
          simpleResult
        );

        // Se o endpoint simplificado funcionar, usar os dados
        const growthDataResponse = simpleResult;

        const summary: GrowthSummary[] = [
          {
            metric: "Total de Parceiros",
            currentValue: growthDataResponse.current.partners_count,
            previousValue: growthDataResponse.previous.partners_count,
            percentageChange: growthDataResponse.growth.partners_count,
            trend:
              growthDataResponse.growth.partners_count > 0
                ? "up"
                : growthDataResponse.growth.partners_count < 0
                ? "down"
                : "neutral",
            icon: Users,
            color: "purple",
          },
          {
            metric: "Engajamento Médio",
            currentValue: growthDataResponse.current.average_engagement,
            previousValue: growthDataResponse.previous.average_engagement,
            percentageChange: growthDataResponse.growth.average_engagement,
            trend:
              growthDataResponse.growth.average_engagement > 0
                ? "up"
                : growthDataResponse.growth.average_engagement < 0
                ? "down"
                : "neutral",
            icon: BarChart3,
            color: "blue",
          },
          {
            metric: "Performance Média",
            currentValue: growthDataResponse.current.average_performance,
            previousValue: growthDataResponse.previous.average_performance,
            percentageChange: growthDataResponse.growth.average_performance,
            trend:
              growthDataResponse.growth.average_performance > 0
                ? "up"
                : growthDataResponse.growth.average_performance < 0
                ? "down"
                : "neutral",
            icon: Target,
            color: "orange",
          },
        ];

        console.log("[DEBUG] Dados de crescimento processados:", summary);
        setGrowthData(summary);
      } catch (simpleError) {
        console.error("[ERROR] Endpoint simplificado falhou:", simpleError);

        // Se o endpoint simplificado falhar, tentar o original
        console.log("[DEBUG] Tentando endpoint original...");
        const growthDataResponse = await partnersApi.getGrowthData();
        console.log(
          "[DEBUG] Resultado do endpoint original:",
          growthDataResponse
        );

        const summary: GrowthSummary[] = [
          {
            metric: "Total de Parceiros",
            currentValue: growthDataResponse.current.partners_count,
            previousValue: growthDataResponse.previous.partners_count,
            percentageChange: growthDataResponse.growth.partners_count,
            trend:
              growthDataResponse.growth.partners_count > 0
                ? "up"
                : growthDataResponse.growth.partners_count < 0
                ? "down"
                : "neutral",
            icon: Users,
            color: "purple",
          },
          {
            metric: "Engajamento Médio",
            currentValue: growthDataResponse.current.average_engagement,
            previousValue: growthDataResponse.previous.average_engagement,
            percentageChange: growthDataResponse.growth.average_engagement,
            trend:
              growthDataResponse.growth.average_engagement > 0
                ? "up"
                : growthDataResponse.growth.average_engagement < 0
                ? "down"
                : "neutral",
            icon: BarChart3,
            color: "blue",
          },
          {
            metric: "Performance Média",
            currentValue: growthDataResponse.current.average_performance,
            previousValue: growthDataResponse.previous.average_performance,
            percentageChange: growthDataResponse.growth.average_performance,
            trend:
              growthDataResponse.growth.average_performance > 0
                ? "up"
                : growthDataResponse.growth.average_performance < 0
                ? "down"
                : "neutral",
            icon: Target,
            color: "orange",
          },
        ];

        console.log("[DEBUG] Dados de crescimento processados:", summary);
        setGrowthData(summary);
      }
    } catch (err) {
      console.error("Erro ao buscar dados de crescimento:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Não foi possível carregar os dados de crescimento."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGrowthData();
  }, [fetchGrowthData]);

  const getColorClasses = (color: string, trend: string) => {
    const colorMap = {
      purple: {
        bg: "bg-purple-900/20",
        text: "text-purple-300",
        border: "border-purple-800",
        icon: "text-purple-400",
      },
      blue: {
        bg: "bg-blue-900/20",
        text: "text-blue-300",
        border: "border-blue-800",
        icon: "text-blue-400",
      },
      orange: {
        bg: "bg-orange-900/20",
        text: "text-orange-300",
        border: "border-orange-800",
        icon: "text-orange-400",
      },
    };

    const baseClasses = colorMap[color as keyof typeof colorMap];
    const trendClasses = {
      up: "text-green-400",
      down: "text-red-400",
      neutral: "text-gray-400",
    };

    return {
      ...baseClasses,
      trend: trendClasses[trend as keyof typeof trendClasses],
    };
  };

  if (loading) {
    return (
      <Card className="bg-gray-900 border border-gray-800">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-white">
            Resumo de Crescimento
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[1, 2, 3].map((index) => (
              <div key={index} className="animate-pulse">
                <div className="h-20 bg-gray-800 rounded-lg"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="bg-gray-900 border border-gray-800">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-white">
            Resumo de Crescimento
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-red-400 text-center p-6 bg-red-900/20 rounded-lg border border-red-800">
            <p className="text-sm text-red-300 mb-4">{error}</p>
            <button
              onClick={fetchGrowthData}
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors text-sm"
            >
              Tentar novamente
            </button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!growthData.length) {
    return (
      <Card className="bg-gray-900 border border-gray-800">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-white">
            Resumo de Crescimento
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-gray-400 text-center p-6 bg-gray-800 rounded-lg border border-gray-700">
            <p>Nenhum dado de crescimento disponível</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gray-900 border border-gray-800">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-white truncate">
          Resumo de Crescimento
        </CardTitle>
        <p className="text-sm text-gray-400 truncate">
          Comparação com o período anterior
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {growthData.map((item, index) => {
            const colors = getColorClasses(item.color, item.trend);
            const IconComponent = item.icon;

            return (
              <div
                key={index}
                className={`p-3 sm:p-4 rounded-lg border ${colors.bg} ${colors.border} min-h-0`}
              >
                <div className="flex items-center justify-between mb-2 sm:mb-3">
                  <IconComponent
                    className={`w-4 h-4 sm:w-5 sm:h-5 ${colors.icon} flex-shrink-0`}
                  />
                  <div className="flex items-center gap-1 min-w-0">
                    {item.trend === "up" ? (
                      <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-green-400 flex-shrink-0" />
                    ) : item.trend === "down" ? (
                      <TrendingDown className="w-3 h-3 sm:w-4 sm:h-4 text-red-400 flex-shrink-0" />
                    ) : (
                      <Minus className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 flex-shrink-0" />
                    )}
                    <span
                      className={`text-xs sm:text-sm font-medium ${colors.trend} truncate`}
                    >
                      {item.trend === "up" ? "+" : ""}
                      {item.percentageChange.toFixed(1)}%
                    </span>
                  </div>
                </div>

                <div className="min-w-0">
                  <p
                    className={`text-xs sm:text-sm font-medium ${colors.text} truncate`}
                  >
                    {item.metric}
                  </p>
                  <p className="text-base sm:text-lg font-bold text-white mt-1 truncate">
                    {item.metric.includes("Parceiros")
                      ? item.currentValue.toLocaleString("pt-BR")
                      : `${item.currentValue.toFixed(1)}%`}
                  </p>
                  <p className="text-xs text-gray-400 mt-1 truncate">
                    {item.metric.includes("Parceiros")
                      ? `vs ${item.previousValue.toLocaleString(
                          "pt-BR"
                        )} anterior`
                      : `vs ${item.previousValue.toFixed(1)}% anterior`}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="p-3 sm:p-4 bg-gradient-to-r from-green-900/20 to-blue-900/20 rounded-lg border border-green-800">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-green-400 flex-shrink-0" />
            <h4 className="font-semibold text-green-300 text-sm sm:text-base truncate">
              Destaques do Período
            </h4>
          </div>
          <div className="text-xs sm:text-sm text-green-200">
            {growthData.filter((item) => item.trend === "up").length > 0 ? (
              <p>
                {growthData.filter((item) => item.trend === "up").length} de{" "}
                {growthData.length} indicadores apresentaram crescimento
                positivo no período.
              </p>
            ) : (
              <p>
                Monitore os indicadores para identificar oportunidades de
                melhoria.
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export { GrowthSummary as default };
