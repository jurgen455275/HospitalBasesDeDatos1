import { useState } from "react";
import { useAuditoria } from "../../hooks/useAuditoria";
import { DataTable } from "../../components/shared/DataTable";
import { StockAuditoria } from "../../types";

export function AuditoriaPage() {
  const [page, setPage] = useState(0);
  const [tipo, setTipo] = useState("");
  
  const { data, isLoading } = useAuditoria(page, undefined, tipo);

  const columns = [
    { key: "idAuditoria", label: "ID" },
    { key: "nombreMed", label: "Medicamento" },
    { key: "tipoMovimiento", label: "Movimiento" },
    { key: "stockAnterior", label: "Stock Ant." },
    { key: "stockNuevo", label: "Stock Nuevo" },
    { key: "diferencia", label: "Diferencia", render: (a: StockAuditoria) => (
      <span className={`font-bold ${a.diferencia < 0 ? 'text-red-500' : 'text-green-500'}`}>
        {a.diferencia > 0 ? '+' : ''}{a.diferencia}
      </span>
    )},
    { key: "usuarioBd", label: "Usuario BD" },
    { key: "fechaMovimiento", label: "Fecha", render: (a: StockAuditoria) => new Date(a.fechaMovimiento).toLocaleString() }
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Auditoría de Stock</h1>
      
      <div className="flex items-center space-x-4">
        <select 
          className="flex h-10 w-full max-w-xs rounded-md border border-input bg-background px-3 py-2 text-sm"
          value={tipo}
          onChange={(e) => { setTipo(e.target.value); setPage(0); }}
        >
          <option value="">Todos los movimientos</option>
          <option value="INGRESO">INGRESO</option>
          <option value="EGRESO">EGRESO</option>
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
    </div>
  );
}
