"use client";

import { AuthGuard } from "@/components/auth-guard";
import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Download,
  TrendingUp,
  TrendingDown,
  Calendar,
  Users,
  BarChart3,
  Filter,
  RefreshCcw,
  FileText,
  Image,
  ChevronDown,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useEffect, useState, useCallback } from "react";
import { partnersApi } from "@/lib/api";
import { useRouter } from "next/navigation";
import { usePDFGenerator } from "@/hooks/use-pdf-generator";
import { useSimpleToast } from "@/components/toast";
import { PDFExportWrapper } from "@/components/pdf-export-wrapper";
import { generateSimplePDF } from "@/utils/simple-pdf-generator";

interface PerformanceData {
  partner_id: number;
  partner_name: string;
  department: string;
  role: string;
  current_performance: number;
  previous_performance: number;
  performance_trend: number;
  engagement: number;
  productivity: number;
  satisfaction: number;
  last_activity: string;
}

interface ChartData {
  month: string;
  performance: number;
  engagement: number;
  productivity: number;
  satisfaction: number;
}

interface DepartmentData {
  name: string;
  value: number;
  color: string;
}

export default function PerformanceReportPage() {
  const router = useRouter();
  const { generateCustomPDF, generatePDFFromElement } = usePDFGenerator();
  const { showSuccess, showError, ToastContainer } = useSimpleToast();
  const [performanceData, setPerformanceData] = useState<PerformanceData[]>([]);
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [departmentData, setDepartmentData] = useState<DepartmentData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPeriod, setSelectedPeriod] = useState("6months");
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [exportLoading, setExportLoading] = useState<string | null>(null);

  const departmentColors = {
    backoffice: "#3b82f6",
    analistas: "#f59e0b",
  };

  const fetchPerformanceData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Buscar dados dos parceiros
      const partnersResponse = await partnersApi.getAll();
      const partners = partnersResponse.results || partnersResponse;

      // Buscar dados históricos
      const historicalData = await partnersApi.getHistoricalData();

      // Processar dados de performance
      const processedData: PerformanceData[] = partners.map((partner: any) => ({
        partner_id: partner.id,
        partner_name: partner.name,
        department: partner.department,
        role: partner.role,
        current_performance: parseFloat(partner.performance) || 0,
        previous_performance:
          parseFloat(partner.performance) * 0.9 + Math.random() * 20 - 10, // Simulado
        performance_trend: Math.random() * 20 - 10, // Simulado
        engagement: parseFloat(partner.engagement) || 0,
        productivity: parseFloat(partner.productivity) || 0,
        satisfaction: parseFloat(partner.satisfaction) || 0,
        last_activity: partner.last_activity,
      }));

      setPerformanceData(processedData);

      // Processar dados do gráfico
      const chartData: ChartData[] = historicalData.map((item: any) => ({
        month: item.month,
        performance: item.performance,
        engagement: item.engagement,
        productivity: item.performance * 0.8 + Math.random() * 10, // Simulado
        satisfaction: item.performance * 0.7 + Math.random() * 15, // Simulado
      }));

      setChartData(chartData);

      // Processar dados por departamento
      const departmentStats = processedData.reduce((acc: any, partner) => {
        if (!acc[partner.department]) {
          acc[partner.department] = { total: 0, count: 0 };
        }
        acc[partner.department].total += partner.current_performance;
        acc[partner.department].count += 1;
        return acc;
      }, {});

      const deptData: DepartmentData[] = Object.entries(departmentStats).map(
        ([dept, stats]: [string, any]) => ({
          name: dept === "backoffice" ? "Backoffice" : "Analistas",
          value: parseFloat((stats.total / stats.count).toFixed(2)),
          color:
            departmentColors[dept as keyof typeof departmentColors] ||
            "#6b7280",
        })
      );

      setDepartmentData(deptData);
    } catch (err) {
      console.error("Erro ao buscar dados de performance:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Não foi possível carregar os dados de performance."
      );
    } finally {
      setLoading(false);
    }
  }, [selectedPeriod, selectedDepartment]);

  useEffect(() => {
    fetchPerformanceData();
  }, [fetchPerformanceData]);

  const filteredData = performanceData.filter((partner) =>
    selectedDepartment === "all"
      ? true
      : partner.department === selectedDepartment
  );

  const averagePerformance =
    filteredData.length > 0
      ? filteredData.reduce(
          (sum, partner) => sum + partner.current_performance,
          0
        ) / filteredData.length
      : 0;

  const topPerformers = [...filteredData]
    .sort((a, b) => b.current_performance - a.current_performance)
    .slice(0, 5);

  const lowPerformers = [...filteredData]
    .sort((a, b) => a.current_performance - b.current_performance)
    .slice(0, 5);

  const generateReport = async (
    format: "json" | "pdf" | "pdf-visual" = "json"
  ) => {
    setExportLoading(format);

    try {
      const reportData = {
        period: selectedPeriod,
        department: selectedDepartment,
        totalPartners: filteredData.length,
        averagePerformance: averagePerformance.toFixed(2),
        topPerformers,
        lowPerformers,
        generatedAt: new Date().toISOString(),
      };

      if (format === "json") {
        const dataStr = JSON.stringify(reportData, null, 2);
        const dataBlob = new Blob([dataStr], { type: "application/json" });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `relatorio-performance-${new Date().getTime()}.json`;
        link.click();
        URL.revokeObjectURL(url);
        showSuccess("Relatório JSON baixado com sucesso!");
      } else if (format === "pdf") {
        const result = await generateCustomPDF(reportData, {
          filename: `relatorio-performance-${new Date().getTime()}.pdf`,
          orientation: "portrait",
        });

        if (!result.success) {
          throw new Error(result.message);
        }
        showSuccess("Relatório PDF gerado com sucesso!");
      } else if (format === "pdf-visual") {
        // Usar o gerador simples para evitar problemas com oklch
        const result = await generateSimplePDF(
          "report-content",
          `relatorio-performance-visual-${new Date().getTime()}.pdf`
        );

        if (!result.success) {
          throw new Error(result.message);
        }
        showSuccess("Relatório PDF com gráficos gerado com sucesso!");
      }
    } catch (error) {
      console.error("Erro ao gerar relatório:", error);
      const errorMessage =
        error instanceof Error ? error.message : "Erro ao gerar relatório";
      setError(errorMessage);
      showError(errorMessage);
    } finally {
      setExportLoading(null);
    }
  };

  if (loading) {
    return (
      <AuthGuard>
        <div className="h-screen bg-gray-950 text-white overflow-hidden">
          <div className="flex flex-col lg:flex-row h-full">
            <Sidebar onAddPartner={() => {}} />
            <main className="flex-1 p-4 sm:p-6 overflow-y-auto min-h-0">
              <Header onAddPartner={() => {}} />
              <div className="mt-6 flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
              </div>
            </main>
          </div>
        </div>
      </AuthGuard>
    );
  }

  if (error) {
    return (
      <AuthGuard>
        <div className="h-screen bg-gray-950 text-white overflow-hidden">
          <div className="flex flex-col lg:flex-row h-full">
            <Sidebar onAddPartner={() => {}} />
            <main className="flex-1 p-4 sm:p-6 overflow-y-auto min-h-0">
              <Header onAddPartner={() => {}} />
              <div className="mt-6">
                <Card className="bg-gray-900 border-gray-800">
                  <CardContent className="p-6">
                    <div className="text-red-400 text-center">
                      <p className="text-sm text-red-300 mb-4">{error}</p>
                      <Button
                        onClick={fetchPerformanceData}
                        className="bg-red-600 hover:bg-red-700"
                      >
                        <RefreshCcw className="w-4 h-4 mr-2" />
                        Tentar novamente
                      </Button>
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

  return (
    <AuthGuard>
      <div className="h-screen bg-gray-950 text-white overflow-hidden">
        <div className="flex flex-col lg:flex-row h-full">
          <Sidebar onAddPartner={() => {}} />

          <main className="flex-1 p-4 sm:p-6 overflow-y-auto min-h-0">
            <Header onAddPartner={() => {}} />

            <PDFExportWrapper exportId="report-content">
              <div className="mt-4 sm:mt-6 space-y-4 sm:space-y-6">
                {/* Header do Relatório */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => router.back()}
                      className="border-gray-700 hover:bg-gray-800"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </Button>
                    <div>
                      <h1 className="text-2xl sm:text-3xl font-bold text-white">
                        Relatório de Performance
                      </h1>
                      <p className="text-gray-400 mt-1">
                        Análise detalhada de performance dos parceiros
                      </p>
                    </div>
                  </div>

                  {/* Menu de Exportação */}
                  <div className="relative">
                    <div className="flex gap-2">
                      <Button
                        onClick={() => generateReport("pdf")}
                        className="bg-blue-600 hover:bg-blue-700"
                        disabled={exportLoading === "pdf"}
                      >
                        {exportLoading === "pdf" ? (
                          <>
                            <RefreshCcw className="w-4 h-4 mr-2 animate-spin" />
                            Gerando PDF...
                          </>
                        ) : (
                          <>
                            <FileText className="w-4 h-4 mr-2" />
                            Exportar PDF
                          </>
                        )}
                      </Button>

                      <div className="relative group">
                        <Button
                          variant="outline"
                          className="border-gray-700 hover:bg-gray-800"
                        >
                          <ChevronDown className="w-4 h-4" />
                        </Button>

                        <div className="absolute right-0 top-full mt-1 w-48 bg-gray-800 border border-gray-700 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                          <div className="py-1">
                            <button
                              onClick={() => generateReport("pdf-visual")}
                              disabled={exportLoading === "pdf-visual"}
                              className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white flex items-center gap-2"
                            >
                              {exportLoading === "pdf-visual" ? (
                                <>
                                  <RefreshCcw className="w-4 h-4 animate-spin" />
                                  Gerando PDF Visual...
                                </>
                              ) : (
                                <>
                                  <Image className="w-4 h-4" />
                                  PDF com Gráficos
                                </>
                              )}
                            </button>
                            <button
                              onClick={() => generateReport("json")}
                              disabled={exportLoading === "json"}
                              className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white flex items-center gap-2"
                            >
                              {exportLoading === "json" ? (
                                <>
                                  <RefreshCcw className="w-4 h-4 animate-spin" />
                                  Gerando JSON...
                                </>
                              ) : (
                                <>
                                  <Download className="w-4 h-4" />
                                  Dados JSON
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Filtros */}
                <Card className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Filter className="w-5 h-5" />
                      Filtros
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Período
                        </label>
                        <select
                          value={selectedPeriod}
                          onChange={(e) => setSelectedPeriod(e.target.value)}
                          className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-3 py-2"
                        >
                          <option value="1month">Último mês</option>
                          <option value="3months">Últimos 3 meses</option>
                          <option value="6months">Últimos 6 meses</option>
                          <option value="1year">Último ano</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Departamento
                        </label>
                        <select
                          value={selectedDepartment}
                          onChange={(e) =>
                            setSelectedDepartment(e.target.value)
                          }
                          className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-3 py-2"
                        >
                          <option value="all">Todos</option>
                          <option value="backoffice">Backoffice</option>
                          <option value="analistas">Analistas</option>
                        </select>
                      </div>
                      <div className="flex items-end">
                        <Button
                          onClick={fetchPerformanceData}
                          variant="outline"
                          className="w-full border-gray-700 hover:bg-gray-800"
                        >
                          <RefreshCcw className="w-4 h-4 mr-2" />
                          Atualizar
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Métricas Resumo */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Card className="bg-gray-900 border-gray-800">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-400 text-sm">
                            Total de Parceiros
                          </p>
                          <p className="text-2xl font-bold text-white">
                            {filteredData.length}
                          </p>
                        </div>
                        <Users className="w-8 h-8 text-blue-400" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gray-900 border-gray-800">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-400 text-sm">
                            Performance Média
                          </p>
                          <p className="text-2xl font-bold text-white">
                            {averagePerformance.toFixed(1)}%
                          </p>
                        </div>
                        <BarChart3 className="w-8 h-8 text-green-400" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gray-900 border-gray-800">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-400 text-sm">
                            Melhor Performance
                          </p>
                          <p className="text-2xl font-bold text-white">
                            {topPerformers.length > 0
                              ? topPerformers[0].current_performance.toFixed(1)
                              : 0}
                            %
                          </p>
                        </div>
                        <TrendingUp className="w-8 h-8 text-emerald-400" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gray-900 border-gray-800">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-400 text-sm">
                            Menor Performance
                          </p>
                          <p className="text-2xl font-bold text-white">
                            {lowPerformers.length > 0
                              ? lowPerformers[0].current_performance.toFixed(1)
                              : 0}
                            %
                          </p>
                        </div>
                        <TrendingDown className="w-8 h-8 text-red-400" />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Gráficos */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Gráfico de Tendências */}
                  <Card className="bg-gray-900 border-gray-800">
                    <CardHeader>
                      <CardTitle className="text-white">
                        Tendências de Performance
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={chartData}>
                            <CartesianGrid
                              strokeDasharray="3 3"
                              stroke="#374151"
                            />
                            <XAxis
                              dataKey="month"
                              stroke="#9ca3af"
                              fontSize={12}
                              tickLine={false}
                              axisLine={false}
                            />
                            <YAxis
                              stroke="#9ca3af"
                              fontSize={12}
                              tickLine={false}
                              axisLine={false}
                              tickFormatter={(value) => `${value}%`}
                            />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: "#1f2937",
                                border: "1px solid #374151",
                                borderRadius: "8px",
                                color: "#f9fafb",
                              }}
                              formatter={(value: any, name: string) => [
                                `${value}%`,
                                name === "performance"
                                  ? "Performance"
                                  : name === "engagement"
                                  ? "Engajamento"
                                  : name === "productivity"
                                  ? "Produtividade"
                                  : "Satisfação",
                              ]}
                            />
                            <Legend />
                            <Line
                              type="monotone"
                              dataKey="performance"
                              stroke="#3b82f6"
                              strokeWidth={3}
                              name="Performance"
                            />
                            <Line
                              type="monotone"
                              dataKey="engagement"
                              stroke="#f59e0b"
                              strokeWidth={3}
                              name="Engajamento"
                            />
                            <Line
                              type="monotone"
                              dataKey="productivity"
                              stroke="#10b981"
                              strokeWidth={3}
                              name="Produtividade"
                            />
                            <Line
                              type="monotone"
                              dataKey="satisfaction"
                              stroke="#8b5cf6"
                              strokeWidth={3}
                              name="Satisfação"
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Gráfico por Departamento */}
                  <Card className="bg-gray-900 border-gray-800">
                    <CardHeader>
                      <CardTitle className="text-white">
                        Performance por Departamento
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={departmentData}
                              cx="50%"
                              cy="50%"
                              labelLine={false}
                              label={({ name, value }) => `${name}: ${value}%`}
                              outerRadius={80}
                              fill="#8884d8"
                              dataKey="value"
                            >
                              {departmentData.map((entry, index) => (
                                <Cell
                                  key={`cell-${index}`}
                                  fill={entry.color}
                                />
                              ))}
                            </Pie>
                            <Tooltip
                              contentStyle={{
                                backgroundColor: "#1f2937",
                                border: "1px solid #374151",
                                borderRadius: "8px",
                                color: "#f9fafb",
                              }}
                              formatter={(value: any) => [
                                `${value}%`,
                                "Performance Média",
                              ]}
                            />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Top e Low Performers */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Top Performers */}
                  <Card className="bg-gray-900 border-gray-800">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-green-400" />
                        Top 5 Performers
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {topPerformers.map((partner, index) => (
                          <div
                            key={partner.partner_id}
                            className="flex items-center justify-between p-3 bg-gray-800 rounded-lg"
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                                {index + 1}
                              </div>
                              <div>
                                <p className="text-white font-medium">
                                  {partner.partner_name}
                                </p>
                                <p className="text-gray-400 text-sm">
                                  {partner.department} • {partner.role}
                                </p>
                              </div>
                            </div>
                            <Badge
                              variant="secondary"
                              className="bg-green-600/20 text-green-300"
                            >
                              {partner.current_performance.toFixed(1)}%
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Low Performers */}
                  <Card className="bg-gray-900 border-gray-800">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center gap-2">
                        <TrendingDown className="w-5 h-5 text-red-400" />
                        Necessitam Atenção
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {lowPerformers.map((partner, index) => (
                          <div
                            key={partner.partner_id}
                            className="flex items-center justify-between p-3 bg-gray-800 rounded-lg"
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                                {index + 1}
                              </div>
                              <div>
                                <p className="text-white font-medium">
                                  {partner.partner_name}
                                </p>
                                <p className="text-gray-400 text-sm">
                                  {partner.department} • {partner.role}
                                </p>
                              </div>
                            </div>
                            <Badge
                              variant="secondary"
                              className="bg-red-600/20 text-red-300"
                            >
                              {partner.current_performance.toFixed(1)}%
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Tabela Detalhada */}
                <Card className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-white">
                      Detalhamento por Parceiro
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-gray-700">
                            <th className="text-left text-gray-300 font-medium py-3">
                              Nome
                            </th>
                            <th className="text-left text-gray-300 font-medium py-3">
                              Departamento
                            </th>
                            <th className="text-left text-gray-300 font-medium py-3">
                              Cargo
                            </th>
                            <th className="text-center text-gray-300 font-medium py-3">
                              Performance
                            </th>
                            <th className="text-center text-gray-300 font-medium py-3">
                              Engajamento
                            </th>
                            <th className="text-center text-gray-300 font-medium py-3">
                              Produtividade
                            </th>
                            <th className="text-center text-gray-300 font-medium py-3">
                              Satisfação
                            </th>
                            <th className="text-center text-gray-300 font-medium py-3">
                              Tendência
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredData.map((partner) => (
                            <tr
                              key={partner.partner_id}
                              className="border-b border-gray-800"
                            >
                              <td className="py-3 text-white">
                                {partner.partner_name}
                              </td>
                              <td className="py-3 text-gray-300">
                                {partner.department === "backoffice"
                                  ? "Backoffice"
                                  : "Analistas"}
                              </td>
                              <td className="py-3 text-gray-300">
                                {partner.role}
                              </td>
                              <td className="py-3 text-center">
                                <Badge
                                  variant="secondary"
                                  className={
                                    partner.current_performance >= 80
                                      ? "bg-green-600/20 text-green-300"
                                      : partner.current_performance >= 60
                                      ? "bg-yellow-600/20 text-yellow-300"
                                      : "bg-red-600/20 text-red-300"
                                  }
                                >
                                  {partner.current_performance.toFixed(1)}%
                                </Badge>
                              </td>
                              <td className="py-3 text-center text-gray-300">
                                {partner.engagement.toFixed(1)}%
                              </td>
                              <td className="py-3 text-center text-gray-300">
                                {partner.productivity.toFixed(1)}%
                              </td>
                              <td className="py-3 text-center text-gray-300">
                                {partner.satisfaction.toFixed(1)}%
                              </td>
                              <td className="py-3 text-center">
                                {partner.performance_trend >= 0 ? (
                                  <TrendingUp className="w-4 h-4 text-green-400 mx-auto" />
                                ) : (
                                  <TrendingDown className="w-4 h-4 text-red-400 mx-auto" />
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </PDFExportWrapper>
          </main>
        </div>
        <ToastContainer />
      </div>
    </AuthGuard>
  );
}
