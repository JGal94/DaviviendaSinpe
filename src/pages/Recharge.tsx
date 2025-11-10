import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ArrowLeft, Smartphone, HelpCircle } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "@/contexts/AppContext";
import kolbiLogo from "@/assets/kolbi-logo.png";
import claroLogo from "@/assets/claro-logo.png";
import libertyLogo from "@/assets/liberty-logo.png";
import tigoLogo from "@/assets/tigo-logo.png";

const Recharge = () => {
  const navigate = useNavigate();
  const { addTransaction, balance, isAccountLocked } = useApp();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [selectedOperator, setSelectedOperator] = useState("");
  const [showLockedAlert, setShowLockedAlert] = useState(false);

  useEffect(() => {
    if (isAccountLocked) {
      setShowLockedAlert(true);
    }
  }, [isAccountLocked]);

  const operators = [
    { id: "kolbi", name: "Kolbi", logo: kolbiLogo },
    { id: "claro", name: "Claro", logo: claroLogo },
    { id: "liberty", name: "Liberty", logo: libertyLogo },
    { id: "tigo", name: "Tigo", logo: tigoLogo },
  ];

  const amounts = [1000, 2000, 5000, 10000, 15000, 20000];

  const handleRecharge = () => {
    if (!selectedOperator || !phoneNumber || !amount) {
      toast.error("Por favor complete todos los campos");
      return;
    }

    const rechargeAmount = parseInt(amount);
    
    if (rechargeAmount > balance) {
      toast.error("Saldo insuficiente");
      return;
    }

    if (phoneNumber.length !== 8) {
      toast.error("El número debe tener 8 dígitos");
      return;
    }

    const operatorName = operators.find((op) => op.id === selectedOperator)?.name || "";
    
    addTransaction({
      name: `Recarga ${operatorName}`,
      type: "recharge",
      amount: rechargeAmount,
      phoneNumber,
      operator: operatorName,
    });
    
    toast.success("Recarga procesada exitosamente");
    navigate("/receipt", {
      state: {
        amount: rechargeAmount,
        phoneNumber,
        recipientName: `Recarga ${operatorName}`,
        operator: operatorName,
        type: "recharge",
      },
    });
  };

  return (
    <div className="min-h-screen bg-secondary/30">
      {/* Header */}
      <div className="bg-gradient-primary text-primary-foreground px-6 py-6 rounded-b-3xl shadow-xl">
        <div className="max-w-md mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/dashboard")}
              className="text-primary-foreground hover:bg-white/10 rounded-full"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-2xl font-bold">Recargas telefónicas</h1>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-white/10 rounded-full">
                <HelpCircle className="w-5 h-5" />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Guía: Recargas telefónicas</DialogTitle>
                <DialogDescription>
                  Aprende cómo recargar tu teléfono o el de otros
                </DialogDescription>
              </DialogHeader>
              <ScrollArea className="h-[400px] pr-4">
                <div className="space-y-4 text-sm">
                  <div>
                    <h3 className="font-semibold mb-2">Cómo recargar</h3>
                    <ol className="space-y-2 text-muted-foreground list-decimal list-inside">
                      <li>Selecciona la operadora (Kolbi, Claro, Tigo o Liberty)</li>
                      <li>Ingresa el número de teléfono (8 dígitos)</li>
                      <li>Elige un monto predefinido o ingresa uno personalizado</li>
                      <li>Revisa el resumen de la recarga</li>
                      <li>Presiona "Recargar" y confirma con tu PIN</li>
                    </ol>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Montos disponibles</h3>
                    <p className="text-muted-foreground mb-2">
                      Puedes elegir entre montos rápidos:
                    </p>
                    <ul className="grid grid-cols-2 gap-2 text-muted-foreground">
                      <li>• ₡1,000</li>
                      <li>• ₡2,000</li>
                      <li>• ₡5,000</li>
                      <li>• ₡10,000</li>
                      <li>• ₡15,000</li>
                      <li>• ₡20,000</li>
                    </ul>
                    <p className="text-muted-foreground mt-2">
                      O ingresar un monto personalizado en el campo de texto.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Operadoras disponibles</h3>
                    <ul className="space-y-1 text-muted-foreground list-disc list-inside">
                      <li><strong>Kolbi:</strong> ICE Costa Rica</li>
                      <li><strong>Claro:</strong> Claro Costa Rica</li>
                      <li><strong>Liberty:</strong> Liberty (antes Movistar)</li>
                      <li><strong>Tigo:</strong> Tigo Costa Rica</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Resumen de recarga</h3>
                    <p className="text-muted-foreground">
                      Antes de confirmar, verás un resumen con la operadora, número y monto. Verifica que todo esté correcto antes de proceder.
                    </p>
                  </div>

                  <div className="bg-muted/50 p-3 rounded-lg">
                    <p className="font-semibold mb-2">💡 Consejos</p>
                    <ul className="space-y-1 text-muted-foreground text-xs list-disc list-inside">
                      <li>Verifica el número y operadora antes de recargar</li>
                      <li>Las recargas son instantáneas</li>
                      <li>Asegúrate de tener saldo suficiente</li>
                      <li>Guarda el comprobante para futuras referencias</li>
                      <li>Puedes recargar tu propio número o el de otros</li>
                    </ul>
                  </div>
                </div>
              </ScrollArea>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="px-6 py-8 max-w-md mx-auto">
        {/* Operator Selection */}
        <div className="mb-6">
          <Label className="mb-3 block">Selecciona la operadora</Label>
          <div className="grid grid-cols-3 gap-3">
            {operators.map((operator) => (
              <Card
                key={operator.id}
                className={`p-4 cursor-pointer transition-all text-center hover:shadow-lg ${
                  selectedOperator === operator.id
                    ? "border-2 border-primary shadow-md"
                    : "border-0"
                }`}
                onClick={() => setSelectedOperator(operator.id)}
              >
                <img
                  src={operator.logo}
                  alt={operator.name}
                  className="w-16 h-16 object-contain mx-auto mb-2"
                />
                <p className="font-semibold text-sm">{operator.name}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Phone Number */}
        <div className="mb-6">
          <Label htmlFor="phone" className="mb-2 block">
            Número de teléfono
          </Label>
          <div className="relative">
            <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              id="phone"
              type="tel"
              placeholder="8888-8888"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="pl-10"
              maxLength={8}
            />
          </div>
        </div>

        {/* Amount Selection */}
        <div className="mb-8">
          <Label className="mb-3 block">Monto de recarga</Label>
          <div className="grid grid-cols-3 gap-3 mb-4">
            {amounts.map((amt) => (
              <Card
                key={amt}
                className={`p-3 cursor-pointer transition-all text-center hover:shadow-lg ${
                  amount === amt.toString()
                    ? "border-2 border-primary shadow-md bg-primary/5"
                    : "border-0"
                }`}
                onClick={() => setAmount(amt.toString())}
              >
                <p className="font-bold">₡{amt.toLocaleString()}</p>
              </Card>
            ))}
          </div>
          
          <Label htmlFor="custom-amount" className="mb-2 block text-sm">
            O ingresa un monto personalizado
          </Label>
          <Input
            id="custom-amount"
            type="number"
            placeholder="Monto personalizado"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        {/* Summary */}
        {selectedOperator && phoneNumber && amount && (
          <Card className="p-4 mb-6 bg-secondary/50 border-0">
            <h3 className="font-semibold mb-2">Resumen</h3>
            <div className="space-y-1 text-sm">
              <p className="flex justify-between">
                <span className="text-muted-foreground">Operadora:</span>
                <span className="font-medium">
                  {operators.find((op) => op.id === selectedOperator)?.name}
                </span>
              </p>
              <p className="flex justify-between">
                <span className="text-muted-foreground">Teléfono:</span>
                <span className="font-medium">{phoneNumber}</span>
              </p>
              <p className="flex justify-between">
                <span className="text-muted-foreground">Monto:</span>
                <span className="font-medium">₡{parseInt(amount).toLocaleString()}</span>
              </p>
            </div>
          </Card>
        )}

        {/* Action Button */}
        <Button
          className="w-full"
          size="lg"
          onClick={handleRecharge}
          disabled={!selectedOperator || !phoneNumber || !amount}
        >
          Recargar
        </Button>
      </div>

      {/* Locked Account Alert */}
      <AlertDialog open={showLockedAlert} onOpenChange={(open) => {
        setShowLockedAlert(open);
        if (!open) navigate("/dashboard");
      }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cuenta bloqueada</AlertDialogTitle>
            <AlertDialogDescription>
              Para desbloquear la cuenta debes ponerte en contacto con el banco
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => navigate("/dashboard")}>Aceptar</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Recharge;
