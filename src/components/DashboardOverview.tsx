
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, IndianRupee, CreditCard, PiggyBank, Target } from "lucide-react";

export const DashboardOverview = () => {
  const metrics = [
    {
      title: "Net Worth",
      value: "₹12,78,460",
      change: "+8.3%",
      trend: "up",
      icon: IndianRupee,
      color: "emerald"
    },
    {
      title: "Total Balance",
      value: "₹4,52,300",
      change: "+2.1%",
      trend: "up",
      icon: CreditCard,
      color: "blue"
    },
    {
      title: "Monthly Savings",
      value: "₹34,500",
      change: "+12.5%",
      trend: "up",
      icon: PiggyBank,
      color: "violet"
    },
    {
      title: "Budget Used",
      value: "68%",
      change: "-5.2%",
      trend: "down",
      icon: Target,
      color: "orange"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        const isPositive = metric.trend === "up";
        
        return (
          <Card key={metric.title} className="bg-white/70 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl bg-${metric.color}-100`}>
                  <Icon className={`h-6 w-6 text-${metric.color}-600`} />
                </div>
                <Badge 
                  variant={isPositive ? "default" : "secondary"}
                  className={`${isPositive ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'} flex items-center gap-1`}
                >
                  {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {metric.change}
                </Badge>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">{metric.title}</p>
                <p className="text-2xl font-bold text-slate-800">{metric.value}</p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};
