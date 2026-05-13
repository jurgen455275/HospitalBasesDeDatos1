import { useState } from "react";
import { usePacientes } from "../../hooks/usePacientes";
import { DataTable } from "../../components/shared/DataTable";
import { Input } from "../../components/ui/input";

export function PacientesPage() {
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  
  const { data, isLoading } = usePacientes(page, search);

  const columns = [
    { key: "idPaciente", label: "ID" },
    { key: "nombre", label: "Nombre" },
    { key: "apellido", label: "Apellido" },
    { key: "cedula", label: "Cédula" }
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Pacientes</h1>
      
      <div className="flex items-center space-x-4">
        <Input 
          placeholder="Buscar..." 
          value={search} 
          onChange={(e) => { setSearch(e.target.value); setPage(0); }} 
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
    </div>
  );
}
