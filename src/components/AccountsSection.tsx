
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Wallet, TrendingUp } from "lucide-react";

export const AccountsSection = () => {
  const accounts = [
    {
      name: "Chase Checking",
      type: "Checking",
      balance: "$12,450.30",
      change: "+$230",
      icon: Wallet,
      color: "blue"
    },
    {
      name: "Savings Account",
      type: "Savings",
      balance: "$25,680.75",
      change: "+$450",
      icon: CreditCard,
      color: "emerald"
    },
    {
      name: "Investment Account",
      type: "Investment",
      balance: "$89,715.50",
      change: "+$2,340",
      icon: TrendingUp,
      color: "violet"
    }
  ];

  return (
    <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Wallet className="h-5 w-5 text-emerald-600" />
          Accounts Overview
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {accounts.map((account) => {
            const Icon = account.icon;
            return (
              <div key={account.name} className="flex items-center justify-between p-4 rounded-xl bg-slate-50/50 hover:bg-slate-100/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg bg-${account.color}-100`}>
                    <Icon className={`h-4 w-4 text-${account.color}-600`} />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">{account.name}</p>
                    <p className="text-sm text-slate-600">{account.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-800">{account.balance}</p>
                  <Badge className="bg-emerald-100 text-emerald-700">
                    {account.change}
                  </Badge>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};
