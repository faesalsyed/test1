import { Link, useLocation } from "wouter";
import { Bus, MapPin, Users, Gauge } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", label: "Home", icon: Bus },
    { path: "/map", label: "Map", icon: MapPin },
    { path: "/admin", label: "Admin", icon: Users },
    { path: "/driver", label: "Driver", icon: Gauge },
  ];

  return (
    <header className="h-16 border-b bg-card sticky top-0 z-50">
      <div className="flex items-center justify-between h-full px-6">
        <div className="flex items-center gap-2">
          <Bus className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-semibold">EcoTransit</h1>
        </div>
        
        <nav className="flex items-center gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.path;
            return (
              <Link key={item.path} href={item.path}>
                <Button
                  variant={isActive ? "default" : "ghost"}
                  size="default"
                  className="gap-2"
                  data-testid={`nav-${item.label.toLowerCase()}`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Button>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
