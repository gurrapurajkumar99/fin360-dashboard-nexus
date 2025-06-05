
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, IndianRupee } from "lucide-react";

export const InvestmentsSection = () => {
  const investments = [
    {
      symbol: "AAPL",
      name: "Apple Inc.",
      value: "₹15,24,050",
      change: "+2.34%",
      changeAmount: "+₹34,520",
      trend: "up"
    },
    {
      symbol: "MSFT",
      name: "Microsoft Corp.",
      value: "₹12,68,030",
      change: "+1.85%",
      changeAmount: "+₹23,080",
      trend: "up"
    },
    {
      symbol: "TSLA",
      name: "Tesla Inc.",
      value: "₹8,45,075",
      change: "-0.95%",
      changeAmount: "-₹8,120",
      trend: "down"
    },
    {
      symbol: "SPY",
      name: "S&P 500 ETF",
      value: "₹25,34,020",
      change: "+1.12%",
      changeAmount: "+₹28,145",
      trend: "up"
    }
  ];

  return (
    <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-emerald-600" />
          Investment Portfolio
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {investments.map((investment) => {
            const isPositive = investment.trend === "up";
            
            return (
              <div key={investment.symbol} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm ${isPositive ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                    {investment.symbol.slice(0, 2)}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">{investment.symbol}</p>
                    <p className="text-sm text-slate-600">{investment.name}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-800 flex items-center">
                    {investment.value}
                  </p>
                  <div className="flex items-center gap-1">
                    <Badge 
                      variant={isPositive ? "default" : "secondary"}
                      className={`${isPositive ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'} flex items-center gap-1`}
                    >
                      {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                      {investment.change}
                    </Badge>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};
