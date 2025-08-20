"use client";

import { useState, useEffect } from "react";
import { AuthGuard } from "@/components/auth-guard";
import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import { PerformanceChart } from "@/components/performance-chart";
import { TopPartners } from "@/components/top-partners";
import { GrowthSummary } from "@/components/growth-summary";
import { AddPartnerDialog } from "@/components/add-partner-dialog";
import { partnersApi } from "@/lib/api";

export default function Dashboard() {
  const [isAddPartnerOpen, setIsAddPartnerOpen] = useState(false);
  const [backendStatus, setBackendStatus] = useState<string>("testing");

  useEffect(() => {
    // Teste simples de conexão com o backend
    const testBackend = async () => {
      try {
        // Teste do endpoint público primeiro
        try {
          const publicResult = await partnersApi.testPublic();
          console.log("Public endpoint result:", publicResult);
        } catch (publicError) {
          console.error("Public endpoint failed:", publicError);
        }

        // Teste do modelo Partner básico
        try {
          const partnerBasicResult = await partnersApi.testPartnerBasic();
          console.log("Partner basic test result:", partnerBasicResult);
        } catch (partnerError) {
          console.error("Partner basic test failed:", partnerError);
        }

        // Teste do endpoint autenticado
        const result = await partnersApi.testDashboard();
        console.log("Authenticated endpoint result:", result);
        setBackendStatus("connected");
      } catch (error) {
        console.error("Backend test failed:", error);
        setBackendStatus("error");
      }
    };

    testBackend();
  }, []);

  return (
    <AuthGuard>
      <div className="h-screen bg-gray-950 text-white overflow-hidden">
        <div className="flex flex-col lg:flex-row h-full">
          <Sidebar onAddPartner={() => setIsAddPartnerOpen(true)} />

          <main className="flex-1 p-4 sm:p-6 overflow-y-auto min-h-0">
            <Header onAddPartner={() => setIsAddPartnerOpen(true)} />

            {/* Status do Backend */}
            {backendStatus === "testing" && (
              <div className="mb-4 p-3 bg-yellow-900/20 border border-yellow-800 rounded-lg">
                <p className="text-yellow-300 text-sm">
                  Testando conexão com o backend...
                </p>
              </div>
            )}

            {backendStatus === "error" && (
              <div className="mb-4 p-3 bg-red-900/20 border border-red-800 rounded-lg">
                <p className="text-red-300 text-sm">
                  Erro na conexão com o backend. Verifique se o servidor está
                  rodando.
                </p>
              </div>
            )}

            <div className="mt-4 sm:mt-6 space-y-4 sm:space-y-6">
              <GrowthSummary />

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6">
                <div className="xl:col-span-2">
                  <PerformanceChart />
                </div>
                <div className="xl:col-span-1">
                  <TopPartners />
                </div>
              </div>
            </div>
          </main>
        </div>

        <AddPartnerDialog
          open={isAddPartnerOpen}
          onOpenChange={setIsAddPartnerOpen}
        />
      </div>
    </AuthGuard>
  );
}
