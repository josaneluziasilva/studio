import type { Transaction } from "@/lib/types";
import { Landmark } from "lucide-react";
import { AddTransactionDialog } from "./add-transaction-dialog";

type AppHeaderProps = {
  addTransaction: (transaction: Omit<Transaction, "id">) => void;
};

export function AppHeader({ addTransaction }: AppHeaderProps) {
  return (
    <header className="border-b bg-card">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          <Landmark className="h-7 w-7 text-primary" />
          <h1 className="font-headline text-xl font-bold tracking-tight text-foreground md:text-2xl">
            Financial Flow
          </h1>
        </div>
        <AddTransactionDialog addTransaction={addTransaction} />
      </div>
    </header>
  );
}
