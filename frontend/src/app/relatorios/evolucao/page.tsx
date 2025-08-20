"use client";

import { useEffect, useState } from "react";
import { AuthGuard } from "@/components/auth-guard";
import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Download,
  TrendingUp,
  TrendingDown,
  Activity,
  Target,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useQuickPDFGenerator } from "@/hooks/use-quick-pdf";
import { Breadcrumbs } from "@/components/breadcrumbs";

const evolutionData = [
  {
    periodo: "Jan",
    performance: 7.2,
    satisfacao: 8.1,
    engajamento: 68,
    usuarios: 45,
    crescimento_performance: 5.2,
    crescimento_satisfacao: 8.1,
    crescimento_engajamento: 12.5,
  },
  {
    periodo: "Fev",
    performance: 7.8,
    satisfacao: 8.3,
    engajamento: 72,
    usuarios: 52,
    crescimento_performance: 8.3,
    crescimento_satisfacao: 2.5,
    crescimento_engajamento: 5.9,
  },
  {
    periodo: "Mar",
    performance: 8.1,
    satisfacao: 8.0,
    engajamento: 78,
    usuarios: 48,
    crescimento_performance: 3.8,
    crescimento_satisfacao: -3.6,
    crescimento_engajamento: 8.3,
  },
  {
    periodo: "Abr",
    performance: 8.4,
    satisfacao: 8.5,
    engajamento: 82,
    usuarios: 61,
    crescimento_performance: 3.7,
    crescimento_satisfacao: 6.3,
    crescimento_engajamento: 5.1,
  },
  {
    periodo: "Mai",
    performance: 8.2,
    satisfacao: 8.4,
    engajamento: 80,
    usuarios: 58,
    crescimento_performance: -2.4,
    crescimento_satisfacao: -1.2,
    crescimento_engajamento: -2.4,
  },
  {
    periodo: "Jun",
    performance: 8.7,
    satisfacao: 8.8,
    engajamento: 85,
    usuarios: 65,
    crescimento_performance: 6.1,
    crescimento_satisfacao: 4.8,
    crescimento_engajamento: 6.3,
  },
];

const quarterlyTrends = [
  { trimestre: "Q1 2024", meta: 8.0, realizado: 7.7, variacao: -3.8 },
  { trimestre: "Q2 2024", meta: 8.2, realizado: 8.4, variacao: 2.4 },
  { trimestre: "Q3 2024", meta: 8.3, realizado: 8.6, variacao: 3.6 },
  { trimestre: "Q4 2024", meta: 8.5, realizado: 8.8, variacao: 3.5 },
];

const departmentEvolution = [
  {
    departamento: "Vendas",
    jan: 8.1,
    fev: 8.3,
    mar: 8.2,
    abr: 8.6,
    mai: 8.4,
    jun: 8.8,
  },
  {
    departamento: "Marketing",
    jan: 7.8,
    fev: 8.0,
    mar: 8.1,
    abr: 8.3,
    mai: 8.5,
    jun: 8.7,
  },
  {
    departamento: "Suporte",
    jan: 8.5,
    fev: 8.7,
    mar: 8.4,
    abr: 8.9,
    mai: 8.8,
    jun: 9.1,
  },
  {
    departamento: "TI",
    jan: 8.0,
    fev: 8.2,
    mar: 8.6,
    abr: 8.8,
    mai: 8.7,
    jun: 8.9,
  },
];

