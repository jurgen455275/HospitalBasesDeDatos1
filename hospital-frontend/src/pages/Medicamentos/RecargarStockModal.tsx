import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../../components/ui/dialog";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Medicamento } from "../../types";
import { useMedicamentoMutations } from "../../hooks/useMedicamentos";
import { toast } from "sonner";

export function RecargarStockModal({ open, onOpenChange, medicamento }: { open: boolean, onOpenChange: (v: boolean) => void, medicamento: Medicamento }) {
  const [cantidad, setCantidad] = useState(1);
  const { recargar } = useMedicamentoMutations();

  const handleRecargar = () => {
    if (cantidad <= 0) return;
    recargar.mutate({ id: medicamento.idMedicamento, cantidad }, {
      onSuccess: () => {
        toast.success(`Se agregaron ${cantidad} unidades a ${medicamento.nombre}`);
        onOpenChange(false);
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Recargar Stock - {medicamento?.nombre}</DialogTitle>
        </DialogHeader>
        <div className="py-4">
          <label className="text-sm font-medium">Cantidad a recargar</label>
          <Input 
            type="number" 
            min="1" 
            value={cantidad} 
            onChange={(e) => setCantidad(parseInt(e.target.value) || 0)} 
          />
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
          <Button onClick={handleRecargar} disabled={cantidad <= 0}>Recargar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
