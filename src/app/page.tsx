import image from "next/image";
import { MetricCards, type Metric } from "@/components/Metric-cards";
import { User, DollarSign, CreditCard, Activity  } from "lucide-react";

const metris : Metric[] = [
    { 
      tittle : "Users",
      value : 500, 
      change : "+60% from last month",
      icon : <User size={24} className="h-4 w-4 text-muted-foreground" />
    },
    { 
      tittle : "Subscriptions",
      value : 300, 
      change : "+100% from last month", 
      icon : <CreditCard size={24} className="h-4 w-4 text-muted-foreground" />
      // icon : <image src="/sales-icon.png" alt="sales icon" width={24} height={24} /> 
    },
    { 
      tittle : "Renuews",
      value : "2000$", 
      change : "+200% from last month", 
      icon : <DollarSign size={24} className="h-4 w-4 text-muted-foreground"/>
      // icon : <image src="/performance-icon.png" alt="performance icon" width={24} height={24} /> 
    },
    { 
      tittle : "Last Month Subscriptions",
      value : 20, 
      change : "+10% from last month",
      icon : <Activity size={24} className="h-4 w-4 text-muted-foreground"/> 
      // icon : <image src="/performance-icon.png" alt="performance icon" width={24} height={24} /> 
    },
]

export default function Home() {
  return (
    <main className="container mx-auto p-4 space-y-4">
      <h1 className="text-3xl font-bold mb-6"> Dashboard </h1>
      <MetricCards metrics={metris} />
    </main>
  );
}