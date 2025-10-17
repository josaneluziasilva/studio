"use client";

import { useState, useMemo } from "react";
import type { DateRange } from "react-day-picker";
import { addDays, subDays } from "date-fns";

import type { Transaction } from "@/lib/types";
import { AppHeader } from "@/components/app/header";
import { SummaryCards } from "@/components/app/summary-cards";
import { DateRangePicker } from "@/components/app/date-range-picker";
import { TransactionsTable } from "@/components/app/transactions-table";

// Mock data
const MOCK_TRANSACTIONS: Transaction[] = [
  { id: '1', date: subDays(new Date(), 2), description: 'Salário', amount: 5000, type: 'income' },
  { id: '2', date: subDays(new Date(), 5), description: 'Aluguel', amount: 1500, type: 'expense' },
  { id: '3', date: subDays(new Date(), 10), description: 'Supermercado', amount: 450, type: 'expense' },
  { id: '4', date: new Date(), description: 'Venda de item online', amount: 200, type: 'income' },
  { id: '5', date: subDays(new Date(), 1), description: 'Conta de luz', amount: 120, type: 'expense' },
  { id: '6', date: subDays(new Date(), 20), description: 'Freelance', amount: 800, type: 'income' },
  { id: '7', date: subDays(new Date(), 35), description: 'Internet', amount: 100, type: 'expense' },
];

export default function Home() {
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [date, setDate] = useState<DateRange | undefined>({
    from: subDays(new Date(), 30),
    to: addDays(new Date(), 1),
  });

  const addTransaction = (transaction: Omit<Transaction, "id">) => {
    setTransactions((prev) => [
      { ...transaction, id: crypto.randomUUID() },
      ...prev,
    ].sort((a, b) => b.date.getTime() - a.date.getTime()));
  };

  const filteredTransactions = useMemo(() => {
    if (!date?.from || !date?.to) return transactions;
    return transactions.filter(
      (t) => t.date >= date.from! && t.date <= date.to!
    );
  }, [transactions, date]);

  const { totalIncome, totalExpenses, balance } = useMemo(() => {
    return filteredTransactions.reduce(
      (acc, transaction) => {
        if (transaction.type === "income") {
          acc.totalIncome += transaction.amount;
        } else {
          acc.totalExpenses += transaction.amount;
        }
        acc.balance = acc.totalIncome - acc.totalExpenses;
        return acc;
      },
      { totalIncome: 0, totalExpenses: 0, balance: 0 }
    );
  }, [filteredTransactions]);

  return (
    <div className="min-h-screen w-full">
      <AppHeader addTransaction={addTransaction} />
      <main className="container mx-auto px-4 py-8 md:px-6 lg:px-8">
        <div className="flex flex-col gap-8">
          <SummaryCards
            income={totalIncome}
            expense={totalExpenses}
            balance={balance}
          />
          <div className="flex flex-col gap-4 rounded-lg border bg-card p-4 shadow-sm md:flex-row md:items-center md:justify-between">
            <h2 className="text-lg font-semibold text-card-foreground">
              Transações
            </h2>
            <DateRangePicker date={date} setDate={setDate} className="w-full md:w-auto" />
          </div>
          <TransactionsTable transactions={filteredTransactions} />
        </div>
      </main>
    </div>
  );
}
