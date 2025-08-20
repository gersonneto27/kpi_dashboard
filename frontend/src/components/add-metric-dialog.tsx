"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const metricSchema = z.object({
  year: z.coerce.number().min(2000).max(2100),
  month: z.coerce.number().min(1).max(12),
  performance: z.coerce.number().min(0).max(100),
  engagement: z.coerce.number().min(0).max(100),
  productivity: z.coerce.number().min(0).max(100),
  satisfaction: z.coerce.number().min(0).max(100),
  feedback: z.string().optional(),
});

type MetricFormValues = z.infer<typeof metricSchema>;

interface AddMetricDialogProps {
  partnerId: number;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onMetricAdded: () => void;
}

export function AddMetricDialog({
  partnerId,
  isOpen,
  onOpenChange,
  onMetricAdded,
}: AddMetricDialogProps) {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<MetricFormValues>({
    resolver: zodResolver(metricSchema),
    defaultValues: {
      year: new Date().getFullYear(),
      month: new Date().getMonth() + 1,
      performance: 0,
      engagement: 0,
      productivity: 0,
      satisfaction: 0,
      feedback: "",
    },
  });

  async function onSubmit(data: MetricFormValues) {
    setIsLoading(true);
    const accessToken = sessionStorage.getItem("access_token");
    if (!accessToken) {
      toast.error("Sessão não encontrada.");
      setIsLoading(false);
      return;
    }

    try {
      const API_URL =
        process.env.NEXT_PUBLIC_DJANGO_API_URL || "http://localhost:8000";
      // Garantir que os valores sejam enviados como números
      const metricData = {
        year: data.year,
        month: data.month,
        performance: parseFloat(data.performance.toString()),
        engagement: parseFloat(data.engagement.toString()),
        productivity: parseFloat(data.productivity.toString()),
        satisfaction: parseFloat(data.satisfaction.toString()),
        ...(data.feedback && { feedback: data.feedback }),
      };

      const response = await fetch(
        `${API_URL}/api/partners/${partnerId}/metrics/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify(metricData),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Falha ao adicionar métrica.");
      }

      toast.success("Indicador adicionado com sucesso!");
      onMetricAdded();
      onOpenChange(false);
      form.reset();
    } catch (error: any) {
      console.error("Erro ao adicionar métrica:", error);
      toast.error(error.message || "Erro ao adicionar métrica.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] bg-gray-900 border-gray-800 text-white">
        <DialogHeader>
          <DialogTitle>Adicionar Indicador</DialogTitle>
          <DialogDescription>
            Adicione um novo registro de indicador mensal para este parceiro.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="year"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Ano</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="Ex: 2024"
                        {...field}
                        className="bg-gray-800 border-gray-700"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="month"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mês</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="1-12"
                        min="1"
                        max="12"
                        {...field}
                        className="bg-gray-800 border-gray-700"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="performance"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Performance (%)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        {...field}
                        className="bg-gray-800 border-gray-700"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="engagement"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Engajamento (%)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        {...field}
                        className="bg-gray-800 border-gray-700"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="productivity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Produtividade (%)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        {...field}
                        className="bg-gray-800 border-gray-700"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="satisfaction"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Satisfação (%)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        {...field}
                        className="bg-gray-800 border-gray-700"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="feedback"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Feedback</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Feedback sobre o desempenho..."
                      {...field}
                      className="bg-gray-800 border-gray-700"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Adicionando..." : "Adicionar"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
