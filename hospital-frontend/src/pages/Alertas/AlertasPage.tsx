import { useState } from "react";
import { useAlertas, useAlertaMutations } from "../../hooks/useAlertas";
import { DataTable } from "../../components/shared/DataTable";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { ConfirmDialog } from "../../components/shared/ConfirmDialog";
import { Trash2 } from "lucide-react";
import { Alerta } from "../../types";
import { toast } from "sonner";

export function AlertasPage() {
  const [page, setPage] = useState(0);
  const [tipo, setTipo] = useState("");
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const { data, isLoading } = useAlertas(page, tipo);
  const { limpiar } = useAlertaMutations();

  const handleLimpiar = () => {
    limpiar.mutate(undefined, {
      onSuccess: () => toast.success("Alertas antiguas eliminadas")
    });
  };

  const getBadgeType = (t: string) => {
    if (t === 'STOCK_AGOTADO') return 'destructive';
    if (t === 'STOCK_CRITICO') return 'warning';
    if (t === 'STOCK_INSUFICIENTE') return 'warning';
    return 'default';
  };

  const columns = [
    { key: "idAlerta", label: "ID" },
    { key: "tipoAlerta", label: "Tipo", render: (a: Alerta) => (
      <Badge variant={getBadgeType(a.tipoAlerta) as any}>{a.tipoAlerta}</Badge>
    )},
    { key: "descripcion", label: "Descripción" },
    { key: "fechaAlerta", label: "Fecha", render: (a: Alerta) => new Date(a.fechaAlerta).toLocaleString() },
    { key: "idReceta", label: "Receta Asoc." }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Alertas</h1>
        <Button variant="outline" onClick={() => setIsConfirmOpen(true)}>
          <Trash2 className="mr-2" size={16} /> Limpiar Antiguas
        </Button>
      </div>

      <div className="flex items-center space-x-4">
        <select 
          className="flex h-10 w-full max-w-xs rounded-md border border-input bg-background px-3 py-2 text-sm"
          value={tipo}
          onChange={(e) => { setTipo(e.target.value); setPage(0); }}
        >
          <option value="">Todos los tipos</option>
          <option value="STOCK_AGOTADO">STOCK AGOTADO</option>
          <option value="STOCK_CRITICO">STOCK CRITICO</option>
          <option value="STOCK_INSUFICIENTE">STOCK INSUFICIENTE</option>
          <option value="ERROR_SISTEMA">ERROR SISTEMA</option>
        </select>
      </div>

      <DataTable 
        data={data?.content || []}
        columns={columns}
        isLoading={isLoading}
        page={page}
        totalPages={data?.totalPages || 0}
        onPageChange={setPage}
      />

      <ConfirmDialog 
        open={isConfirmOpen}
        onOpenChange={setIsConfirmOpen}
        title="Limpiar Alertas"
        description="¿Estás seguro de eliminar las alertas con más de 30 días de antigüedad?"
        onConfirm={handleLimpiar}
      />
    </div>
  );
}
