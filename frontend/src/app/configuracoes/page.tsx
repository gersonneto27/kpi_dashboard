"use client";

import { useState } from "react";
import { Sidebar } from "@/components/sidebar";
import { ConfigHeader } from "@/components/config-header";
import { GeneralSettings } from "@/components/general-settings";
import { SecuritySettings } from "@/components/security-settings";
import { Card, CardContent } from "@/components/ui/card";

export default function ConfigPage() {
  const [activeTab, setActiveTab] = useState("geral");
  const [isAddPartnerOpen, setIsAddPartnerOpen] = useState(false);

  const tabs = [
    { id: "geral", label: "Geral", icon: "⚙️" },
    { id: "seguranca", label: "Segurança", icon: "🔒" },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "geral":
        return <GeneralSettings />;
      case "seguranca":
        return <SecuritySettings />;
      default:
        return <GeneralSettings />;
    }
  };

  return (
    <div className="h-screen bg-gray-950 text-white overflow-hidden">
      <div className="flex flex-col lg:flex-row h-full">
        <Sidebar onAddPartner={() => setIsAddPartnerOpen(true)} />

        <main className="flex-1 p-4 sm:p-6 overflow-y-auto min-h-0">
          <ConfigHeader />

          <div className="mt-4 sm:mt-6 grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6">
            {/* Sidebar de Configurações */}
            <Card className="bg-gray-900 border-gray-800 h-fit lg:sticky lg:top-0">
              <CardContent className="p-3 sm:p-4">
                <nav className="space-y-2">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-2 sm:gap-3 px-3 py-2 rounded-lg text-left transition-colors text-sm ${
                        activeTab === tab.id
                          ? "bg-gradient-to-r from-purple-500/20 to-blue-500/20 text-white border border-purple-500/30"
                          : "text-gray-400 hover:text-white hover:bg-gray-800"
                      }`}
                    >
                      <span className="text-base sm:text-lg">{tab.icon}</span>
                      <span className="font-medium truncate">{tab.label}</span>
                    </button>
                  ))}
                </nav>
              </CardContent>
            </Card>

            {/* Conteúdo Principal */}
            <div className="lg:col-span-3 min-h-0">
              <div className="space-y-4 sm:space-y-6">{renderContent()}</div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
