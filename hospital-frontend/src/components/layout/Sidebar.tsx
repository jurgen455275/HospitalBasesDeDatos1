import { Link, useLocation } from 'react-router-dom';
import { Home, Pill, FileText, Activity, Bell, FileSearch } from 'lucide-react';
import { cn } from '../ui/button';

export function Sidebar() {
  const location = useLocation();

  const links = [
    { name: 'Dashboard', path: '/', icon: Home },
    { name: 'Medicamentos', path: '/medicamentos', icon: Pill },
    { name: 'Recetas', path: '/recetas', icon: FileText },
    { name: 'Pacientes', path: '/pacientes', icon: Activity },
    { name: 'SP345', path: '/sp345', icon: FileSearch },
    { name: 'Alertas', path: '/alertas', icon: Bell },
    { name: 'Auditoría', path: '/auditoria', icon: FileSearch },
  ];

  return (
    <div className="w-64 bg-card border-r flex flex-col h-full">
      <div className="p-6">
        <h1 className="text-xl font-bold text-primary">HospitApp</h1>
      </div>
      <nav className="flex-1 px-4 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "flex items-center space-x-3 px-3 py-2 rounded-md transition-colors",
                isActive ? "bg-primary text-primary-foreground" : "hover:bg-muted text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon size={20} />
              <span className="font-medium">{link.name}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
