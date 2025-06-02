
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Receipt, ArrowUpRight, ArrowDownLeft } from "lucide-react";

export const TransactionsSection = () => {
  const transactions = [
    {
      id: 1,
      description: "Spotify Premium",
      amount: "-$15.99",
      category: "Entertainment",
      date: "Today",
      type: "expense"
    },
    {
      id: 2,
      description: "Salary Deposit",
      amount: "+$3,200.00",
      category: "Income",
      date: "Yesterday",
      type: "income"
    },
    {
      id: 3,
      description: "Grocery Store",
      amount: "-$87.42",
      category: "Food",
      date: "2 days ago",
      type: "expense"
    },
    {
      id: 4,
      description: "Investment Return",
      amount: "+$124.50",
      category: "Investment",
      date: "3 days ago",
      type: "income"
    }
  ];

  return (
    <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Receipt className="h-5 w-5 text-emerald-600" />
          Recent Transactions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {transactions.map((transaction) => (
            <div key={transaction.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50/50 transition-colors">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${transaction.type === 'income' ? 'bg-emerald-100' : 'bg-red-100'}`}>
                  {transaction.type === 'income' ? 
                    <ArrowDownLeft className="h-4 w-4 text-emerald-600" /> : 
                    <ArrowUpRight className="h-4 w-4 text-red-600" />
                  }
                </div>
                <div>
                  <p className="font-semibold text-slate-800">{transaction.description}</p>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">
                      {transaction.category}
                    </Badge>
                    <span className="text-xs text-slate-500">{transaction.date}</span>
                  </div>
                </div>
              </div>
              <div className={`font-bold ${transaction.type === 'income' ? 'text-emerald-600' : 'text-red-600'}`}>
                {transaction.amount}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
