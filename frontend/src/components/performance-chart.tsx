"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useEffect, useState, useCallback } from "react";
import { partnersApi } from "@/lib/api";

interface ChartData {
  month: string;
  engagement: number;
  performance: number;
  partners: number;
}

interface GrowthData {
  current_month: {
    engagement: number;
    performance: number;
    partners: number;
  };
  previous_months: Array<{
    month: string;
    engagement: number;
    performance: number;
    partners: number;
  }>;
}

export function PerformanceChart() {
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchGrowthData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const historicalData = await partnersApi.getHistoricalData();

      // Transformar os dados para o formato do gráfico
      const chartData: ChartData[] = historicalData.map((item: any) => ({
        month: item.month,
        engagement: item.engagement,
        performance: item.performance,
        partners: item.partners,
      }));

      setChartData(chartData);
    } catch (err) {
      console.error("Erro ao buscar dados históricos:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Não foi possível carregar os dados históricos."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGrowthData();
  }, [fetchGrowthData]);

  if (loading) {
    return (
      <Card className="bg-gray-900 border border-gray-800">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-white">
            Crescimento dos Indicadores
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse">
            <div className="h-64 bg-gray-800 rounded"></div>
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
            Crescimento dos Indicadores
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

  if (!chartData.length) {
    return (
      <Card className="bg-gray-900 border border-gray-800">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-white">
            Crescimento dos Indicadores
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
          Crescimento dos Indicadores
        </CardTitle>
        <p className="text-sm text-gray-400 truncate">
          Evolução dos principais indicadores nos últimos 6 meses
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="h-48 sm:h-64 min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis
                dataKey="month"
                stroke="#9ca3af"
                fontSize={10}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#9ca3af"
                fontSize={10}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1f2937",
                  border: "1px solid #374151",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.3)",
                  color: "#f9fafb",
                }}
                labelStyle={{ color: "#f9fafb", fontWeight: "600" }}
                formatter={(value: any, name: string) => [
                  `${value}${name === "partners" ? "" : "%"}`,
                  name === "engagement"
                    ? "Engajamento"
                    : name === "performance"
                    ? "Performance"
                    : "Parceiros",
                ]}
              />
              <Legend
                wrapperStyle={{ paddingTop: "10px", color: "#f9fafb" }}
                formatter={(value) =>
                  value === "engagement"
                    ? "Engajamento"
                    : value === "performance"
                    ? "Performance"
                    : "Parceiros"
                }
              />
              <Line
                type="monotone"
                dataKey="engagement"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={{ fill: "#3b82f6", strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: "#3b82f6", strokeWidth: 2 }}
              />
              <Line
                type="monotone"
                dataKey="performance"
                stroke="#f59e0b"
                strokeWidth={3}
                dot={{ fill: "#f59e0b", strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: "#f59e0b", strokeWidth: 2 }}
              />
              <Line
                type="monotone"
                dataKey="partners"
                stroke="#8b5cf6"
                strokeWidth={3}
                dot={{ fill: "#8b5cf6", strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: "#8b5cf6", strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-center">
          {chartData.length >= 2 && (
            <>
              <div className="p-2 sm:p-3 bg-blue-900/20 rounded-lg border border-blue-800 min-h-0">
                <p className="text-xs text-blue-300 font-medium truncate">
                  Engajamento
                </p>
                <p className="text-sm sm:text-lg font-bold text-blue-200 truncate">
                  {chartData[chartData.length - 1].engagement >
                  chartData[chartData.length - 2].engagement
                    ? "+"
                    : ""}
                  {(
                    ((chartData[chartData.length - 1].engagement -
                      chartData[chartData.length - 2].engagement) /
                      chartData[chartData.length - 2].engagement) *
                    100
                  ).toFixed(1)}
                  %
                </p>
                <p className="text-xs text-blue-400 truncate">
                  vs mês anterior
                </p>
              </div>
              <div className="p-2 sm:p-3 bg-orange-900/20 rounded-lg border border-orange-800 min-h-0">
                <p className="text-xs text-orange-300 font-medium truncate">
                  Performance
                </p>
                <p className="text-sm sm:text-lg font-bold text-orange-200 truncate">
                  {chartData[chartData.length - 1].performance >
                  chartData[chartData.length - 2].performance
                    ? "+"
                    : ""}
                  {(
                    ((chartData[chartData.length - 1].performance -
                      chartData[chartData.length - 2].performance) /
                      chartData[chartData.length - 2].performance) *
                    100
                  ).toFixed(1)}
                  %
                </p>
                <p className="text-xs text-orange-400 truncate">
                  vs mês anterior
                </p>
              </div>
              <div className="p-2 sm:p-3 bg-purple-900/20 rounded-lg border border-purple-800 min-h-0">
                <p className="text-xs text-purple-300 font-medium truncate">
                  Parceiros
                </p>
                <p className="text-sm sm:text-lg font-bold text-purple-200 truncate">
                  {chartData[chartData.length - 1].partners >
                  chartData[chartData.length - 2].partners
                    ? "+"
                    : ""}
                  {(
                    ((chartData[chartData.length - 1].partners -
                      chartData[chartData.length - 2].partners) /
                      chartData[chartData.length - 2].partners) *
                    100
                  ).toFixed(1)}
                  %
                </p>
                <p className="text-xs text-purple-400 truncate">
                  vs mês anterior
                </p>
              </div>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export { PerformanceChart as default };
