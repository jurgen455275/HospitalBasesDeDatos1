import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../../components/ui/dialog";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { useRecetaMutations } from "../../hooks/useRecetas";
import { usePacientes } from "../../hooks/usePacientes";
import { useMedicamentos } from "../../hooks/useMedicamentos";
import { toast } from "sonner";
import { useState } from "react";

const schema = z.object({
  idPaciente: z.number().min(1, "Seleccione un paciente"),
  idMedicamento: z.number().min(1, "Seleccione un medicamento"),
  dosis: z.string().min(1, "La dosis es requerida"),
  cantidad: z.number().min(1, "La cantidad debe ser mayor a 0"),
});

export function RecetaForm({ open, onOpenChange }: { open: boolean, onOpenChange: (v: boolean) => void }) {
  const { register, handleSubmit, formState: { errors }, reset, watch } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { idPaciente: 0, idMedicamento: 0, dosis: "", cantidad: 1 }
  });

  const { create } = useRecetaMutations();
  const { data: pacientes } = usePacientes(0, "");
  const { data: medicamentos } = useMedicamentos(0, "");

  const selectedMedId = watch("idMedicamento");
  const selectedMed = medicamentos?.content.find(m => m.idMedicamento === Number(selectedMedId));

  const onSubmit = (data: any) => {
    if (selectedMed && data.cantidad > selectedMed.stock) {
      toast.error("La cantidad no puede superar el stock disponible");
      return;
    }

    create.mutate(data, {
      onSuccess: () => { 
        toast.success("Receta creada"); 
        onOpenChange(false);
        reset();
      },
      onError: (e: any) => toast.error(e.message)
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Nueva Receta</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-sm font-medium">Paciente</label>
            <select 
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              {...register("idPaciente", { valueAsNumber: true })}
            >
              <option value={0}>Seleccione paciente...</option>
              {pacientes?.content.map(p => (
                <option key={p.idPaciente} value={p.idPaciente}>{p.nombre} {p.apellido} - {p.cedula}</option>
              ))}
            </select>
            {errors.idPaciente && <span className="text-xs text-destructive">{errors.idPaciente.message as string}</span>}
          </div>
          <div>
            <label className="text-sm font-medium">Medicamento</label>
            <select 
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              {...register("idMedicamento", { valueAsNumber: true })}
            >
              <option value={0}>Seleccione medicamento...</option>
              {medicamentos?.content.map(m => (
                <option key={m.idMedicamento} value={m.idMedicamento}>{m.nombre} ({m.stock} disponibles)</option>
              ))}
            </select>
            {errors.idMedicamento && <span className="text-xs text-destructive">{errors.idMedicamento.message as string}</span>}
          </div>
          <div>
            <label className="text-sm font-medium">Dosis</label>
            <Input {...register("dosis")} />
            {errors.dosis && <span className="text-xs text-destructive">{errors.dosis.message as string}</span>}
          </div>
          <div>
            <label className="text-sm font-medium">Cantidad</label>
            <Input type="number" {...register("cantidad", { valueAsNumber: true })} />
            {errors.cantidad && <span className="text-xs text-destructive">{errors.cantidad.message as string}</span>}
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
