"use client";

import { Save, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ConfigHeader() {
  return (
    <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 min-h-0">
      <div className="flex-1 min-w-0">
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white truncate">
          Configurações
        </h1>
        <p className="text-sm text-gray-400 mt-1 truncate">
          Gerencie as configurações do sistema e preferências
        </p>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto min-w-0">
        <Button
          variant="outline"
          className="border-gray-700 text-gray-300 hover:bg-gray-800 text-sm flex-shrink-0"
        >
          <RotateCcw className="w-4 h-4 mr-1 sm:mr-2" />
          <span className="hidden sm:inline">Restaurar Padrões</span>
          <span className="sm:hidden">Restaurar</span>
        </Button>

        <Button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-sm flex-shrink-0">
          <Save className="w-4 h-4 mr-1 sm:mr-2" />
          <span className="hidden sm:inline">Salvar Alterações</span>
          <span className="sm:hidden">Salvar</span>
        </Button>
      </div>
    </header>
  );
}
