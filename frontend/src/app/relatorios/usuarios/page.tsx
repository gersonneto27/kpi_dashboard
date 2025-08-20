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
  Users,
  TrendingUp,
  Star,
  Activity,
} from "lucide-react";
import Link from "next/link";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useQuickPDFGenerator } from "@/hooks/use-quick-pdf";

const performanceData = [
  {
    month: "Jan",
    performance: 7.2,
    satisfacao: 8.1,
    engajamento: 6.8,
    usuarios: 45,
  },
  {
    month: "Fev",
    performance: 7.8,
    satisfacao: 8.3,
    engajamento: 7.2,
    usuarios: 52,
  },
  {
    month: "Mar",
    performance: 8.1,
    satisfacao: 8.0,
    engajamento: 7.8,
    usuarios: 48,
  },
  {
    month: "Abr",
    performance: 8.4,
    satisfacao: 8.5,
    engajamento: 8.2,
    usuarios: 61,
  },
  {
    month: "Mai",
    performance: 8.2,
    satisfacao: 8.4,
    engajamento: 8.0,
    usuarios: 58,
  },
  {
    month: "Jun",
    performance: 8.7,
    satisfacao: 8.8,
    engajamento: 8.5,
    usuarios: 65,
  },
];

const kpiByDepartment = [
  {
    departamento: "Vendas",
    performance: 8.5,
    satisfacao: 8.2,
    engajamento: 8.8,
    usuarios: 18,
  },
  {
    departamento: "Marketing",
    performance: 8.1,
    satisfacao: 8.6,
    engajamento: 8.3,
    usuarios: 12,
  },
  {
    departamento: "Suporte",
    performance: 7.9,
    satisfacao: 9.1,
    engajamento: 7.5,
    usuarios: 15,
  },
  {
    departamento: "TI",
    performance: 8.8,
    satisfacao: 8.0,
    engajamento: 8.2,
    usuarios: 8,
  },
  {
    departamento: "RH",
    performance: 8.3,
    satisfacao: 8.7,
    engajamento: 8.1,
    usuarios: 6,
  },
  {
    departamento: "Financeiro",
    performance: 8.6,
    satisfacao: 8.4,
    engajamento: 7.8,
    usuarios: 6,
  },
];

const engagementTrends = [
  {
    semana: "Sem 1",
    login_diario: 78,
    tempo_sistema: 4.2,
    acoes_realizadas: 156,
  },
  {
    semana: "Sem 2",
    login_diario: 82,
    tempo_sistema: 4.8,
    acoes_realizadas: 168,
  },
  {
    semana: "Sem 3",
    login_diario: 85,
    tempo_sistema: 5.1,
    acoes_realizadas: 172,
  },
  {
    semana: "Sem 4",
    login_diario: 88,
    tempo_sistema: 5.3,
    acoes_realizadas: 184,
  },
];

const satisfactionMetrics = [
  { categoria: "Interface", score: 8.7, feedback: "Excelente" },
  { categoria: "Performance", score: 8.3, feedback: "Muito Bom" },
  { categoria: "Funcionalidades", score: 8.9, feedback: "Excelente" },
  { categoria: "Suporte", score: 9.1, feedback: "Excelente" },
  { categoria: "Relatórios", score: 8.5, feedback: "Muito Bom" },
];

const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"];

