import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, ArrowUpRight, ArrowDownLeft, Smartphone } from "lucide-react";
import { useApp } from "@/contexts/AppContext";

const History = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<"all" | "sent" | "received" | "recharge">("all");
  const { transactions } = useApp();

  const filteredTransactions = transactions.filter((t) => {
    if (filter === "all") return true;
    return t.type === filter;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-primary text-primary-foreground px-6 py-6 rounded-b-3xl shadow-xl">
        <div className="max-w-md mx-auto flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="text-primary-foreground hover:bg-white/10 rounded-full"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-2xl font-bold">Historial</h1>
        </div>
      </div>

      <div className="px-6 py-8 max-w-md mx-auto">
        {/* Filtros */}
        <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
          <Button
            variant={filter === "all" ? "default" : "outline"}
            onClick={() => setFilter("all")}
            className="rounded-full whitespace-nowrap"
          >
            Todos
          </Button>
          <Button
            variant={filter === "sent" ? "default" : "outline"}
            onClick={() => setFilter("sent")}
            className="rounded-full whitespace-nowrap"
          >
            Enviados
          </Button>
          <Button
            variant={filter === "received" ? "default" : "outline"}
            onClick={() => setFilter("received")}
            className="rounded-full whitespace-nowrap"
          >
            Recibidos
          </Button>
          <Button
            variant={filter === "recharge" ? "default" : "outline"}
            onClick={() => setFilter("recharge")}
            className="rounded-full whitespace-nowrap"
          >
            Recargas
          </Button>
        </div>

        {/* Lista de transacciones */}
        {filteredTransactions.length > 0 ? (
          <div className="space-y-4">
            {filteredTransactions.map((transaction) => (
              <Card
                key={transaction.id}
                className="p-4 border-0 shadow-md hover:shadow-lg transition-all cursor-pointer"
                onClick={() => {
                  navigate("/receipt", {
                    state: {
                      amount: transaction.amount,
                      phoneNumber: transaction.phoneNumber || "",
                      recipientName: transaction.name,
                      operator: transaction.operator || "",
                      type: transaction.type,
                      date: transaction.date,
                    },
                  });
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        transaction.type === "received"
                          ? "bg-success/10"
                          : transaction.type === "recharge"
                          ? "bg-accent/10"
                          : "bg-primary/10"
                      }`}
                    >
                      {transaction.type === "received" ? (
                        <ArrowDownLeft className="w-6 h-6 text-success" />
                      ) : transaction.type === "recharge" ? (
                        <Smartphone className="w-6 h-6 text-accent-foreground" strokeWidth={2.5} />
                      ) : (
                        <ArrowUpRight className="w-6 h-6 text-primary" />
                      )}
                    </div>
                    <div>
                      <p className="font-semibold">{transaction.name}</p>
                      {transaction.phoneNumber && (
                        <p className="text-sm text-muted-foreground">
                          Tel: {transaction.phoneNumber}
                        </p>
                      )}
                      <p className="text-sm text-muted-foreground">
                        {new Date(transaction.date).toLocaleString("es-CR", {
                          day: "numeric",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                      <p className="text-xs text-success mt-1">✓ Completada</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className={`text-lg font-bold ${
                        transaction.type === "received" ? "text-success" : "text-primary"
                      }`}
                    >
                      {transaction.type === "received" ? "+" : "-"}₡
                      {transaction.amount.toLocaleString()}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-8 text-center border-0 shadow-md">
            <p className="text-muted-foreground">No hay transacciones</p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default History;
