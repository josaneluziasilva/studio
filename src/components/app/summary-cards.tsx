import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { ArrowDownLeft, ArrowUpRight, Wallet } from "lucide-react";

type SummaryCardsProps = {
  income: number;
  expense: number;
  balance: number;
};

export function SummaryCards({ income, expense, balance }: SummaryCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Entradas (Período)</CardTitle>
          <ArrowDownLeft className="h-5 w-5 text-success" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-success transition-colors duration-300">
            {formatCurrency(income)}
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Saídas (Período)</CardTitle>
          <ArrowUpRight className="h-5 w-5 text-destructive" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-destructive transition-colors duration-300">
            {formatCurrency(expense)}
          </div>
        </CardContent>
      </Card>
      <Card className="bg-primary/10 dark:bg-primary/20">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Saldo</CardTitle>
          <Wallet className="h-5 w-5 text-primary" />
        </CardHeader>
        <CardContent>
          <div
            className={`text-2xl font-bold transition-colors duration-300 ${
              balance >= 0 ? "text-foreground" : "text-destructive"
            }`}
          >
            {formatCurrency(balance)}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
