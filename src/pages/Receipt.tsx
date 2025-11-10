import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle, Download, Share2, Home } from "lucide-react";
import { toast } from "sonner";

const Receipt = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const transactionData = location.state || {};

  const {
    amount = "0",
    phoneNumber = "",
    recipientName = "Destinatario",
    note = "",
    operator = "",
    type = "sent",
    date: rawDate,
    transactionId = Math.random().toString(36).substring(2, 11).toUpperCase(),
  } = transactionData;

  // Format date properly whether it comes as string or needs to be generated
  const date = rawDate 
    ? new Date(rawDate).toLocaleDateString("es-CR", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : new Date().toLocaleDateString("es-CR", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });

  const isRecharge = type === "recharge";
  const isReceived = type === "received";
  const title = isRecharge ? "¡Recarga exitosa!" : isReceived ? "¡Dinero recibido!" : "¡Transferencia exitosa!";
  const subtitle = isRecharge ? "Tu recarga ha sido procesada" : isReceived ? "Has recibido dinero" : "Tu dinero ha sido enviado";

  const handleDownload = () => {
    toast.success("Comprobante descargado");
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: "Comprobante SINPE",
          text: `Transferencia exitosa de ₡${parseFloat(amount).toLocaleString()} a ${recipientName}`,
        })
        .catch(() => {});
    } else {
      toast.success("Comprobante copiado al portapapeles");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-primary text-primary-foreground px-6 py-6 rounded-b-3xl shadow-xl">
        <div className="max-w-md mx-auto text-center">
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <CheckCircle className="w-12 h-12" />
            </div>
          </div>
          <h1 className="text-2xl font-bold mb-2">{title}</h1>
          <p className="text-primary-foreground/80 text-sm">
            {subtitle}
          </p>
        </div>
      </div>

      <div className="px-6 py-8 max-w-md mx-auto">
        {/* Comprobante Card */}
        <Card className="p-8 border-0 shadow-lg mb-6">
          <div className="text-center mb-8">
            <p className="text-sm text-muted-foreground mb-2">
              {isRecharge ? "Monto recargado" : isReceived ? "Monto recibido" : "Monto enviado"}
            </p>
            <p className={`text-4xl font-bold ${isReceived ? "text-success" : "text-primary"}`}>
              ₡{parseFloat(amount).toLocaleString()}
            </p>
          </div>

          <div className="space-y-4 border-t border-b py-6 mb-6">
            <div className="flex justify-between">
              <span className="text-muted-foreground">
                {isRecharge ? "Concepto" : isReceived ? "Remitente" : "Destinatario"}
              </span>
              <span className="font-semibold">{recipientName}</span>
            </div>
            {operator && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Operadora</span>
                <span className="font-semibold">{operator}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-muted-foreground">Teléfono</span>
              <span className="font-semibold">{phoneNumber}</span>
            </div>
            {note && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Nota</span>
                <span className="font-semibold">{note}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-muted-foreground">Fecha</span>
              <span className="font-semibold text-sm">{date}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">No. Transacción</span>
              <span className="font-semibold font-mono text-sm">
                {transactionId}
              </span>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1 h-12 rounded-2xl"
              onClick={handleDownload}
            >
              <Download className="w-4 h-4 mr-2" />
              Descargar
            </Button>
            <Button
              variant="outline"
              className="flex-1 h-12 rounded-2xl"
              onClick={handleShare}
            >
              <Share2 className="w-4 h-4 mr-2" />
              Compartir
            </Button>
          </div>
        </Card>

        {/* Botones de acción */}
        <div className="space-y-3">
          <Button
            onClick={() => navigate("/dashboard")}
            className="w-full h-14 text-lg rounded-2xl shadow-lg"
          >
            <Home className="w-5 h-5 mr-2" />
            Volver al inicio
          </Button>
          <Button
            onClick={() => navigate(isRecharge ? "/recharge" : "/send")}
            variant="outline"
            className="w-full h-14 text-lg rounded-2xl"
          >
            {isRecharge ? "Hacer otra recarga" : "Hacer otra transferencia"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Receipt;
