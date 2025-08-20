"use client"

import { Plus, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PartnersHeaderProps {
  onAddPartner: () => void
}

export function PartnersHeader({ onAddPartner }: PartnersHeaderProps) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold">Gestão de Parceiros</h1>
        <p className="text-gray-400 mt-1">Gerencie todos os parceiros e suas métricas de performance</p>
      </div>

      <div className="flex items-center gap-3">
        <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800">
          <Download className="w-4 h-4 mr-2" />
          Exportar
        </Button>

        <Button
          onClick={onAddPartner}
          className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
        >
          <Plus className="w-4 h-4 mr-2" />
          Adicionar Parceiro
        </Button>
      </div>
    </div>
  )
}
