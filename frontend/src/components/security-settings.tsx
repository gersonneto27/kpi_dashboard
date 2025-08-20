"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Eye, EyeOff, Shield, Key, Smartphone } from "lucide-react";

export function SecuritySettings() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="space-y-4 sm:space-y-6">
      <Card className="bg-gray-900 border-gray-800">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
            <Key className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
            <span className="truncate">Alterar Senha</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label className="text-sm">Senha Atual</Label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                className="bg-gray-800 border-gray-700 pr-10 text-sm"
                placeholder="Digite sua senha atual"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm">Nova Senha</Label>
            <Input
              type="password"
              className="bg-gray-800 border-gray-700 text-sm"
              placeholder="Digite a nova senha"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-sm">Confirmar Nova Senha</Label>
            <Input
              type="password"
              className="bg-gray-800 border-gray-700 text-sm"
              placeholder="Confirme a nova senha"
            />
          </div>

          <Button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-sm">
            Alterar Senha
          </Button>
        </CardContent>
      </Card>

      <Card className="bg-gray-900 border-gray-800">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
            <Smartphone className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
            <span className="truncate">Autenticação de Dois Fatores</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5 min-w-0 flex-1">
              <Label className="text-sm sm:text-base truncate">
                Ativar 2FA
              </Label>
              <p className="text-xs sm:text-sm text-gray-400 truncate">
                Adiciona uma camada extra de segurança à sua conta
              </p>
            </div>
            <Switch />
          </div>

          <div className="space-y-2">
            <Label className="text-sm">Método de Autenticação</Label>
            <Select defaultValue="app">
              <SelectTrigger className="bg-gray-800 border-gray-700 text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                <SelectItem value="app">Aplicativo Autenticador</SelectItem>
                <SelectItem value="sms">SMS</SelectItem>
                <SelectItem value="email">Email</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            variant="outline"
            className="border-gray-700 text-gray-300 hover:bg-gray-800 text-sm"
          >
            Configurar 2FA
          </Button>
        </CardContent>
      </Card>

      <Card className="bg-gray-900 border-gray-800">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
            <Shield className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
            <span className="truncate">Configurações de Segurança</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5 min-w-0 flex-1">
              <Label className="text-sm sm:text-base truncate">
                Logout Automático
              </Label>
              <p className="text-xs sm:text-sm text-gray-400 truncate">
                Desconectar automaticamente após inatividade
              </p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="space-y-2">
            <Label className="text-sm">Tempo de Inatividade (minutos)</Label>
            <Select defaultValue="30">
              <SelectTrigger className="bg-gray-800 border-gray-700 text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-700">
                <SelectItem value="15">15 minutos</SelectItem>
                <SelectItem value="30">30 minutos</SelectItem>
                <SelectItem value="60">1 hora</SelectItem>
                <SelectItem value="120">2 horas</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5 min-w-0 flex-1">
              <Label className="text-sm sm:text-base truncate">
                Notificar Logins Suspeitos
              </Label>
              <p className="text-xs sm:text-sm text-gray-400 truncate">
                Receber alerta sobre acessos de locais não reconhecidos
              </p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5 min-w-0 flex-1">
              <Label className="text-sm sm:text-base truncate">
                Bloquear Múltiplas Tentativas
              </Label>
              <p className="text-xs sm:text-sm text-gray-400 truncate">
                Bloquear conta após 5 tentativas de login incorretas
              </p>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gray-900 border-gray-800">
        <CardHeader className="pb-3">
          <CardTitle className="text-base sm:text-lg truncate">
            Sessões Ativas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 border border-gray-700 rounded-lg">
              <div className="min-w-0 flex-1">
                <p className="font-medium text-sm sm:text-base truncate">
                  Chrome - Windows
                </p>
                <p className="text-xs sm:text-sm text-gray-400 truncate">
                  São Paulo, Brasil • Ativo agora
                </p>
              </div>
              <span className="text-green-400 text-xs sm:text-sm flex-shrink-0 ml-2">
                Atual
              </span>
            </div>

            <div className="flex items-center justify-between p-3 border border-gray-700 rounded-lg">
              <div className="min-w-0 flex-1">
                <p className="font-medium text-sm sm:text-base truncate">
                  Safari - iPhone
                </p>
                <p className="text-xs sm:text-sm text-gray-400 truncate">
                  São Paulo, Brasil • 2 horas atrás
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="border-gray-700 text-gray-300 hover:bg-gray-800 text-xs sm:text-sm flex-shrink-0 ml-2"
              >
                Encerrar
              </Button>
            </div>

            <Button
              variant="outline"
              className="w-full border-gray-700 text-gray-300 hover:bg-gray-800 text-sm"
            >
              Encerrar Todas as Outras Sessões
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
