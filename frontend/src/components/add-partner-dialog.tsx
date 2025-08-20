"use client";

import { useState } from "react"; // Importar useState para o estado de carregamento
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

// Esquema de validação Zod (mantido o mesmo)
const partnerSchema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  role: z.string().min(1, "Selecione um cargo"),
  department: z.string().min(1, "Selecione um departamento"),
  phone: z.string().min(10, "Telefone deve ter pelo menos 10 dígitos"),
  notes: z.string().optional(),
});

type PartnerFormValues = z.infer<typeof partnerSchema>;

// Interface para as props do componente (mantida a mesma)
interface AddPartnerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPartnerAdded?: () => void;
}

export function AddPartnerDialog({
  open,
  onOpenChange,
  onPartnerAdded,
}: AddPartnerDialogProps) {
  const router = useRouter();
  const form = useForm<PartnerFormValues>({
    resolver: zodResolver(partnerSchema),
    defaultValues: {
      name: "",
      email: "",
      role: "",
      department: "",
      phone: "",
      notes: "",
    },
  });

  const [isLoading, setIsLoading] = useState(false);

  async function onSubmit(data: PartnerFormValues) {
    setIsLoading(true);
    console.log("Dados do formulário para envio:", data);

    const accessToken = sessionStorage.getItem("access_token");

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
      const response = await fetch(`${API_URL}/api/partners/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error(
          "Erro detalhado da API ao adicionar parceiro:",
          errorData
        );

        if (response.status === 401 || response.status === 403) {
          toast.error(
            "Acesso negado. Sua sessão pode ter expirado ou você não tem permissão para esta ação. Faça login novamente."
          );

          sessionStorage.removeItem("access_token");
          sessionStorage.removeItem("refreshToken");
          sessionStorage.removeItem("isSuperuser"); // Se você estiver usando essa flag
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
            `Erro ao salvar parceiro: ${
              errorData.detail || "Ocorreu um erro desconhecido no servidor."
            }`
          );
        }
        return;
      }

      const savedPartner = await response.json();
      console.log("Parceiro salvo com sucesso:", savedPartner);
      toast.success(`Parceiro "${savedPartner.name}" adicionado com sucesso!`);

      onOpenChange(false);
      form.reset();

      if (onPartnerAdded) {
        onPartnerAdded();
      }
    } catch (error) {
      console.error("Erro de rede ou ao tentar enviar parceiro:", error);
      toast.error(
        "Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] bg-gray-900 border-gray-800 text-white">
        <DialogHeader>
          <DialogTitle>Adicionar Novo Parceiro</DialogTitle>
          <DialogDescription className="text-gray-400">
            Preencha as informações do novo parceiro abaixo.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="role"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cargo</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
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
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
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
            </div>

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Telefone</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="(XX) XXXXX-XXXX"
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
                {isLoading ? "Adicionando..." : "Adicionar Parceiro"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
