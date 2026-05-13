import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { ejecutarSp345 } from "../../api/sp345";
import { Sp345Result } from "../../types";
import { toast } from "sonner";
import { Play, CheckCircle2, AlertCircle } from "lucide-react";
import { EstadoBadge } from "../../components/shared/EstadoBadge";

export function SP345Page() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Sp345Result | null>(null);

  const handleEjecutar = async () => {
    setLoading(true);
    try {
      const res = await ejecutarSp345();
      setResult(res);
      if (res.totalLeidas === 0) {
        toast.info("No hay recetas pendientes para procesar.");
      } else {
        toast.success("SP345 ejecutado correctamente");
      }
    } catch (e: any) {
      toast.error("Error al ejecutar SP345: " + e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Proceso SP345</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Ejecución Manual</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            Este proceso en lote toma todas las recetas en estado PENDIENTE, 
            verifica el stock y las marca como PROCESADA o ERROR si no hay stock suficiente.
          </p>
          <Button onClick={handleEjecutar} disabled={loading} size="lg">
            {loading ? "Ejecutando..." : <><Play className="mr-2" size={16} /> Ejecutar SP345</>}
          </Button>
        </CardContent>
      </Card>

      {result && result.totalLeidas > 0 && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardContent className="p-6">
                <div className="text-sm font-medium text-muted-foreground">Total Leídas</div>
                <div className="text-3xl font-bold mt-2">{result.totalLeidas}</div>
              </CardContent>
            </Card>
            <Card className="bg-green-500/10 border-green-500/20">
              <CardContent className="p-6">
                <div className="flex items-center text-sm font-medium text-green-700 dark:text-green-400">
                  <CheckCircle2 className="mr-2 h-4 w-4" /> Procesadas
                </div>
                <div className="text-3xl font-bold mt-2 text-green-700 dark:text-green-400">{result.procesadas}</div>
              </CardContent>
            </Card>
            <Card className="bg-red-500/10 border-red-500/20">
              <CardContent className="p-6">
                <div className="flex items-center text-sm font-medium text-red-700 dark:text-red-400">
                  <AlertCircle className="mr-2 h-4 w-4" /> Con Error
                </div>
                <div className="text-3xl font-bold mt-2 text-red-700 dark:text-red-400">{result.conError}</div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Detalle de Ejecución</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {result.detalle.map((d, i) => (
                  <div key={i} className={`p-3 rounded-md border flex items-center justify-between ${d.estado === 'PROCESADA' ? 'bg-green-500/10 border-green-500/20' : 'bg-red-500/10 border-red-500/20'}`}>
                    <div>
                      <div className="font-medium">ID: {d.idReceta} - {d.paciente}</div>
                      <div className="text-sm text-muted-foreground">{d.medicamento}</div>
                    </div>
                    <EstadoBadge estado={d.estado} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
