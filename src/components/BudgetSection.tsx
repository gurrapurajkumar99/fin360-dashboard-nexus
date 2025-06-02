
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Target } from "lucide-react";

export const BudgetSection = () => {
  const budgetCategories = [
    {
      category: "Food & Dining",
      spent: 380,
      budget: 500,
      color: "emerald"
    },
    {
      category: "Transportation",
      spent: 120,
      budget: 200,
      color: "blue"
    },
    {
      category: "Entertainment",
      spent: 95,
      budget: 150,
      color: "violet"
    },
    {
      category: "Shopping",
      spent: 240,
      budget: 300,
      color: "orange"
    }
  ];

  return (
    <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Target className="h-5 w-5 text-emerald-600" />
          Budget Tracking
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {budgetCategories.map((item) => {
            const percentage = (item.spent / item.budget) * 100;
            const isOverBudget = percentage > 90;
            
            return (
              <div key={item.category} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-slate-700">{item.category}</span>
                  <span className={`text-sm font-semibold ${isOverBudget ? 'text-red-600' : 'text-slate-600'}`}>
                    ${item.spent} / ${item.budget}
                  </span>
                </div>
                <Progress 
                  value={percentage} 
                  className={`h-3 ${isOverBudget ? 'bg-red-100' : 'bg-slate-100'}`}
                />
                <div className="flex justify-between text-xs text-slate-500">
                  <span>{percentage.toFixed(0)}% used</span>
                  <span>${item.budget - item.spent} remaining</span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};
