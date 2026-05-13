import { Bell } from 'lucide-react';

export function Topbar() {
  return (
    <header className="h-16 border-b bg-card flex items-center justify-between px-6">
      <div className="text-sm text-muted-foreground">
        Sistema de Gestión Hospitalaria
      </div>
      <div className="flex items-center space-x-4">
        <button className="text-muted-foreground hover:text-foreground">
          <Bell size={20} />
        </button>
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold">
          A
        </div>
      </div>
    </header>
  );
}
