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
  Star,
  Activity,
  Users,
  Building2,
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
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useQuickPDFGenerator } from "@/hooks/use-quick-pdf";
import { Breadcrumbs } from "@/components/breadcrumbs";

const overallMetrics = [
  { kpi: "Performance", atual: 8.7, meta: 8.5, anterior: 8.2 },
  { kpi: "Satisfação", atual: 8.8, meta: 8.6, anterior: 8.3 },
  { kpi: "Engajamento", atual: 85, meta: 80, anterior: 75 },
  { kpi: "Produtividade", atual: 8.9, meta: 8.4, anterior: 8.1 },
  { kpi: "Qualidade", atual: 9.1, meta: 8.8, anterior: 8.7 },
];

const departmentOverview = [
  {
    departamento: "Vendas",
    performance: 8.8,
    satisfacao: 8.2,
    engajamento: 88,
    usuarios: 18,
    produtividade: 9.1,
    status: "Excelente",
  },
  {
    departamento: "Marketing",
    performance: 8.7,
    satisfacao: 8.6,
    engajamento: 83,
    usuarios: 12,
    produtividade: 8.4,
    status: "Muito Bom",
  },
  {
    departamento: "Suporte",
    performance: 7.9,
    satisfacao: 9.1,
    engajamento: 75,
    usuarios: 15,
    produtividade: 8.8,
    status: "Bom",
  },
  {
    departamento: "TI",
    performance: 8.9,
    satisfacao: 8.0,
    engajamento: 82,
    usuarios: 8,
    produtividade: 9.3,
    status: "Excelente",
  },
  {
    departamento: "RH",
    performance: 8.3,
    satisfacao: 8.7,
    engajamento: 81,
    usuarios: 6,
    produtividade: 8.1,
    status: "Muito Bom",
  },
  {
    departamento: "Financeiro",
    performance: 8.6,
    satisfacao: 8.4,
    engajamento: 78,
    usuarios: 6,
    produtividade: 8.7,
    status: "Muito Bom",
  },
];

const globalTrends = [
  { periodo: "Jan", geral: 7.8, meta: 8.0 },
  { periodo: "Fev", geral: 8.1, meta: 8.1 },
  { periodo: "Mar", geral: 8.0, meta: 8.2 },
  { periodo: "Abr", geral: 8.3, meta: 8.3 },
  { periodo: "Mai", geral: 8.5, meta: 8.4 },
  { periodo: "Jun", geral: 8.7, meta: 8.5 },
];

const distributionData = [
  { nivel: "Excelente (9-10)", count: 28, percentage: 43 },
  { nivel: "Muito Bom (8-8.9)", count: 25, percentage: 38 },
  { nivel: "Bom (7-7.9)", count: 10, percentage: 15 },
  { nivel: "Regular (6-6.9)", count: 2, percentage: 3 },
  { nivel: "Baixo (<6)", count: 1, percentage: 1 },
];

const radarData = [
  { categoria: "Performance", valor: 8.7, maximo: 10 },
  { categoria: "Satisfação", valor: 8.8, maximo: 10 },
  { categoria: "Engajamento", valor: 8.5, maximo: 10 },
  { categoria: "Produtividade", valor: 8.9, maximo: 10 },
  { categoria: "Qualidade", valor: 9.1, maximo: 10 },
  { categoria: "Inovação", valor: 8.3, maximo: 10 },
];

const COLORS = ["#10B981", "#3B82F6", "#F59E0B", "#EF4444", "#8B5CF6"];

