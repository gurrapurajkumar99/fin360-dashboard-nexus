
import { Bell, Settings, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Header = () => {
  const handleLogout = () => {
    localStorage.removeItem('fin360_authenticated');
    window.location.reload();
  };

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-border/50 sticky top-0 z-50 shadow-card-hover">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="relative w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center shadow-glow">
            <span className="text-white font-bold text-lg tracking-tight">F</span>
            <div className="absolute inset-0 bg-gradient-primary rounded-xl opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
          </div>
          <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">Finance 360°</span>
        </div>
        
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon">
            <Bell className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <Settings className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <User className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" onClick={handleLogout}>
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};
