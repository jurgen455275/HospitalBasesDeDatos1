import { useDashboard } from "../hooks/useDashboard";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { FileText, AlertTriangle, PackageX, Activity } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { EstadoBadge } from "../components/shared/EstadoBadge";
import { useMedicamentos } from "../hooks/useMedicamentos";

export function Dashboard() {
  const { data: stats, isLoading } = useDashboard();
  const { data: medicamentosData } = useMedicamentos(0, "");

  if (isLoading) return <div className="p-8">Cargando dashboard...</div>;

  const chartData = medicamentosData?.content?.map(m => ({
    name: m.nombre,
    stock: m.stock,
    fill: m.stock === 0 ? "#ef4444" : m.stock <= 10 ? "#eab308" : "#22c55e"
  })) || [];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard title="Recetas Pendientes" value={stats?.recetasPendientes || 0} icon={FileText} />
        <MetricCard title="Procesadas Hoy" value={stats?.procesadasHoy || 0} icon={Activity} />
        <MetricCard title="Agotados" value={stats?.medicamentosAgotados || 0} icon={PackageX} />
        <MetricCard title="Stock Crítico" value={stats?.stockCritico || 0} icon={AlertTriangle} />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle>Niveles de Stock</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="stock" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Últimas Recetas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats?.ultimasRecetas?.map((r, i) => (
                <div key={i} className="flex justify-between items-center text-sm border-b pb-2 last:border-0 last:pb-0">
                  <div>
                    <p className="font-medium">{r.paciente}</p>
                    <p className="text-muted-foreground text-xs">{r.medicamento} - {r.cantidad} u.</p>
                  </div>
                  <EstadoBadge estado={r.estado} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Últimas Alertas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats?.ultimasAlertas?.map((a, i) => (
                <div key={i} className="text-sm border-b pb-2 last:border-0 last:pb-0">
                  <p className="font-medium">{a.tipoAlerta}</p>
                  <p className="text-muted-foreground text-xs">{a.descripcion}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function MetricCard({ title, value, icon: Icon }: any) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
      </CardContent>
    </Card>
  );
}
