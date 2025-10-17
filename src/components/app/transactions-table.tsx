import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableCaption,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { Transaction } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

type TransactionsTableProps = {
  transactions: Transaction[];
};

export function TransactionsTable({ transactions }: TransactionsTableProps) {
  return (
    <div className="rounded-lg border bg-card shadow-sm">
      <Table>
        {transactions.length === 0 && (
          <TableCaption>Nenhuma transação encontrada para o período selecionado.</TableCaption>
        )}
        <TableHeader>
          <TableRow>
            <TableHead className="w-[150px]">Data</TableHead>
            <TableHead>Descrição</TableHead>
            <TableHead className="w-[120px] text-center">Tipo</TableHead>
            <TableHead className="w-[180px] text-right">Valor</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((transaction) => (
            <TableRow key={transaction.id}>
              <TableCell className="font-medium">
                {format(transaction.date, "dd/MM/yyyy", { locale: ptBR })}
              </TableCell>
              <TableCell>{transaction.description}</TableCell>
              <TableCell className="text-center">
                <Badge variant={transaction.type === 'income' ? 'default' : 'destructive'}
                  className={transaction.type === 'income' ? 'bg-success hover:bg-success/80' : ''}
                >
                  {transaction.type === 'income' ? 'Entrada' : 'Saída'}
                </Badge>
              </TableCell>
              <TableCell
                className={`text-right font-semibold ${
                  transaction.type === "income"
                    ? "text-success"
                    : "text-destructive"
                }`}
              >
                {transaction.type === "expense" && "- "}
                {formatCurrency(transaction.amount)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
