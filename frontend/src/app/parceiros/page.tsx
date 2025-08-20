"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { PartnersHeader } from "@/components/partners-header"
import { PartnersTable } from "@/components/partners-table"
import { PartnersFilters } from "@/components/partners-filters"
import { AddPartnerDialog } from "@/components/add-partner-dialog"
import { EditPartnerDialog } from "@/components/edit-partner-dialog"

export default function PartnersPage() {
  const [isAddPartnerOpen, setIsAddPartnerOpen] = useState(false)
  const [editingPartner, setEditingPartner] = useState<any>(null)
  const [filters, setFilters] = useState({
    search: "",
    status: "all",
    department: "all",
    role: "all",
  })

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="flex">
        <Sidebar onAddPartner={() => setIsAddPartnerOpen(true)} />

        <main className="flex-1 p-6">
          <PartnersHeader onAddPartner={() => setIsAddPartnerOpen(true)} />

          <div className="mt-6 space-y-6">
            <PartnersFilters filters={filters} onFiltersChange={setFilters} />
            <PartnersTable filters={filters} onEditPartner={setEditingPartner} />
          </div>
        </main>
      </div>

      <AddPartnerDialog open={isAddPartnerOpen} onOpenChange={setIsAddPartnerOpen} />
      <EditPartnerDialog partner={editingPartner} onOpenChange={(open) => !open && setEditingPartner(null)} />
    </div>
  )
}
