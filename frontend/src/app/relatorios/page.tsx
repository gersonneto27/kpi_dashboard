"use client";

import { AuthGuard } from "@/components/auth-guard";
import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, TrendingUp, ExternalLink, BarChart3 } from "lucide-react";
import Link from "next/link";
import { useQuickPDFGenerator } from "@/hooks/use-quick-pdf";
import { Breadcrumbs } from "@/components/breadcrumbs";

export default function RelatoriosPage() {
  const { generateQuickPDF } = useQuickPDFGenerator();

  const handleQuickDownload = async (reportType: string) => {
    let reportData;

    switch (reportType) {
      case "evolucao":
        reportData = {
          title: "Relatório de Evolução",
          metrics: [
            {
              label: "Crescimento Performance",
              value: "+12%",
              trend: "Tendência positiva",
            },
            {
              label: "Evolução Satisfação",
              value: "+8%",
              trend: "Melhoria constante",
            },
            {
              label: "Aumento Engajamento",
              value: "+15%",
              trend: "Crescimento acelerado",
            },
            {
              label: "Expansão Usuários",
              value: "+18%",
              trend: "Base em crescimento",
            },
          ],
        };
        break;
      case "geral":
        reportData = {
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
          ],
        };
        break;
      default:
        return;
    }

    await generateQuickPDF(reportData);
  };

  const breadcrumbItems = [
    { label: "Dashboard", href: "/" },
    { label: "Relatórios" },
  ];

  return (
    <AuthGuard>
      <div className="h-screen bg-gray-950 text-white overflow-hidden">
        <div className="flex flex-col lg:flex-row h-full">
          <Sidebar onAddPartner={() => {}} />

          <main className="flex-1 p-4 sm:p-6 overflow-y-auto min-h-0">
            <Header onAddPartner={() => {}} />

            <div className="mt-4 sm:mt-6 space-y-4 sm:space-y-6">
              <Breadcrumbs items={breadcrumbItems} />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-4xl">
                <Card className="bg-gray-900 border-gray-800 hover:border-gray-700 transition-colors">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-blue-400" />
                      </div>
                      <div>
                        <CardTitle className="text-white text-lg">
                          Relatório de Evolução
                        </CardTitle>
                        <p className="text-gray-400 text-sm">
                          Análise de tendências e crescimento
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300 text-sm mb-4">
                      Acompanhe a evolução dos KPIs ao longo do tempo,
                      identificando tendências de performance, satisfação e
                      engajamento.
                    </p>
                    <div className="flex gap-2">
                      <Link href="/relatorios/evolucao" className="flex-1">
                        <Button className="w-full bg-blue-600 hover:bg-blue-700">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Visualizar
                        </Button>
                      </Link>
                      <Button
                        onClick={() => handleQuickDownload("evolucao")}
                        variant="outline"
                        className="border-gray-700 hover:bg-gray-800"
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-900 border-gray-800 hover:border-gray-700 transition-colors">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                        <BarChart3 className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <CardTitle className="text-white text-lg">
                          Relatório Geral
                        </CardTitle>
                        <p className="text-gray-400 text-sm">
                          Visão completa do desempenho
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300 text-sm mb-4">
                      Relatório abrangente com todas as métricas principais,
                      departamentos e análises consolidadas dos KPIs.
                    </p>
                    <div className="flex gap-2">
                      <Link href="/relatorios/geral" className="flex-1">
                        <Button className="w-full bg-green-600 hover:bg-green-700">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Visualizar
                        </Button>
                      </Link>
                      <Button
                        onClick={() => handleQuickDownload("geral")}
                        variant="outline"
                        className="border-gray-700 hover:bg-gray-800"
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-blue-400" />
                    Sobre os Relatórios
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-300">
                    <div>
                      <h4 className="font-semibold text-white mb-2">
                        📈 Relatório de Evolução
                      </h4>
                      <p>
                        Acompanha as tendências temporais dos KPIs, mostrando
                        crescimento, declínios e padrões sazonais ao longo do
                        tempo.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-2">
                        📊 Relatório Geral
                      </h4>
                      <p>
                        Visão consolidada de todos os indicadores, departamentos
                        e análises comparativas do desempenho atual.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-2">
                        📥 Download Rápido
                      </h4>
                      <p>
                        Clique no ícone de download para baixar um PDF resumido
                        com as principais métricas e gráficos.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-2">
                        📅 Atualizações
                      </h4>
                      <p>
                        Os relatórios são atualizados em tempo real conforme
                        novos dados são inseridos no sistema.
                      </p>
                    </div>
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
