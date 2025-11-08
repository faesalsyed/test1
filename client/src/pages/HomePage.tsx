import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Users, Gauge, Leaf, Bus, TrendingUp } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <Bus className="h-12 w-12 text-primary" />
            <h1 className="text-4xl font-bold">EcoTransit</h1>
          </div>
          <p className="text-xl text-muted-foreground">
            AI-Powered Transit Optimization Platform
          </p>
          <p className="text-muted-foreground mt-2">
            Real-time bus tracking, intelligent route optimization, and eco-friendly operations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-lg shrink-0">
                <Leaf className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Eco-Friendly</h3>
                <p className="text-sm text-muted-foreground">
                  Reduce CO₂ emissions through intelligent route planning
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-lg shrink-0">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">AI-Powered</h3>
                <p className="text-sm text-muted-foreground">
                  Machine learning for accurate ETA predictions
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-lg shrink-0">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Real-Time</h3>
                <p className="text-sm text-muted-foreground">
                  Live GPS tracking and instant updates
                </p>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/map">
            <Card className="p-8 hover-elevate active-elevate-2 cursor-pointer h-full" data-testid="card-map">
              <MapPin className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Passenger View</h3>
              <p className="text-muted-foreground mb-4">
                Track buses in real-time and get accurate arrival predictions
              </p>
              <Button variant="outline" className="w-full">
                Open Map
              </Button>
            </Card>
          </Link>

          <Link href="/admin">
            <Card className="p-8 hover-elevate active-elevate-2 cursor-pointer h-full" data-testid="card-admin">
              <Users className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Admin Dashboard</h3>
              <p className="text-muted-foreground mb-4">
                Monitor fleet operations and approve route optimizations
              </p>
              <Button variant="outline" className="w-full">
                Go to Dashboard
              </Button>
            </Card>
          </Link>

          <Link href="/driver">
            <Card className="p-8 hover-elevate active-elevate-2 cursor-pointer h-full" data-testid="card-driver">
              <Gauge className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Driver Simulator</h3>
              <p className="text-muted-foreground mb-4">
                Test and simulate GPS data streaming for development
              </p>
              <Button variant="outline" className="w-full">
                Open Simulator
              </Button>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}
