import { useState, useEffect } from "react";
import { useMedicamentos, useMedicamentoMutations } from "../../hooks/useMedicamentos";
import { DataTable } from "../../components/shared/DataTable";
import { StockProgressBar } from "../../components/shared/StockProgressBar";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Medicamento } from "../../types";
import { MedicamentoForm } from "./MedicamentoForm";
import { RecargarStockModal } from "./RecargarStockModal";
import { ConfirmDialog } from "../../components/shared/ConfirmDialog";
import { Plus, Edit, Trash2, PackagePlus } from "lucide-react";
import { toast } from "sonner";

export function MedicamentosPage() {
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  
  const [editingMed, setEditingMed] = useState<Medicamento | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [recargaMed, setRecargaMed] = useState<Medicamento | null>(null);
  const [deleteMed, setDeleteMed] = useState<Medicamento | null>(null);

  const { data, isLoading } = useMedicamentos(page, debouncedSearch);
  const { remove } = useMedicamentoMutations();

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(handler);
  }, [search]);

  const handleDelete = () => {
    if (deleteMed) {
      remove.mutate(deleteMed.idMedicamento, {
        onSuccess: () => toast.success("Medicamento eliminado")
      });
    }
  };

  const columns = [
    { key: "nombre", label: "Nombre" },
    { key: "descripcion", label: "Descripción" },
    { key: "stock", label: "Stock", render: (m: Medicamento) => (
      <div className="w-32">
        <div className="flex justify-between text-xs mb-1">
          <span>{m.stock}</span>
        </div>
        <StockProgressBar stock={m.stock} />
      </div>
    )},
    { key: "actions", label: "Acciones", render: (m: Medicamento) => (
      <div className="flex space-x-2">
        <Button variant="ghost" size="icon" onClick={() => setRecargaMed(m)}><PackagePlus size={16} /></Button>
        <Button variant="ghost" size="icon" onClick={() => { setEditingMed(m); setIsFormOpen(true); }}><Edit size={16} /></Button>
        <Button variant="ghost" size="icon" className="text-destructive" onClick={() => setDeleteMed(m)}><Trash2 size={16} /></Button>
      </div>
    )}
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Medicamentos</h1>
        <Button onClick={() => { setEditingMed(null); setIsFormOpen(true); }}>
          <Plus className="mr-2" size={16} /> Nuevo
        </Button>
      </div>

      <div className="flex items-center space-x-4">
        <Input 
          placeholder="Buscar..." 
          value={search} 
          onChange={(e) => setSearch(e.target.value)} 
          className="max-w-xs"
        />
      </div>

      <DataTable 
        data={data?.content || []}
        columns={columns}
        isLoading={isLoading}
        page={page}
        totalPages={data?.totalPages || 0}
        onPageChange={setPage}
      />

      <MedicamentoForm 
        open={isFormOpen} 
        onOpenChange={setIsFormOpen} 
        medicamento={editingMed} 
      />

      <RecargarStockModal 
        open={!!recargaMed} 
        onOpenChange={(v) => !v && setRecargaMed(null)} 
        medicamento={recargaMed!} 
      />

      <ConfirmDialog 
        open={!!deleteMed}
        onOpenChange={(v) => !v && setDeleteMed(null)}
        title="Eliminar Medicamento"
        description={`¿Estás seguro de eliminar el medicamento ${deleteMed?.nombre}?`}
        onConfirm={handleDelete}
      />
    </div>
  );
}
