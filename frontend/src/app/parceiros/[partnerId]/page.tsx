"use client";

import { Sidebar } from "@/components/sidebar";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, TrendingUp, TrendingDown } from "lucide-react";
import { partnersApi } from "@/lib/api";
import { toast } from "sonner";

interface Partner {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  status: string;
  performance: string; // DecimalField retorna como string
  engagement: string; // DecimalField retorna como string
  productivity: string; // DecimalField retorna como string
  satisfaction: string; // DecimalField retorna como string
  notes?: string;
  join_date: string;
  last_activity: string;
  created_by: number;
  created_at: string;
  updated_at: string;
}

interface PartnerMetric {
  id?: number;
  partner: number;
  year: number;
  month: number;
  performance: string; // DecimalField retorna como string
  engagement: string; // DecimalField retorna como string
  productivity: string; // DecimalField retorna como string
  satisfaction: string; // DecimalField retorna como string
  recorded_at?: string;
}

export default function ViewPartnerPage() {
  const params = useParams();
  const partnerId =
    typeof params.partnerId === "string"
      ? parseInt(params.partnerId, 10)
      : undefined;

  const [partner, setPartner] = useState<Partner | null>(null);
  const [indicators, setIndicators] = useState<PartnerMetric[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Teste de autenticação no carregamento
  useEffect(() => {
    const token = sessionStorage.getItem("access_token");
    console.log("=== VERIFICAÇÃO DE AUTENTICAÇÃO ===");
    console.log("Token presente:", token ? "Sim" : "Não");
    if (token) {
      console.log(
        "Token (primeiros 20 chars):",
        token.substring(0, 20) + "..."
      );
      // Decodificar o token para verificar se não expirou
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        console.log("Token payload:", payload);
        const exp = payload.exp * 1000; // Converter para milissegundos
        const now = Date.now();
        console.log("Token expira em:", new Date(exp).toLocaleString());
        console.log("Agora:", new Date(now).toLocaleString());
        console.log("Token válido:", exp > now ? "Sim" : "Não");
      } catch (e) {
        console.error("Erro ao decodificar token:", e);
      }
    }
    console.log("==================================");
  }, []);

  const [newIndicatorValue, setNewIndicatorValue] = useState("");
  const [newIndicatorMonth, setNewIndicatorMonth] = useState(
    new Date().getMonth() + 1
  );
  const [newIndicatorYear, setNewIndicatorYear] = useState(
    new Date().getFullYear()
  );
  const [newIndicatorEngagement, setNewIndicatorEngagement] = useState("");
  const [newIndicatorProductivity, setNewIndicatorProductivity] = useState("");
  const [newIndicatorSatisfaction, setNewIndicatorSatisfaction] = useState("");

  const months = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
  ];

  const monthMap: { [key: string]: number } = {
    Janeiro: 1,
    Fevereiro: 2,
    Março: 3,
    Abril: 4,
    Maio: 5,
    Junho: 6,
    Julho: 7,
    Agosto: 8,
    Setembro: 9,
    Outubro: 10,
    Novembro: 11,
    Dezembro: 12,
  };

  const fetchPartnerData = async () => {
    if (!partnerId) return;

    setIsLoading(true);
    console.log("Iniciando busca de dados do parceiro:", partnerId);
    try {
      console.log("Buscando dados do parceiro...");
      // Teste primeiro se conseguimos acessar a API básica
      try {
        const testResponse = await partnersApi.getAll();
        console.log(
          "Teste de conectividade com API bem-sucedido:",
          testResponse.length,
          "parceiros encontrados"
        );
      } catch (testErr) {
        console.error("Erro no teste de conectividade:", testErr);
        throw new Error(
          `Problema de conectividade com a API: ${
            testErr instanceof Error ? testErr.message : "Erro desconhecido"
          }`
        );
      }

      // Teste do endpoint de debug
      try {
        console.log("Testando endpoint de debug...");
        const debugResponse = await partnersApi.getById(partnerId.toString());
        console.log("Resposta do debug:", debugResponse);
      } catch (debugErr) {
        console.error("Erro no endpoint de debug:", debugErr);
        // Não falha aqui, apenas log
      }

      const partnerData = await partnersApi.getById(partnerId.toString());
      console.log("Dados do parceiro recebidos:", partnerData);
      setPartner(partnerData);

      console.log("Buscando métricas do parceiro...");
      const metricsData = await partnersApi.getMetrics(partnerId);
      console.log("Métricas do parceiro recebidas:", metricsData);
      setIndicators(metricsData);
    } catch (err: any) {
      console.error("Failed to fetch partner data or metrics:", err);
      console.error("Detalhes do erro:", {
        message: err.message,
        stack: err.stack,
        partnerId: partnerId,
      });
      const errorMsg =
        err?.message ||
        "Erro desconhecido ao carregar dados do parceiro ou métricas.";
      setError(errorMsg);
      toast.error(
        `Erro ao carregar dados do parceiro ou métricas: ${errorMsg}`
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPartnerData();
  }, [partnerId]);

  const handleAddIndicator = async () => {
    // Validações básicas
    if (!partnerId) {
      toast.error("ID do parceiro não encontrado.");
      return;
    }

    if (
      !newIndicatorValue ||
      !newIndicatorEngagement ||
      !newIndicatorProductivity ||
      !newIndicatorSatisfaction
    ) {
      toast.error("Por favor, preencha todos os campos de métricas.");
      return;
    }

    if (
      !newIndicatorMonth ||
      !newIndicatorYear ||
      newIndicatorMonth < 1 ||
      newIndicatorMonth > 12
    ) {
      toast.error("Por favor, preencha ano e mês válidos.");
      return;
    }

    // Verificar se já existe métrica para este mês/ano
    const existingMetric = indicators.find(
      (metric) =>
        metric.year === newIndicatorYear && metric.month === newIndicatorMonth
    );

    if (existingMetric) {
      toast.error(
        `Já existe uma métrica para ${newIndicatorMonth}/${newIndicatorYear}. Use um mês diferente.`
      );
      return;
    }

    try {
      const newMetric = {
        partner: partnerId, // Adicionar o ID do parceiro
        year: newIndicatorYear,
        month: newIndicatorMonth,
        performance: parseFloat(newIndicatorValue),
        engagement: parseFloat(newIndicatorEngagement),
        productivity: parseFloat(newIndicatorProductivity),
        satisfaction: parseFloat(newIndicatorSatisfaction),
      };

      console.log("Salvando métrica:", newMetric);

      // Salvar no backend
      const response = await partnersApi.addMetric(partnerId, newMetric);
      console.log("Métrica salva:", response);

      // Atualizar lista local
      setIndicators((prev) => [...prev, response]);

      // Limpar formulário
      setNewIndicatorValue("");
      setNewIndicatorEngagement("");
      setNewIndicatorProductivity("");
      setNewIndicatorSatisfaction("");
      setNewIndicatorMonth(new Date().getMonth() + 1);
      setNewIndicatorYear(new Date().getFullYear());

      toast.success("Indicador adicionado com sucesso!");
    } catch (err: any) {
      console.error("Erro ao adicionar indicador:", err);

      let errorMessage = "Erro ao adicionar indicador.";

      if (err instanceof Error) {
        errorMessage = err.message;
      } else if (err && err.response) {
        // Verificar se é erro de métrica duplicada
        if (
          err.response.non_field_errors &&
          err.response.non_field_errors.includes(
            "The fields partner, year, month must make a unique set."
          )
        ) {
          errorMessage =
            "Já existe uma métrica para este mês e ano. Use um período diferente.";
        } else {
          errorMessage = `Erro ${err.response.status}: ${err.response.statusText}`;
        }
      }

      toast.error(errorMessage);
    }
  };

  const getPerformanceColor = (value: number | string) => {
    const num = typeof value === "string" ? parseFloat(value) : value;
    if (num >= 90) return "text-green-400";
    if (num >= 80) return "text-yellow-400";
    return "text-red-400";
  };

  const getPerformanceIcon = (value: number | string) => {
    const num = typeof value === "string" ? parseFloat(value) : value;
    return num >= 85 ? (
      <TrendingUp className="w-4 h-4 text-green-400" />
    ) : (
      <TrendingDown className="w-4 h-4 text-red-400" />
    );
  };

  const formatNumber = (value: number | string) => {
    const num = typeof value === "string" ? parseFloat(value) : value;
    return num.toFixed(2);
  };

  // Agrupar métricas por ano
  const groupedMetrics = indicators.reduce((acc, metric) => {
    if (!acc[metric.year]) {
      acc[metric.year] = [];
    }
    acc[metric.year].push(metric);
    return acc;
  }, {} as Record<number, PartnerMetric[]>);

  // Ordenar anos e métricas dentro de cada ano
  const sortedYears = Object.keys(groupedMetrics).sort(
    (a, b) => parseInt(b) - parseInt(a)
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        <p>Carregando dados do parceiro...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        <div>
          <p className="text-red-500 font-bold mb-2">{error}</p>
          <p className="text-gray-400 text-xs">
            Veja o console do navegador para detalhes técnicos.
          </p>
          <div className="mt-4 p-4 bg-gray-800 rounded border border-gray-700">
            <h3 className="text-sm font-semibold mb-2">
              Informações de Debug:
            </h3>
            <p className="text-xs text-gray-300">Partner ID: {partnerId}</p>
            <p className="text-xs text-gray-300">
              API URL:{" "}
              {process.env.NEXT_PUBLIC_DJANGO_API_URL ||
                "http://localhost:8000"}
            </p>
            <p className="text-xs text-gray-300">
              Token presente:{" "}
              {sessionStorage.getItem("access_token") ? "Sim" : "Não"}
            </p>
            <button
              onClick={() => {
                console.log("=== DEBUG INFO ===");
                console.log("Partner ID:", partnerId);
                console.log(
                  "API URL:",
                  process.env.NEXT_PUBLIC_DJANGO_API_URL ||
                    "http://localhost:8000"
                );
                console.log(
                  "Token:",
                  sessionStorage.getItem("access_token")
                    ? "Presente"
                    : "Ausente"
                );
                console.log("==================");
              }}
              className="mt-2 px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700"
            >
              Log Debug Info
            </button>
            <button
              onClick={async () => {
                console.log("=== TESTE DE CONECTIVIDADE ===");
                try {
                  const response = await fetch(
                    `${
                      process.env.NEXT_PUBLIC_DJANGO_API_URL ||
                      "http://localhost:8000"
                    }/api/partners/`,
                    {
                      method: "GET",
                      headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${sessionStorage.getItem(
                          "access_token"
                        )}`,
                      },
                    }
                  );
                  console.log("Status:", response.status);
                  console.log(
                    "Headers:",
                    Object.fromEntries(response.headers.entries())
                  );
                  const data = await response.text();
                  console.log("Response:", data);
                } catch (err) {
                  console.error("Erro no teste:", err);
                }
                console.log("================================");
              }}
              className="mt-2 ml-2 px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700"
            >
              Testar API
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!partner) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        <p>Parceiro não encontrado.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="flex">
        <Sidebar onAddPartner={() => {}} />

        <main className="flex-1 p-6">
          {/* Page Title and Subtitle */}
          <div>
            <h1 className="text-3xl font-bold">Detalhes do Parceiro</h1>
            <p className="text-gray-400 mt-1">
              Gerencie os indicadores de {partner.name}
            </p>
          </div>

          <div className="mt-6 space-y-6">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle>Informações do Parceiro</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p>
                  <strong>Nome:</strong> {partner.name}
                </p>
                <p>
                  <strong>Email:</strong> {partner.email}
                </p>
                <p>
                  <strong>Telefone:</strong> {partner.phone}
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle>Indicadores por Mês</CardTitle>
              </CardHeader>
              <CardContent>
                {indicators.length === 0 ? (
                  <p className="text-gray-400">
                    Nenhum indicador encontrado para este parceiro.
                  </p>
                ) : (
                  <div className="space-y-6">
                    {sortedYears.map((year) => (
                      <div key={year} className="space-y-3">
                        <h3 className="text-lg font-semibold text-white border-b border-gray-700 pb-2">
                          Ano {year}
                        </h3>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left">
                            <thead>
                              <tr className="border-b border-gray-800">
                                <th className="p-3 text-gray-400 font-medium">
                                  Mês
                                </th>
                                <th className="p-3 text-gray-400 font-medium">
                                  Performance
                                </th>
                                <th className="p-3 text-gray-400 font-medium">
                                  Engajamento
                                </th>
                                <th className="p-3 text-gray-400 font-medium">
                                  Produtividade
                                </th>
                                <th className="p-3 text-gray-400 font-medium">
                                  Satisfação
                                </th>
                                <th className="p-3 text-gray-400 font-medium">
                                  Data Registro
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {groupedMetrics[parseInt(year)]
                                .sort((a, b) => b.month - a.month) // Ordenar por mês (mais recente primeiro)
                                .map((indicator) => (
                                  <tr
                                    key={indicator.id}
                                    className="border-b border-gray-800 last:border-b-0 hover:bg-gray-800/50"
                                  >
                                    <td className="p-3">
                                      <span className="font-medium text-white">
                                        {months[indicator.month - 1]}
                                      </span>
                                    </td>
                                    <td className="p-3">
                                      <div className="flex items-center gap-2">
                                        {getPerformanceIcon(
                                          indicator.performance
                                        )}
                                        <span
                                          className={`font-medium ${getPerformanceColor(
                                            indicator.performance
                                          )}`}
                                        >
                                          {formatNumber(indicator.performance)}%
                                        </span>
                                      </div>
                                    </td>
                                    <td className="p-3">
                                      <div className="flex items-center gap-2">
                                        {getPerformanceIcon(
                                          indicator.engagement
                                        )}
                                        <span
                                          className={`font-medium ${getPerformanceColor(
                                            indicator.engagement
                                          )}`}
                                        >
                                          {formatNumber(indicator.engagement)}%
                                        </span>
                                      </div>
                                    </td>
                                    <td className="p-3">
                                      <div className="flex items-center gap-2">
                                        {getPerformanceIcon(
                                          indicator.productivity
                                        )}
                                        <span
                                          className={`font-medium ${getPerformanceColor(
                                            indicator.productivity
                                          )}`}
                                        >
                                          {formatNumber(indicator.productivity)}
                                          %
                                        </span>
                                      </div>
                                    </td>
                                    <td className="p-3">
                                      <div className="flex items-center gap-2">
                                        {getPerformanceIcon(
                                          indicator.satisfaction
                                        )}
                                        <span
                                          className={`font-medium ${getPerformanceColor(
                                            indicator.satisfaction
                                          )}`}
                                        >
                                          {formatNumber(indicator.satisfaction)}
                                          %
                                        </span>
                                      </div>
                                    </td>
                                    <td className="p-3 text-gray-400 text-sm">
                                      {indicator.recorded_at
                                        ? new Date(
                                            indicator.recorded_at
                                          ).toLocaleDateString("pt-BR")
                                        : "N/A"}
                                    </td>
                                  </tr>
                                ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle>Adicionar Novo Indicador</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="indicator-year">Ano</Label>
                    <Input
                      id="indicator-year"
                      type="number"
                      value={newIndicatorYear}
                      onChange={(e) =>
                        setNewIndicatorYear(
                          parseInt(e.target.value) || new Date().getFullYear()
                        )
                      }
                      placeholder="Ex: 2024"
                      className="bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="indicator-month">Mês</Label>
                    <Input
                      id="indicator-month"
                      type="number"
                      min="1"
                      max="12"
                      value={newIndicatorMonth}
                      onChange={(e) =>
                        setNewIndicatorMonth(parseInt(e.target.value) || 1)
                      }
                      placeholder="1-12"
                      className="bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="indicator-performance">
                      Performance (%)
                    </Label>
                    <Input
                      id="indicator-performance"
                      type="number"
                      min="0"
                      max="100"
                      step="0.01"
                      value={newIndicatorValue}
                      onChange={(e) => setNewIndicatorValue(e.target.value)}
                      placeholder="0-100"
                      className="bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="indicator-engagement">
                      Engajamento (%)
                    </Label>
                    <Input
                      id="indicator-engagement"
                      type="number"
                      min="0"
                      max="100"
                      step="0.01"
                      value={newIndicatorEngagement}
                      onChange={(e) =>
                        setNewIndicatorEngagement(e.target.value)
                      }
                      placeholder="0-100"
                      className="bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="indicator-productivity">
                      Produtividade (%)
                    </Label>
                    <Input
                      id="indicator-productivity"
                      type="number"
                      min="0"
                      max="100"
                      step="0.01"
                      value={newIndicatorProductivity}
                      onChange={(e) =>
                        setNewIndicatorProductivity(e.target.value)
                      }
                      placeholder="0-100"
                      className="bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="indicator-satisfaction">
                      Satisfação (%)
                    </Label>
                    <Input
                      id="indicator-satisfaction"
                      type="number"
                      min="0"
                      max="100"
                      step="0.01"
                      value={newIndicatorSatisfaction}
                      onChange={(e) =>
                        setNewIndicatorSatisfaction(e.target.value)
                      }
                      placeholder="0-100"
                      className="bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                </div>
                <Button
                  onClick={handleAddIndicator}
                  className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
                >
                  <PlusCircle className="w-4 h-4 mr-2" />
                  Adicionar Indicador
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
