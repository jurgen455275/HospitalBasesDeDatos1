import { useState } from "react";
import { useRecetas } from "../../hooks/useRecetas";
import { DataTable } from "../../components/shared/DataTable";
import { Button } from "../../components/ui/button";
import { Receta } from "../../types";
import { RecetaForm } from "./RecetaForm";
import { Plus } from "lucide-react";
import { EstadoBadge } from "../../components/shared/EstadoBadge";

export function RecetasPage() {
  const [page, setPage] = useState(0);
  const [estado, setEstado] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);

  const { data, isLoading } = useRecetas(page, estado);

  const columns = [
    { key: "idReceta", label: "ID" },
    { key: "paciente", label: "Paciente" },
    { key: "medicamento", label: "Medicamento" },
    { key: "cantidad", label: "Cantidad" },
    { key: "fechaEmision", label: "Fecha Emisión", render: (r: Receta) => new Date(r.fechaEmision).toLocaleDateString() },
    { key: "estado", label: "Estado", render: (r: Receta) => <EstadoBadge estado={r.estado} /> }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Recetas</h1>
        <Button onClick={() => setIsFormOpen(true)}>
          <Plus className="mr-2" size={16} /> Nueva Receta
        </Button>
      </div>

      <div className="flex space-x-2 border-b">
        {["", "PENDIENTE", "PROCESADA", "ERROR"].map(est => (
          <button 
            key={est}
            onClick={() => { setEstado(est); setPage(0); }}
            className={`px-4 py-2 border-b-2 font-medium text-sm transition-colors ${estado === est ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}
          >
            {est || "Todas"}
          </button>
        ))}
      </div>

      <DataTable 
        data={data?.content || []}
        columns={columns}
        isLoading={isLoading}
        page={page}
        totalPages={data?.totalPages || 0}
        onPageChange={setPage}
      />

      <RecetaForm 
        open={isFormOpen} 
        onOpenChange={setIsFormOpen} 
      />
    </div>
  );
}