export default function RelatorioEvolucaoPage() {
  const [isLoading, setIsLoading] = useState(true);
  const { generateQuickPDF } = useQuickPDFGenerator();

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 1000);
  }, []);

  const handleDownloadPDF = async () => {
    const reportData = {
      title: "Relatório de Evolução",
      metrics: [
        {
          label: "Crescimento Performance",
          value: "+12%",
          trend: "Tendência positiva constante",
        },
        {
          label: "Evolução Satisfação",
          value: "+8.6%",
          trend: "Melhoria consistente",
        },
        {
          label: "Aumento Engajamento",
          value: "+25%",
          trend: "Crescimento acelerado",
        },
        {
          label: "Expansão Base Usuários",
          value: "+44%",
          trend: "Crescimento sustentável",
        },
      ],
    };

    await generateQuickPDF(reportData);
  };

  const breadcrumbItems = [
    { label: "Dashboard", href: "/" },
    { label: "Relatórios", href: "/relatorios" },
    { label: "Evolução" },
  ];

  if (isLoading) {
    return (
      <AuthGuard>
        <div className="h-screen bg-gray-950 text-white flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto"></div>
            <p className="mt-2 text-gray-400">
              Carregando dados de evolução...
            </p>
          </div>
        </div>
      </AuthGuard>
    );
  }

  return (
    <AuthGuard>
      <div className="h-screen bg-gray-950 text-white overflow-hidden">
        <div className="flex flex-col lg:flex-row h-full">
          <Sidebar onAddPartner={() => {}} />

          <main className="flex-1 p-4 sm:p-6 overflow-y-auto min-h-0">
            <Header onAddPartner={() => {}} />

            <div className="mt-4 sm:mt-6 space-y-4 sm:space-y-6">
              {/* Breadcrumbs */}
              <Breadcrumbs items={breadcrumbItems} />

              {/* Header do relatório */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-center gap-3">
                  <Link href="/relatorios">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-gray-700 text-gray-300 hover:bg-gray-800"
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Voltar
                    </Button>
                  </Link>
                  <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-white">
                      Relatório de Evolução
                    </h1>
                    <p className="text-gray-400 mt-1">
                      Análise de tendências e crescimento dos KPIs
                    </p>
                  </div>
                </div>
                <Button
                  onClick={handleDownloadPDF}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Baixar PDF
                </Button>
              </div>

              {/* Métricas de evolução */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="bg-gray-900 border-gray-800">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">
                          Crescimento Performance
                        </p>
                        <p className="text-2xl font-bold text-white">+20.8%</p>
                        <p className="text-green-400 text-xs">Jan a Jun 2024</p>
                      </div>
                      <TrendingUp className="w-8 h-8 text-blue-400" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900 border-gray-800">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">
                          Evolução Satisfação
                        </p>
                        <p className="text-2xl font-bold text-white">+8.6%</p>
                        <p className="text-green-400 text-xs">
                          Tendência positiva
                        </p>
                      </div>
                      <Target className="w-8 h-8 text-yellow-400" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900 border-gray-800">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">
                          Aumento Engajamento
                        </p>
                        <p className="text-2xl font-bold text-white">+25%</p>
                        <p className="text-green-400 text-xs">
                          Crescimento acelerado
                        </p>
                      </div>
                      <Activity className="w-8 h-8 text-green-400" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900 border-gray-800">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">
                          Expansão Usuários
                        </p>
                        <p className="text-2xl font-bold text-white">+44%</p>
                        <p className="text-green-400 text-xs">
                          Base em crescimento
                        </p>
                      </div>
                      <TrendingUp className="w-8 h-8 text-purple-400" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Gráficos de evolução */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Evolução dos KPIs Principais */}
                <Card className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-white">
                      Evolução dos KPIs Principais
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div
                      data-chart
                      data-chart-title="Tendências dos KPIs ao Longo do Tempo"
                    >
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={evolutionData}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                          />
                          <XAxis dataKey="periodo" stroke="#9CA3AF" />
                          <YAxis stroke="#9CA3AF" domain={[0, 10]} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "#1F2937",
                              border: "1px solid #374151",
                              borderRadius: "8px",
                            }}
                          />
                          <Legend />
                          <Line
                            type="monotone"
                            dataKey="performance"
                            stroke="#3B82F6"
                            strokeWidth={3}
                            name="Performance"
                            dot={{ fill: "#3B82F6", strokeWidth: 2, r: 6 }}
                          />
                          <Line
                            type="monotone"
                            dataKey="satisfacao"
                            stroke="#F59E0B"
                            strokeWidth={3}
                            name="Satisfação"
                            dot={{ fill: "#F59E0B", strokeWidth: 2, r: 6 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Taxa de Crescimento Mensal */}
                <Card className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-white">
                      Taxa de Crescimento Mensal
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div
                      data-chart
                      data-chart-title="Percentual de Crescimento por Mês"
                    >
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={evolutionData}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                          />
                          <XAxis dataKey="periodo" stroke="#9CA3AF" />
                          <YAxis stroke="#9CA3AF" />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "#1F2937",
                              border: "1px solid #374151",
                              borderRadius: "8px",
                            }}
                          />
                          <Legend />
                          <Bar
                            dataKey="crescimento_performance"
                            fill="#3B82F6"
                            radius={[4, 4, 0, 0]}
                            name="Crescimento Performance (%)"
                          />
                          <Bar
                            dataKey="crescimento_engajamento"
                            fill="#10B981"
                            radius={[4, 4, 0, 0]}
                            name="Crescimento Engajamento (%)"
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Evolução do Engajamento */}
                <Card className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-white">
                      Evolução do Engajamento
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div
                      data-chart
                      data-chart-title="Crescimento do Engajamento de Usuários"
                    >
                      <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={evolutionData}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                          />
                          <XAxis dataKey="periodo" stroke="#9CA3AF" />
                          <YAxis stroke="#9CA3AF" />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "#1F2937",
                              border: "1px solid #374151",
                              borderRadius: "8px",
                            }}
                          />
                          <Area
                            type="monotone"
                            dataKey="engajamento"
                            stroke="#10B981"
                            fill="#10B981"
                            fillOpacity={0.3}
                            name="Taxa de Engajamento (%)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Metas vs Realizado */}
                <Card className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-white">
                      Metas vs Realizado
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div
                      data-chart
                      data-chart-title="Comparativo Metas e Resultados Trimestrais"
                    >
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={quarterlyTrends}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                          />
                          <XAxis dataKey="trimestre" stroke="#9CA3AF" />
                          <YAxis stroke="#9CA3AF" domain={[7, 9]} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "#1F2937",
                              border: "1px solid #374151",
                              borderRadius: "8px",
                            }}
                          />
                          <Legend />
                          <Bar
                            dataKey="meta"
                            fill="#6B7280"
                            radius={[4, 4, 0, 0]}
                            name="Meta"
                          />
                          <Bar
                            dataKey="realizado"
                            fill="#10B981"
                            radius={[4, 4, 0, 0]}
                            name="Realizado"
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
