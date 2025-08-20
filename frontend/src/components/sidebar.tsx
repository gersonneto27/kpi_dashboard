"use client";

import {
  Search,
  Settings,
  Users,
  BarChart3,
  Plus,
  Moon,
  LogOut,
  User,
  Menu,
  X,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { useState } from "react";

interface SidebarProps {
  onAddPartner: () => void;
}

export function Sidebar({ onAddPartner }: SidebarProps) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-gray-900 rounded-lg border border-gray-800"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
        fixed lg:static inset-y-0 left-0 z-40
        w-64 max-w-[80vw] lg:max-w-none bg-gray-900 border-r border-gray-800 
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        flex flex-col h-screen lg:h-auto lg:min-h-screen
      `}
      >
        <div className="flex flex-col h-full p-4 overflow-hidden">
          <div className="flex items-center gap-2 mb-4 lg:mb-6 flex-shrink-0">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-5 h-5" />
            </div>
            <span className="font-semibold text-sm lg:text-base truncate">
              KPI Analytics
            </span>
          </div>

          <div className="relative mb-4 lg:mb-6 flex-shrink-0">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Buscar..."
              className="pl-10 bg-gray-800 border-gray-700 text-white placeholder-gray-400 text-sm"
            />
          </div>

          <div className="space-y-4 lg:space-y-6 flex-1 overflow-y-auto min-h-0">
            <div>
              <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2 lg:mb-3">
                MENU PRINCIPAL
              </h3>
              <nav className="space-y-1">
                <Link href="/" onClick={() => setIsOpen(false)}>
                  <Button
                    variant="ghost"
                    className={`w-full justify-start text-sm ${
                      pathname === "/"
                        ? "text-white bg-gray-800"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    <BarChart3 className="w-4 h-4 mr-2 lg:mr-3" />
                    Dashboard
                  </Button>
                </Link>
                <Link href="/parceiros" onClick={() => setIsOpen(false)}>
                  <Button
                    variant="ghost"
                    className={`w-full justify-start text-sm ${
                      pathname === "/parceiros"
                        ? "text-white bg-gray-800"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    <Users className="w-4 h-4 mr-2 lg:mr-3" />
                    Parceiros
                  </Button>
                </Link>
                <Link href="/relatorios" onClick={() => setIsOpen(false)}>
                  <Button
                    variant="ghost"
                    className={`w-full justify-start text-sm ${
                      pathname === "/relatorios"
                        ? "text-white bg-gray-800"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    <FileText className="w-4 h-4 mr-2 lg:mr-3" />
                    Relatórios
                  </Button>
                </Link>
                <Link href="/configuracoes" onClick={() => setIsOpen(false)}>
                  <Button
                    variant="ghost"
                    className={`w-full justify-start text-sm ${
                      pathname === "/configuracoes"
                        ? "text-white bg-gray-800"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    <Settings className="w-4 h-4 mr-2 lg:mr-3" />
                    Configurações
                  </Button>
                </Link>
              </nav>
            </div>

            <div>
              <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2 lg:mb-3">
                AÇÕES RÁPIDAS
              </h3>
              <Button
                variant="ghost"
                className="w-full justify-start text-gray-400 hover:text-white text-sm"
                onClick={() => {
                  onAddPartner();
                  setIsOpen(false);
                }}
              >
                <Plus className="w-4 h-4 mr-2 lg:mr-3" />
                Adicionar Parceiro
              </Button>
            </div>
          </div>

          <div className="mt-auto space-y-3 lg:space-y-4 flex-shrink-0">
            {/* Informações do usuário */}
            <div className="p-3 bg-gray-800 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">
                    {user?.name}
                  </p>
                  <p className="text-xs text-gray-400 truncate">
                    {user?.email}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="text-gray-400 hover:text-white"
              >
                <Moon className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-gray-400 hover:text-red-400"
                onClick={logout}
                title="Sair"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
