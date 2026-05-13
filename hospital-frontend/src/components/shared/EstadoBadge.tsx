import { Badge } from "../ui/badge";

export function EstadoBadge({ estado }: { estado: string }) {
  if (estado === 'PENDIENTE') return <Badge variant="warning">Pendiente</Badge>;
  if (estado === 'PROCESADA') return <Badge variant="success">Procesada</Badge>;
  if (estado === 'ERROR') return <Badge variant="destructive">Error</Badge>;
  return <Badge>{estado}</Badge>;
}
