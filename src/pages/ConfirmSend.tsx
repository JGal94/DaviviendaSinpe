import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, User, DollarSign, MessageSquare } from "lucide-react";
import { toast } from "sonner";
import { useApp } from "@/contexts/AppContext";

const ConfirmSend = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { amount, phoneNumber, recipientName, note, isPaymentRequest, requestId } = location.state || {};
  const { balance, addTransaction, updatePaymentRequest } = useApp();

  if (!amount || !phoneNumber) {
    navigate("/send");
    return null;
  }

  const handleConfirm = () => {
    const sendAmount = parseFloat(amount);
    
    if (sendAmount > balance) {
      toast.error("Saldo insuficiente");
      return;
    }

    addTransaction({
      name: recipientName,
      type: "sent",
      amount: sendAmount,
      phoneNumber: phoneNumber,
    });

    // Mark payment request as completed if it was from a request
    if (isPaymentRequest && requestId) {
      updatePaymentRequest(requestId, "completed");
    }

    toast.success("Transferencia realizada con éxito");
    navigate("/receipt", {
      state: {
        amount,
        phoneNumber,
        recipientName,
        note,
      },
    });
  };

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
          <h1 className="text-2xl font-bold">Confirmar envío</h1>
        </div>
      </div>

      <div className="px-6 py-8 max-w-md mx-auto">
        {/* Resumen de transacción */}
        <Card className="p-6 border-0 shadow-lg mb-6">
          <div className="space-y-6">
            <div className="text-center pb-6 border-b">
              <p className="text-sm text-muted-foreground mb-2">
                Vas a enviar
              </p>
              <p className="text-4xl font-bold text-primary">
                ₡{parseFloat(amount).toLocaleString()}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Destinatario</p>
                  <p className="font-semibold">{recipientName}</p>
                  <p className="text-sm text-muted-foreground">{phoneNumber}</p>
                </div>
              </div>

              {note && (
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Nota</p>
                    <p className="font-medium">{note}</p>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <DollarSign className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Saldo después de la transacción</p>
                  <p className="font-semibold">
                    ₡{(balance - parseFloat(amount)).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Advertencia */}
        <Card className="p-4 border-0 bg-amber-50 dark:bg-amber-950/20 mb-6">
          <p className="text-sm text-amber-800 dark:text-amber-200">
            Por favor verifica que los datos sean correctos antes de confirmar. Esta acción no se puede deshacer.
          </p>
        </Card>

        {/* Botones */}
        <div className="space-y-3">
          <Button
            onClick={handleConfirm}
            className="w-full h-14 text-lg rounded-2xl shadow-lg hover:shadow-xl transition-all"
          >
            Confirmar envío
          </Button>
          <Button
            onClick={() => navigate(-1)}
            variant="outline"
            className="w-full h-14 text-lg rounded-2xl"
          >
            Cancelar
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmSend;
