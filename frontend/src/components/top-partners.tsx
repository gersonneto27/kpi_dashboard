import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown } from "lucide-react";
import Link from "next/link";
import { useEffect, useState, useCallback } from "react";
import { partnersApi } from "@/lib/api";

interface TopPartner {
  id: number;
  name: string;
  role: string;
  performance: string;
  engagement: string;
  productivity: string;
  satisfaction: string;
  status: string;
}

export function TopPartners() {
  const [topPartners, setTopPartners] = useState<TopPartner[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTopPartners = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const partners = await partnersApi.getAll();

      // Ordenar por performance (melhor primeiro) e pegar os top 4
      const sortedPartners = partners
        .sort(
          (a: any, b: any) =>
            parseFloat(b.performance) - parseFloat(a.performance)
        )
        .slice(0, 4)
        .map((partner: any) => ({
          id: partner.id,
          name: partner.name,
          role: partner.role,
          performance: `${parseFloat(partner.performance).toFixed(1)}%`,
          engagement: `${parseFloat(partner.engagement).toFixed(1)}%`,
          productivity: `${parseFloat(partner.productivity).toFixed(1)}%`,
          satisfaction: `${parseFloat(partner.satisfaction).toFixed(1)}%`,
          status: partner.status,
        }));

      setTopPartners(sortedPartners);
    } catch (err) {
      console.error("Erro ao buscar top parceiros:", err);
      setError("Erro ao carregar dados dos parceiros");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTopPartners();
  }, [fetchTopPartners]);

  return (
    <Card className="bg-gray-900 border-gray-800 h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-white text-base sm:text-lg truncate">
          Top Parceiros
        </CardTitle>
        <p className="text-gray-400 text-xs sm:text-sm truncate">
          Parceiros com melhor desempenho
        </p>
      </CardHeader>
      <CardContent className="space-y-3 sm:space-y-4 overflow-y-auto min-h-0">
        {loading ? (
          <div className="space-y-3 sm:space-y-4">
            {[1, 2, 3, 4].map((index) => (
              <div key={index} className="animate-pulse">
                <div className="h-12 sm:h-16 bg-gray-800/50 rounded-lg"></div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center text-red-400 text-xs sm:text-sm">
            {error}
          </div>
        ) : topPartners.length === 0 ? (
          <div className="text-center text-gray-400 text-xs sm:text-sm">
            Nenhum parceiro encontrado
          </div>
        ) : (
          topPartners.map((partner, index) => (
            <div
              key={partner.id}
              className="flex items-center justify-between p-2 sm:p-3 rounded-lg bg-gray-800/50 min-h-0"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1 sm:gap-2 mb-1">
                  <h4 className="font-medium text-white text-sm sm:text-base truncate">
                    {partner.name}
                  </h4>
                  <Badge
                    variant={
                      partner.status === "ativo" ? "default" : "secondary"
                    }
                    className={`text-xs flex-shrink-0 ${
                      partner.status === "ativo"
                        ? "bg-green-500/20 text-green-400 border-green-500/30"
                        : "bg-red-500/20 text-red-400 border-red-500/30"
                    }`}
                  >
                    {partner.status}
                  </Badge>
                </div>
                <p className="text-xs sm:text-sm text-gray-400 capitalize truncate">
                  {partner.role}
                </p>
              </div>

              <div className="text-right ml-2 flex-shrink-0">
                <div className="font-semibold text-white text-sm sm:text-base truncate">
                  {partner.performance}
                </div>
                <div className="text-xs text-gray-400 truncate">
                  #{index + 1} Ranking
                </div>
              </div>
            </div>
          ))
        )}

        <div className="text-center pt-2 flex-shrink-0">
          <Link href="/parceiros">
            <button className="text-xs sm:text-sm text-blue-400 hover:text-blue-300">
              Ver todos os parceiros
            </button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
