"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Edit, Trash2, Eye, TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AddMetricDialog } from "@/components/add-metric-dialog";
import { Dialog } from "@/components/ui/dialog";
import { partnersApi } from "@/lib/api";

interface Partner {
  id: number; 
  name: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  status: "ativo" | "inativo" | "pendente";
  performance: string; 
  engagement: string;
  productivity: string;
  satisfaction: string;
  notes?: string;
  join_date: string;
  last_activity: string;
  created_by: number;
  created_at: string;
  updated_at: string;
}

interface PartnersTableProps {
  filters: {
    search: string;
    status: string;
    department: string;
    role: string;
  };
  onEditPartner: (partner: Partner) => void;
  refreshKey?: number;
}

export function PartnersTable({
  filters,
  onEditPartner,
  refreshKey,
}: PartnersTableProps) {
  const router = useRouter();
  const [partners, setPartners] = useState<Partner[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [averageMetrics, setAverageMetrics] = useState<{
    average_performance: number;
    average_engagement: number;
    average_productivity: number;
    average_satisfaction: number;
  } | null>(null);
  const [metricDialogOpen, setMetricDialogOpen] = useState(false);
  const [selectedPartnerId, setSelectedPartnerId] = useState<number | null>(
    null
  );
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [partnerToDelete, setPartnerToDelete] = useState<Partner | null>(null);

  const fetchAverageMetrics = useCallback(async () => {
    try {
      const API_URL =
        process.env.NEXT_PUBLIC_DJANGO_API_URL || "http://localhost:8000";
      const accessToken = sessionStorage.getItem("access_token");

      if (!accessToken) return;

      const response = await fetch(`${API_URL}/api/partners/average_metrics/`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        if (data.length > 0) {
          const totals = data.reduce(
            (acc: any, partner: any) => {
              acc.performance += parseFloat(partner.average_performance || 0);
              acc.engagement += parseFloat(partner.average_engagement || 0);
              acc.productivity += parseFloat(partner.average_productivity || 0);
              acc.satisfaction += parseFloat(partner.average_satisfaction || 0);
              return acc;
            },
            { performance: 0, engagement: 0, productivity: 0, satisfaction: 0 }
          );

          setAverageMetrics({
            average_performance: totals.performance / data.length,
            average_engagement: totals.engagement / data.length,
            average_productivity: totals.productivity / data.length,
            average_satisfaction: totals.satisfaction / data.length,
          });
        }
      }
    } catch (err) {
      console.error("Erro ao buscar médias:", err);
    }
  }, []);

  const fetchPartners = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    const accessToken = sessionStorage.getItem("access_token");

    if (!accessToken) {
      toast.error("Você não está logado. Por favor, faça login novamente.");
      router.push("/login");
      setIsLoading(false);
      return;
    }

    console.log("Iniciando busca de parceiros...");
    console.log("Token de acesso:", accessToken ? "Presente" : "Ausente");

    try {
      const API_URL =
        process.env.NEXT_PUBLIC_DJANGO_API_URL || "http://localhost:8000";
      const fullUrl = `${API_URL}/api/partners/`;
      console.log("URL da API:", fullUrl);

      const response = await fetch(fullUrl, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
      });

      console.log("Status da resposta:", response.status);
      console.log(
        "Headers da resposta:",
        Object.fromEntries(response.headers.entries())
      );

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Erro ao buscar parceiros:", errorData);

        if (response.status === 401 || response.status === 403) {
          toast.error(
            "Sessão expirada ou acesso negado. Faça login novamente."
          );

          sessionStorage.removeItem("access_token");
          sessionStorage.removeItem("refreshToken");
          sessionStorage.removeItem("isSuperuser");
          router.push("/login");
        } else {
          setError(errorData.detail || "Falha ao carregar parceiros.");
          toast.error(
            `Erro ao carregar parceiros: ${
              errorData.detail || "Ocorreu um erro desconhecido."
            }`
          );
        }
        return;
      }

      const data: Partner[] = await response.json();
      console.log("Dados dos parceiros recebidos:", data);
      setPartners(data);

      await fetchAverageMetrics();
    } catch (err) {
      console.error("Erro de rede ou ao buscar dados:", err);
      console.error("Detalhes do erro de rede:", {
        message: err instanceof Error ? err.message : "Erro desconhecido",
        stack: err instanceof Error ? err.stack : undefined,
      });
      setError(
        "Não foi possível conectar ao servidor para carregar parceiros."
      );
      toast.error(
        "Não foi possível conectar ao servidor. Verifique sua conexão."
      );
    } finally {
      setIsLoading(false);
    }
  }, [router, refreshKey, fetchAverageMetrics]);

  useEffect(() => {
    fetchPartners();
  }, [fetchPartners]);

  const filteredPartners = partners.filter((partner) => {
    const matchesSearch =
      partner.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      partner.email.toLowerCase().includes(filters.search.toLowerCase()) ||
      partner.phone.includes(filters.search);
    const matchesStatus =
      filters.status === "all" || partner.status === filters.status;
    const matchesDepartment =
      filters.department === "all" || partner.department === filters.department;
    const matchesRole = filters.role === "all" || partner.role === filters.role;

    return matchesSearch && matchesStatus && matchesDepartment && matchesRole;
  });

  const getStatusBadge = (status: Partner["status"]) => {
    const statusConfig = {
      ativo: {
        label: "Ativo",
        className: "bg-green-500/20 text-green-400 border-green-500/30",
      },
      inativo: {
        label: "Inativo",
        className: "bg-red-500/20 text-red-400 border-red-500/30",
      },
      pendente: {
        label: "Pendente",
        className: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
      },
    };
    const config = statusConfig[status];
    return (
      <Badge className={`border ${config.className}`}>{config.label}</Badge>
    );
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
      <TrendingUp className="w-3 h-3 text-green-400" />
    ) : (
      <TrendingDown className="w-3 h-3 text-red-400" />
    );
  };

  const handleDeletePartner = async () => {
    if (!partnerToDelete) return;
    try {
      await partnersApi.delete(partnerToDelete.id.toString());
      toast.success("Parceiro removido com sucesso!");
      setPartners((prev) => prev.filter((p) => p.id !== partnerToDelete.id));
      setDeleteDialogOpen(false);
      setPartnerToDelete(null);
    } catch (err) {
      toast.error("Erro ao excluir parceiro.");
      setDeleteDialogOpen(false);
      setPartnerToDelete(null);
    }
  };

  if (isLoading) {
    return (
      <Card className="bg-gray-900 border-gray-800">
        <CardContent className="p-4 text-center text-gray-400">
          Carregando parceiros...
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="bg-gray-900 border-gray-800">
        <CardContent className="p-4 text-center text-red-500">
          Erro ao carregar parceiros: {error}
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      {/* Seção de Médias de Indicadores */}
      {averageMetrics && (
        <Card className="bg-gray-900 border-gray-800 mb-6">
          <CardHeader>
            <CardTitle className="text-white">Médias de Indicadores</CardTitle>
            <p className="text-gray-400 text-sm">
              Médias gerais de todos os parceiros
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                <div className="text-2xl font-bold text-white">
                  {averageMetrics.average_performance.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-400">Performance</div>
              </div>
              <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                <div className="text-2xl font-bold text-white">
                  {averageMetrics.average_engagement.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-400">Engajamento</div>
              </div>
              <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                <div className="text-2xl font-bold text-white">
                  {averageMetrics.average_productivity.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-400">Produtividade</div>
              </div>
              <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                <div className="text-2xl font-bold text-white">
                  {averageMetrics.average_satisfaction.toFixed(1)}%
                </div>
                <div className="text-sm text-gray-400">Satisfação</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
      <Card className="bg-gray-900 border-gray-800">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left p-4 text-gray-400 font-medium">
                    Parceiro
                  </th>
                  <th className="text-left p-4 text-gray-400 font-medium">
                    Cargo/Setor
                  </th>
                  <th className="text-left p-4 text-gray-400 font-medium">
                    Status
                  </th>
                  <th className="text-left p-4 text-gray-400 font-medium">
                    Performance
                  </th>
                  <th className="text-left p-4 text-gray-400 font-medium">
                    Engajamento
                  </th>
                  <th className="text-left p-4 text-gray-400 font-medium">
                    Produtividade
                  </th>
                  <th className="text-left p-4 text-gray-400 font-medium">
                    Satisfação
                  </th>
                  <th className="text-left p-4 text-gray-400 font-medium">
                    Última Atividade
                  </th>
                  <th className="text-left p-4 text-gray-400 font-medium">
                    Data de Entrada
                  </th>
                  <th className="text-left p-4 text-gray-400 font-medium">
                    Telefone
                  </th>
                  <th className="text-left p-4 text-gray-400 font-medium">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredPartners.length > 0 ? (
                  filteredPartners.map((partner) => (
                    <tr
                      key={partner.id}
                      className="border-b border-gray-800 hover:bg-gray-800/50"
                    >
                      <td className="p-4">
                        <div>
                          <div className="font-medium text-white">
                            {partner.name}
                          </div>
                          <div className="text-sm text-gray-400">
                            {partner.email}
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div>
                          <div className="text-white capitalize">
                            {partner.role}
                          </div>
                          <div className="text-sm text-gray-400 capitalize">
                            {partner.department}
                          </div>
                        </div>
                      </td>
                      <td className="p-4">{getStatusBadge(partner.status)}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          {getPerformanceIcon(partner.performance)}
                          <span
                            className={`font-medium ${getPerformanceColor(
                              partner.performance
                            )}`}
                          >
                            {parseFloat(partner.performance).toFixed(2)}%
                          </span>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          {getPerformanceIcon(partner.engagement)}
                          <span
                            className={`font-medium ${getPerformanceColor(
                              partner.engagement
                            )}`}
                          >
                            {parseFloat(partner.engagement).toFixed(2)}%
                          </span>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          {getPerformanceIcon(partner.productivity)}
                          <span
                            className={`font-medium ${getPerformanceColor(
                              partner.productivity
                            )}`}
                          >
                            {parseFloat(partner.productivity).toFixed(2)}%
                          </span>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          {getPerformanceIcon(partner.satisfaction)}
                          <span
                            className={`font-medium ${getPerformanceColor(
                              partner.satisfaction
                            )}`}
                          >
                            {parseFloat(partner.satisfaction).toFixed(2)}%
                          </span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="text-gray-400 text-sm">
                          {new Date(partner.last_activity).toLocaleString()}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className="text-gray-400 text-sm">
                          {new Date(partner.join_date).toLocaleDateString()}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className="text-gray-400 text-sm">
                          {partner.phone}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onEditPartner(partner)}
                            className="text-gray-400 hover:text-white"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              router.push(`/parceiros/${partner.id}`)
                            }
                            className="text-gray-400 hover:text-white"
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-gray-400 hover:text-red-400"
                            onClick={() => {
                              setPartnerToDelete(partner);
                              setDeleteDialogOpen(true);
                            }}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr className="border-b border-gray-800">
                    <td colSpan={10} className="p-4 text-center text-gray-400">
                      Nenhum parceiro encontrado.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
      {/* Modal de confirmação de exclusão */}
      {deleteDialogOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/60">
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 w-full max-w-sm mx-4">
            <h2 className="text-lg font-bold text-white mb-2">
              Excluir Parceiro
            </h2>
            <p className="text-gray-300 mb-4">
              Tem certeza que deseja excluir o parceiro{" "}
              <span className="font-semibold text-red-400">
                {partnerToDelete?.name}
              </span>
              ? Esta ação não pode ser desfeita.
            </p>
            <div className="flex justify-end gap-2">
              <Button
                variant="ghost"
                onClick={() => {
                  setDeleteDialogOpen(false);
                  setPartnerToDelete(null);
                }}
              >
                Cancelar
              </Button>
              <Button variant="destructive" onClick={handleDeletePartner}>
                Excluir
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