export default function RelatorioGeralPage() {
  const [isLoading, setIsLoading] = useState(true);
  const { generateQuickPDF } = useQuickPDFGenerator();

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 1000);
  }, []);

  const handleDownloadPDF = async () => {
    const reportData = {
      title: "Relatório Geral",
      metrics: [
        {
          label: "Performance Geral",
          value: "8.7/10",
          trend: "Excelente desempenho",
        },
        {
          label: "Satisfação Global",
          value: "8.8/10",
          trend: "Alta satisfação",
        },
        {
          label: "Engajamento Total",
          value: "85%",
          trend: "Ótimo engajamento",
        },
        {
          label: "Usuários Ativos",
          value: "65",
          trend: "Base ativa sólida",
        },
        {
          label: "Produtividade Média",
          value: "8.9/10",
          trend: "Alta produtividade",
        },
      ],
    };

    await generateQuickPDF(reportData);
  };

  const breadcrumbItems = [
    { label: "Dashboard", href: "/" },
    { label: "Relatórios", href: "/relatorios" },
    { label: "Geral" },
  ];

  if (isLoading) {
    return (
      <AuthGuard>
        <div className="h-screen bg-gray-950 text-white flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto"></div>
            <p className="mt-2 text-gray-400">Carregando relatório geral...</p>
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
                      Relatório Geral
                    </h1>
                    <p className="text-gray-400 mt-1">
                      Visão consolidada de todos os KPIs e departamentos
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

              {/* Métricas globais */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                <Card className="bg-gray-900 border-gray-800">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">
                          Performance Geral
                        </p>
                        <p className="text-2xl font-bold text-white">8.7/10</p>
                        <p className="text-green-400 text-xs">
                          ↗ Acima da meta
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
                          Satisfação Global
                        </p>
                        <p className="text-2xl font-bold text-white">8.8/10</p>
                        <p className="text-green-400 text-xs">↗ Excelente</p>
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
                          Engajamento Total
                        </p>
                        <p className="text-2xl font-bold text-white">85%</p>
                        <p className="text-green-400 text-xs">
                          ↗ Meta superada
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
                          6 departamentos
                        </p>
                      </div>
                      <Users className="w-8 h-8 text-purple-400" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900 border-gray-800">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">Produtividade</p>
                        <p className="text-2xl font-bold text-white">8.9/10</p>
                        <p className="text-green-400 text-xs">↗ Alto nível</p>
                      </div>
                      <Target className="w-8 h-8 text-orange-400" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Gráficos do relatório geral */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Visão Radar dos KPIs */}
                <Card className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-white">
                      Visão Radar dos KPIs
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div
                      data-chart
                      data-chart-title="Análise Multidimensional dos Indicadores"
                    >
                      <ResponsiveContainer width="100%" height={300}>
                        <RadarChart data={radarData}>
                          <PolarGrid />
                          <PolarAngleAxis dataKey="categoria" />
                          <PolarRadiusAxis domain={[0, 10]} />
                          <Radar
                            name="KPIs Atuais"
                            dataKey="valor"
                            stroke="#3B82F6"
                            fill="#3B82F6"
                            fillOpacity={0.3}
                            strokeWidth={2}
                          />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Performance por Departamento */}
                <Card className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-white">
                      Performance por Departamento
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div
                      data-chart
                      data-chart-title="Comparativo de Departamentos"
                    >
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={departmentOverview}>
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
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Tendência Geral vs Meta */}
                <Card className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-white">
                      Tendência Geral vs Meta
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div
                      data-chart
                      data-chart-title="Acompanhamento de Metas Mensais"
                    >
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={globalTrends}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#374151"
                          />
                          <XAxis dataKey="periodo" stroke="#9CA3AF" />
                          <YAxis stroke="#9CA3AF" domain={[7.5, 9]} />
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
                            dataKey="geral"
                            stroke="#10B981"
                            strokeWidth={3}
                            name="Performance Geral"
                            dot={{ fill: "#10B981", strokeWidth: 2, r: 6 }}
                          />
                          <Line
                            type="monotone"
                            dataKey="meta"
                            stroke="#6B7280"
                            strokeWidth={2}
                            strokeDasharray="5 5"
                            name="Meta"
                            dot={{ fill: "#6B7280", strokeWidth: 2, r: 4 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Distribuição de Níveis */}
                <Card className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-white">
                      Distribuição de Níveis de Performance
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div
                      data-chart
                      data-chart-title="Classificação dos Usuários por Nível"
                    >
                      <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                          <Pie
                            data={distributionData}
                            cx="50%"
                            cy="50%"
                            outerRadius={100}
                            fill="#8884d8"
                            dataKey="percentage"
                            label={({ nivel, percentage }) => `${percentage}%`}
                          >
                            {distributionData.map((entry, index) => (
                              <Cell
                                key={`cell-${index}`}
                                fill={COLORS[index % COLORS.length]}
                              />
                            ))}
                          </Pie>
                          <Tooltip />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Resumo por departamento */}
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-blue-400" />
                    Resumo por Departamento
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-700">
                          <th className="text-left p-3 text-gray-300">
                            Departamento
                          </th>
                          <th className="text-left p-3 text-gray-300">
                            Performance
                          </th>
                          <th className="text-left p-3 text-gray-300">
                            Satisfação
                          </th>
                          <th className="text-left p-3 text-gray-300">
                            Engajamento
                          </th>
                          <th className="text-left p-3 text-gray-300">
                            Usuários
                          </th>
                          <th className="text-left p-3 text-gray-300">
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {departmentOverview.map((dept, index) => (
                          <tr key={index} className="border-b border-gray-800">
                            <td className="p-3 text-white font-medium">
                              {dept.departamento}
                            </td>
                            <td className="p-3 text-blue-400">
                              {dept.performance}/10
                            </td>
                            <td className="p-3 text-yellow-400">
                              {dept.satisfacao}/10
                            </td>
                            <td className="p-3 text-green-400">
                              {dept.engajamento}%
                            </td>
                            <td className="p-3 text-purple-400">
                              {dept.usuarios}
                            </td>
                            <td className="p-3">
                              <span
                                className={`px-2 py-1 rounded-full text-xs ${
                                  dept.status === "Excelente"
                                    ? "bg-green-500/20 text-green-400"
                                    : dept.status === "Muito Bom"
                                    ? "bg-blue-500/20 text-blue-400"
                                    : "bg-yellow-500/20 text-yellow-400"
                                }`}
                              >
                                {dept.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
