import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../../components/ui/dialog";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Medicamento } from "../../types";
import { useMedicamentoMutations } from "../../hooks/useMedicamentos";
import { toast } from "sonner";

const schema = z.object({
  nombre: z.string().min(1, "El nombre es requerido"),
  descripcion: z.string().min(1, "La descripción es requerida"),
  stock: z.number().min(0, "El stock no puede ser negativo"),
});

export function MedicamentoForm({ open, onOpenChange, medicamento }: { open: boolean, onOpenChange: (v: boolean) => void, medicamento: Medicamento | null }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { nombre: "", descripcion: "", stock: 0 }
  });

  const { create, update } = useMedicamentoMutations();

  useEffect(() => {
    if (medicamento && open) {
      reset(medicamento);
    } else if (open) {
      reset({ nombre: "", descripcion: "", stock: 0 });
    }
  }, [medicamento, open, reset]);

  const onSubmit = (data: any) => {
    if (medicamento) {
      update.mutate({ id: medicamento.idMedicamento, data }, {
        onSuccess: () => { toast.success("Medicamento actualizado"); onOpenChange(false); }
      });
    } else {
      create.mutate(data, {
        onSuccess: () => { toast.success("Medicamento creado"); onOpenChange(false); }
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{medicamento ? "Editar" : "Nuevo"} Medicamento</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-sm font-medium">Nombre</label>
            <Input {...register("nombre")} />
            {errors.nombre && <span className="text-xs text-destructive">{errors.nombre.message as string}</span>}
          </div>
          <div>
            <label className="text-sm font-medium">Descripción</label>
            <Input {...register("descripcion")} />
            {errors.descripcion && <span className="text-xs text-destructive">{errors.descripcion.message as string}</span>}
          </div>
          <div>
            <label className="text-sm font-medium">Stock</label>
            <Input type="number" {...register("stock", { valueAsNumber: true })} />
            {errors.stock && <span className="text-xs text-destructive">{errors.stock.message as string}</span>}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
            <Button type="submit">Guardar</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
