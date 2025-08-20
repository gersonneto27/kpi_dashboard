"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  onAddPartner: () => void;
}

export function Header({ onAddPartner }: HeaderProps) {
  return (
    <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 min-h-0">
      <div className="flex-1 min-w-0">
        <h1 className="text-xl sm:text-2xl font-bold text-white truncate">
          Dashboard
        </h1>
        <p className="text-sm text-gray-400 mt-1 truncate">
          Visão geral do desempenho dos parceiros
        </p>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto min-w-0">
        <Button
          onClick={onAddPartner}
          className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-3 sm:px-4 py-2 text-sm flex-shrink-0"
        >
          <Plus className="w-4 h-4 mr-1 sm:mr-2" />
          <span className="hidden sm:inline">Adicionar Parceiro</span>
          <span className="sm:hidden">Adicionar</span>
        </Button>
      </div>
    </header>
  );
}
