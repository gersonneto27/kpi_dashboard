"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

// ... (restante das suas importações e esquemas Zod)

// --- Esquema de validação Zod ---
const partnerSchema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  role: z.string().min(1, "Selecione um cargo"),
  department: z.string().min(1, "Selecione um departamento"),
  phone: z.string().min(10, "Telefone deve ter pelo menos 10 dígitos"),
  status: z.string().min(1, "Selecione um status"),
  notes: z.string().optional(),
});

type PartnerFormValues = z.infer<typeof partnerSchema>;

// Certifique-se de que a interface Partner (original do seu código) está definida corretamente
// com os campos snake_case para receber os dados do backend.
// Por exemplo:
interface Partner {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  status: "ativo" | "inativo" | "pendente";
  performance: number; // Já que você usa parseFloat na PartnersTable
  engagement: number;
  productivity: number;
  satisfaction: number;
  notes?: string;
  join_date: string;
  last_activity: string;
  created_by: number;
  created_at: string;
  updated_at: string;
}

interface EditPartnerDialogProps {
  partner: Partner | null;
  onOpenChange: (open: boolean) => void;
  onPartnerUpdated?: () => void; // Callback para revalidar a tabela após atualização
}

export function EditPartnerDialog({
  partner,
  onOpenChange,
  onPartnerUpdated,
}: EditPartnerDialogProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<PartnerFormValues>({
    resolver: zodResolver(partnerSchema),
    defaultValues: {
      name: "",
      email: "",
      role: "",
      department: "",
      phone: "",
      status: "",
      notes: "",
    },
  });

  useEffect(() => {
    if (partner) {
      form.reset({
        name: partner.name || "",
        email: partner.email || "",
        role: partner.role || "",
        department: partner.department || "",
        phone: partner.phone || "",
        status: partner.status || "",
        notes: partner.notes || "",
      });
    } else {
      form.reset();
    }
  }, [partner, form]);

  async function onSubmit(data: PartnerFormValues) {
    setIsLoading(true);
    console.log("Dados do formulário para atualização:", data);

    if (!partner || typeof partner.id === "undefined") {
      toast.error("ID do parceiro não fornecido para atualização.");
      setIsLoading(false);
      onOpenChange(false);
      return;
    }

    // --- Verifique o nome da chave no sessionStorage: 'accessToken' ou 'access_token' ---
    const accessToken = sessionStorage.getItem("access_token"); // Ou 'access_token' se for o caso

    if (!accessToken) {
      toast.error(
        "Sua sessão expirou ou você não está logado. Por favor, faça login novamente."
      );
      router.push("/login");
      setIsLoading(false);
      return;
    }

    try {
      const API_URL =
        process.env.NEXT_PUBLIC_DJANGO_API_URL || "http://localhost:8000";
      const response = await fetch(`${API_URL}/api/partners/${partner.id}/`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error(
          "Erro detalhado da API ao atualizar parceiro:",
          errorData
        );

        if (response.status === 401 || response.status === 403) {
          toast.error(
            "Acesso negado. Sua sessão pode ter expirado ou você não tem permissão."
          );
          // --- Ajuste aqui para o nome da chave correta no sessionStorage ---
          sessionStorage.removeItem("access_token"); // Ou 'access_token'
          sessionStorage.removeItem("refreshToken"); // Ou 'refresh_token'
          sessionStorage.removeItem("isSuperuser");
          router.push("/login");
        } else if (response.status === 400) {
          let errorMessage = "Erro de validação:";
          for (const key in errorData) {
            if (Array.isArray(errorData[key])) {
              errorMessage += ` ${key}: ${errorData[key].join(", ")}.`;
            } else if (typeof errorData[key] === "string") {
              errorMessage += ` ${errorData[key]}.`;
            }
          }
          toast.error(errorMessage);
        } else {
          toast.error(
            `Erro ao salvar alterações: ${
              errorData.detail || "Ocorreu um erro desconhecido no servidor."
            }`
          );
        }
        return;
      }

      const updatedPartner = await response.json();
      console.log("Parceiro atualizado com sucesso:", updatedPartner);
      toast.success(
        `Parceiro "${updatedPartner.name}" atualizado com sucesso!`
      );

      onOpenChange(false);

      // --- Chamada do callback para revalidar a lista de parceiros ---
      if (onPartnerUpdated) {
        onPartnerUpdated();
      }
    } catch (error) {
      console.error("Erro de rede ou ao tentar atualizar parceiro:", error);
      toast.error(
        "Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Dialog open={!!partner} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] bg-gray-900 border-gray-800 text-white max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Editar Parceiro</DialogTitle>
          <DialogDescription className="text-gray-400">
            Atualize as informações e métricas do parceiro.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome Completo</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Digite o nome completo"
                        className="bg-gray-800 border-gray-700"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="Digite o email"
                        className="bg-gray-800 border-gray-700"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <FormField
                control={form.control}
                name="role"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cargo</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-gray-800 border-gray-700">
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-gray-800 border-gray-700">
                        <SelectItem value="agentes">Agentes</SelectItem>
                        <SelectItem value="head">Head</SelectItem>
                        <SelectItem value="backoffice">Backoffice</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="department"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Setor</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-gray-800 border-gray-700">
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-gray-800 border-gray-700">
                        <SelectItem value="backoffice">Backoffice</SelectItem>
                        <SelectItem value="analistas">Analistas</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Status</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-gray-800 border-gray-700">
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-gray-800 border-gray-700">
                        <SelectItem value="ativo">Ativo</SelectItem>
                        <SelectItem value="inativo">Inativo</SelectItem>
                        <SelectItem value="pendente">Pendente</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Telefone</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="(11) 99999-9999"
                      className="bg-gray-800 border-gray-700"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Observações (Opcional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Adicione observações sobre o parceiro"
                      className="bg-gray-800 border-gray-700 resize-none"
                      rows={3}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="border-gray-700 text-gray-300 hover:bg-gray-800"
                disabled={isLoading}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
                disabled={isLoading}
              >
                {isLoading ? "Salvando..." : "Salvar Alterações"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
