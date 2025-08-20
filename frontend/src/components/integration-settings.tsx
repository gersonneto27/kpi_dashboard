"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Plus, Settings } from "lucide-react"

export function IntegrationSettings() {
  const integrations = [
    {
      name: "Slack",
      description: "Receba notificações e relatórios no Slack",
      status: "connected",
      icon: "💬",
    },
    {
      name: "Google Analytics",
      description: "Integre dados de analytics com métricas de parceiros",
      status: "disconnected",
      icon: "📊",
    },
    {
      name: "Microsoft Teams",
      description: "Colabore com sua equipe através do Teams",
      status: "connected",
      icon: "👥",
    },
    {
      name: "Zapier",
      description: "Automatize workflows com centenas de aplicações",
      status: "disconnected",
      icon: "⚡",
    },
  ]

  const webhooks = [
    {
      name: "Webhook de Novos Parceiros",
      url: "https://api.exemplo.com/webhooks/partners",
      status: "active",
    },
    {
      name: "Webhook de Performance",
      url: "https://api.exemplo.com/webhooks/performance",
      status: "inactive",
    },
  ]

  return (
    <div className="space-y-6">
      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle>Integrações Disponíveis</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {integrations.map((integration, index) => (
            <div key={index} className="flex items-center justify-between p-4 border border-gray-700 rounded-lg">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{integration.icon}</span>
                <div>
                  <h4 className="font-medium text-white">{integration.name}</h4>
                  <p className="text-sm text-gray-400">{integration.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge
                  className={
                    integration.status === "connected"
                      ? "bg-green-500/20 text-green-400 border-green-500/30"
                      : "bg-gray-500/20 text-gray-400 border-gray-500/30"
                  }
                >
                  {integration.status === "connected" ? "Conectado" : "Desconectado"}
                </Badge>
                <Button variant="outline" size="sm" className="border-gray-700 text-gray-300 hover:bg-gray-800">
                  {integration.status === "connected" ? "Configurar" : "Conectar"}
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>API Keys</CardTitle>
            <Button variant="outline" size="sm" className="border-gray-700 text-gray-300 hover:bg-gray-800">
              <Plus className="w-4 h-4 mr-2" />
              Nova API Key
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>API Key Principal</Label>
            <div className="flex gap-2">
              <Input
                value="sk_live_••••••••••••••••••••••••••••••••"
                readOnly
                className="bg-gray-800 border-gray-700"
              />
              <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800">
                Copiar
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label>API Key de Teste</Label>
            <div className="flex gap-2">
              <Input
                value="sk_test_••••••••••••••••••••••••••••••••"
                readOnly
                className="bg-gray-800 border-gray-700"
              />
              <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800">
                Copiar
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-400">
            <ExternalLink className="w-4 h-4" />
            <a href="#" className="hover:text-white">
              Ver documentação da API
            </a>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Webhooks</CardTitle>
            <Button variant="outline" size="sm" className="border-gray-700 text-gray-300 hover:bg-gray-800">
              <Plus className="w-4 h-4 mr-2" />
              Adicionar Webhook
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {webhooks.map((webhook, index) => (
            <div key={index} className="flex items-center justify-between p-4 border border-gray-700 rounded-lg">
              <div>
                <h4 className="font-medium text-white">{webhook.name}</h4>
                <p className="text-sm text-gray-400 font-mono">{webhook.url}</p>
              </div>
              <div className="flex items-center gap-3">
                <Switch defaultChecked={webhook.status === "active"} />
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                  <Settings className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle>Exportação de Dados</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-base">Backup Automático</Label>
              <p className="text-sm text-gray-400">Fazer backup dos dados semanalmente</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800">
              Exportar Dados de Parceiros
            </Button>
            <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800">
              Exportar Relatórios
            </Button>
          </div>

          <p className="text-xs text-gray-400">Os dados serão exportados em formato CSV e enviados para o seu email.</p>
        </CardContent>
      </Card>
    </div>
  )
}