export default function RelatorioUsuariosPage() {
  const [isLoading, setIsLoading] = useState(true);
  const { generateQuickPDF } = useQuickPDFGenerator();

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 1000);
  }, []);

  const handleDownloadPDF = async () => {
    const reportData = {
      title: "Relatório de Performance de Usuários",
      metrics: [
        {
          label: "Score de Performance",
          value: "8.7/10",
          trend: "+12% vs mês anterior",
        },
        {
          label: "Índice de Satisfação",
          value: "8.8/10",
          trend: "+8% vs mês anterior",
        },
        {
          label: "Taxa de Engajamento",
          value: "85%",
          trend: "+15% vs mês anterior",
        },
        {
          label: "Usuários Ativos",
          value: "65",
          trend: "+18% vs mês anterior",
        },
        {
          label: "Tempo Médio no Sistema",
          value: "5.3h/dia",
          trend: "+22% vs mês anterior",
        },
      ],
    };

    await generateQuickPDF(reportData);
  };

  if (isLoading) {
    return (
      <AuthGuard>
        <div className="h-screen bg-gray-950 text-white flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto"></div>
            <p className="mt-2 text-gray-400">
              Carregando dados de KPIs de usuários...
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
                      Relatório de Performance de Usuários
                    </h1>
                    <p className="text-gray-400 mt-1">
                      Análise de KPIs: Performance, Satisfação e Engajamento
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

              {/* Métricas principais */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="bg-gray-900 border-gray-800">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">
                          Score Performance
                        </p>
                        <p className="text-2xl font-bold text-white">8.7/10</p>
                        <p className="text-green-400 text-xs">
                          +12% vs mês anterior
                        </p>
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
                          Índice Satisfação
                        </p>
                        <p className="text-2xl font-bold text-white">8.8/10</p>
                        <p className="text-green-400 text-xs">
                          +8% vs mês anterior
                        </p>
                      </div>
                      <Star className="w-8 h-8 text-yellow-400" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900 border-gray-800">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">
                          Taxa Engajamento
                        </p>
                        <p className="text-2xl font-bold text-white">85%</p>
                        <p className="text-green-400 text-xs">
                          +15% vs mês anterior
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
                        <p className="text-gray-400 text-sm">Usuários Ativos</p>
                        <p className="text-2xl font-bold text-white">65</p>
                        <p className="text-green-400 text-xs">
                          +18% vs mês anterior
                        </p>
                      </div>
                      <Users className="w-8 h-8 text-purple-400" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Gráficos */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Performance, Satisfação e Engajamento */}
                <Card className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-white">
                      KPIs de Usuários - Evolução Mensal
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div
                      data-chart
                      data-chart-title="Performance, Satisfação e Engajamento"
                    >
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={performanceData}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                          />
                          <XAxis dataKey="month" stroke="#9CA3AF" />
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
                          <Line
                            type="monotone"
                            dataKey="engajamento"
                            stroke="#10B981"
                            strokeWidth={3}
                            name="Engajamento"
                            dot={{ fill: "#10B981", strokeWidth: 2, r: 6 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* KPIs por Departamento */}
                <Card className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-white">
                      Performance por Departamento
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div data-chart data-chart-title="KPIs por Departamento">
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={kpiByDepartment}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                          />
                          <XAxis dataKey="departamento" stroke="#9CA3AF" />
                          <YAxis stroke="#9CA3AF" domain={[0, 10]} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "#1F2937",
                              border: "1px solid #374151",
                              borderRadius: "8px",
                            }}
                          />
                          <Legend />
                          <Bar
                            dataKey="performance"
                            fill="#3B82F6"
                            radius={[4, 4, 0, 0]}
                            name="Performance"
                          />
                          <Bar
                            dataKey="satisfacao"
                            fill="#F59E0B"
                            radius={[4, 4, 0, 0]}
                            name="Satisfação"
                          />
                          <Bar
                            dataKey="engajamento"
                            fill="#10B981"
                            radius={[4, 4, 0, 0]}
                            name="Engajamento"
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Tendências de Engajamento */}
                <Card className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-white">
                      Tendências de Engajamento
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div
                      data-chart
                      data-chart-title="Engajamento Semanal dos Usuários"
                    >
                      <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={engagementTrends}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                          />
                          <XAxis dataKey="semana" stroke="#9CA3AF" />
                          <YAxis stroke="#9CA3AF" />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "#1F2937",
                              border: "1px solid #374151",
                              borderRadius: "8px",
                            }}
                          />
                          <Legend />
                          <Area
                            type="monotone"
                            dataKey="login_diario"
                            stroke="#8B5CF6"
                            fill="#8B5CF6"
                            fillOpacity={0.3}
                            name="Login Diário (%)"
                          />
                          <Area
                            type="monotone"
                            dataKey="tempo_sistema"
                            stroke="#EF4444"
                            fill="#EF4444"
                            fillOpacity={0.3}
                            name="Tempo Sistema (h)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Satisfação por Categoria */}
                <Card className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-white">
                      Índices de Satisfação
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div data-chart data-chart-title="Satisfação por Categoria">
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart
                          data={satisfactionMetrics}
                          layout="horizontal"
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                          />
                          <XAxis
                            type="number"
                            domain={[0, 10]}
                            stroke="#9CA3AF"
                          />
                          <YAxis
                            dataKey="categoria"
                            type="category"
                            stroke="#9CA3AF"
                          />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "#1F2937",
                              border: "1px solid #374151",
                              borderRadius: "8px",
                            }}
                          />
                          <Bar
                            dataKey="score"
                            fill="#F59E0B"
                            radius={[0, 4, 4, 0]}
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
