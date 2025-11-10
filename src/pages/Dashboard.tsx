import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { ArrowUpRight, ArrowDownLeft, History, Users, Settings, Eye, EyeOff, Send, Wallet, Smartphone, Lock } from "lucide-react";
import daviviendaLogo from "@/assets/davivienda-logo-main.png";
import { useApp } from "@/contexts/AppContext";
import { SupportChat } from "@/components/SupportChat";

const Dashboard = () => {
  const [showBalance, setShowBalance] = useState(true);
  const [showLockedAlert, setShowLockedAlert] = useState(false);
  const navigate = useNavigate();
  const { balance, transactions, isAccountLocked } = useApp();

  const handleLockedAction = () => {
    setShowLockedAlert(true);
  };
  
  const recentTransactions = transactions.slice(0, 3);
  return <div className="min-h-screen bg-secondary/30">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 max-w-md mx-auto">
        <div className="bg-card px-4 py-3 rounded-xl shadow-md flex items-center justify-between">
          <img src={daviviendaLogo} alt="Davivienda" className="h-12 object-contain" />
          <Button variant="ghost" size="icon" className="hover:bg-accent" onClick={() => navigate("/settings")}>
            <Settings className="w-6 h-6" />
          </Button>
        </div>
      </div>

      {/* Balance Card */}
      <div className="px-6 max-w-md mx-auto mb-6">
        <Card className="p-6 bg-gradient-primary text-primary-foreground border-0 shadow-lg relative">
          <p className="text-sm text-primary-foreground/80 mb-2">
            Saldo disponible
          </p>
          <div className="flex items-center gap-3">
            <h1 className="text-4xl font-bold transition-all duration-300 ease-in-out">
              {showBalance ? `₡${balance.toLocaleString()}` : "₡•••••"}
            </h1>
            {isAccountLocked && (
              <Lock className="w-6 h-6 text-primary-foreground" />
            )}
          </div>
          <button onClick={() => setShowBalance(!showBalance)} className="absolute top-6 right-6 hover:bg-white/10 p-2 rounded-full transition-colors">
            {showBalance ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </Card>
      </div>

      {/* Action Cards */}
      <div className="px-6 max-w-md mx-auto">
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card 
            className={`p-6 cursor-pointer hover:shadow-lg transition-all bg-card border-0 shadow-md ${isAccountLocked ? 'opacity-50' : ''}`}
            onClick={isAccountLocked ? handleLockedAction : () => navigate("/send")}
          >
            <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mb-3">
              <Send className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold">Enviar</h3>
            <p className="text-xs text-muted-foreground mt-1">Transferir dinero y realizar pagos</p>
          </Card>

          <Card 
            className={`p-6 cursor-pointer hover:shadow-lg transition-all bg-card border-0 shadow-md ${isAccountLocked ? 'opacity-50' : ''}`}
            onClick={isAccountLocked ? handleLockedAction : () => navigate("/receive")}
          >
            <div className="bg-success/10 w-12 h-12 rounded-full flex items-center justify-center mb-3">
              <Wallet className="w-6 h-6 text-success" />
            </div>
            <h3 className="font-semibold">Recibir</h3>
            <p className="text-xs text-muted-foreground mt-1">Generar QR y solicitar pagos</p>
          </Card>
        </div>

        <div className="mb-8">
          <Card 
            className={`p-6 cursor-pointer hover:shadow-lg transition-all bg-card border-0 shadow-md ${isAccountLocked ? 'opacity-50' : ''}`}
            onClick={isAccountLocked ? handleLockedAction : () => navigate("/recharge")}
          >
            <div className="flex items-center gap-4">
              <div className="bg-accent w-12 h-12 rounded-full flex items-center justify-center">
                <Smartphone className="w-6 h-6 text-accent-foreground" />
              </div>
              <div>
                <h3 className="font-semibold">Recargas telefónicas</h3>
                <p className="text-xs text-muted-foreground mt-1">Recarga tu celular o el de otros</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
          <Button variant="outline" className="rounded-full whitespace-nowrap border-2 hover:border-primary hover:text-primary transition-all" onClick={() => navigate("/history")}>
            <History className="w-4 h-4 mr-2" />
            Historial
          </Button>
          <Button variant="outline" className="rounded-full whitespace-nowrap border-2 hover:border-primary hover:text-primary transition-all" onClick={() => navigate("/contacts")}>
            <Users className="w-4 h-4 mr-2" />
            Contactos
          </Button>
        </div>

        {/* Recent Transactions */}
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-4">Actividad reciente</h2>
          {recentTransactions.length > 0 ? (
            <Card className="border-0 shadow-md overflow-hidden">
              <div className="divide-y">
                {recentTransactions.map(transaction => (
                  <div 
                    key={transaction.id} 
                    className="p-4 hover:bg-secondary/50 transition-colors cursor-pointer" 
                    onClick={() => navigate("/history")}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          transaction.type === "received" ? "bg-success/10" : "bg-primary/10"
                        }`}>
                          {transaction.type === "received" ? (
                            <ArrowDownLeft className="w-5 h-5 text-success" />
                          ) : (
                            <ArrowUpRight className="w-5 h-5 text-primary" />
                          )}
                        </div>
                        <div>
                          <p className="font-semibold">{transaction.name}</p>
                          {transaction.phoneNumber && (
                            <p className="text-xs text-muted-foreground">
                              Tel: {transaction.phoneNumber}
                            </p>
                          )}
                          <p className="text-xs text-muted-foreground">
                            {transaction.date}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold ${
                          transaction.type === "received" ? "text-success" : "text-primary"
                        }`}>
                          {transaction.type === "received" ? "+" : "-"}₡
                          {transaction.amount.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ) : (
            <Card className="p-8 text-center border-0 shadow-md">
              <p className="text-muted-foreground">No hay transacciones recientes</p>
            </Card>
          )}
        </div>
      </div>

      {/* Locked Account Alert */}
      <AlertDialog open={showLockedAlert} onOpenChange={setShowLockedAlert}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cuenta bloqueada</AlertDialogTitle>
            <AlertDialogDescription>
              Para desbloquear la cuenta debes ponerte en contacto con el banco
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction>Aceptar</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Support Chat */}
      <SupportChat />
    </div>;
};
export default Dashboard;