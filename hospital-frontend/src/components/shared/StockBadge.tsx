import { Badge } from "../ui/badge";

export function StockBadge({ stock, umbral = 10 }: { stock: number; umbral?: number }) {
  if (stock === 0) return <Badge variant="destructive">Agotado ({stock})</Badge>;
  if (stock <= umbral) return <Badge variant="warning">Crítico ({stock})</Badge>;
  return <Badge variant="success">Suficiente ({stock})</Badge>;
}
