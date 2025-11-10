import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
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
import { ArrowLeft, QrCode, Send, Clock, CheckCircle2, XCircle, Copy, Check, Share2, HelpCircle } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { toast } from "sonner";
import { useApp } from "@/contexts/AppContext";

type PaymentRequest = {
  id: string;
  phoneNumber: string;
  amount: number;
  note: string;
  status: "pending" | "completed" | "rejected";
  date: string;
};

const Receive = () => {
  const navigate = useNavigate();
  const { isAccountLocked } = useApp();
  const [amount, setAmount] = useState("");
  const [qrData, setQrData] = useState("");
  const [paymentLink, setPaymentLink] = useState("");
  const [showLockedAlert, setShowLockedAlert] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isAccountLocked) {
      setShowLockedAlert(true);
    }
  }, [isAccountLocked]);
  
  // Para solicitud de pago
  const [requestPhone, setRequestPhone] = useState("");
  const [requestAmount, setRequestAmount] = useState("");
  const [requestNote, setRequestNote] = useState("");
  const [paymentRequests, setPaymentRequests] = useState<PaymentRequest[]>([
    {
      id: "1",
      phoneNumber: "8777-7777",
      amount: 25000,
      note: "Pago de almuerzo",
      status: "pending",
      date: new Date().toISOString(),
    },
    {
      id: "2",
      phoneNumber: "8666-6666",
      amount: 50000,
      note: "Compartido de gasolina",
      status: "completed",
      date: new Date(Date.now() - 86400000).toISOString(),
    },
  ]);

  // Datos simulados del usuario
  const userData = {
    name: "Usuario Davivienda",
    phone: "8888-8888",
    accountType: "SINPE Móvil",
  };

  const handleGenerateQR = () => {
    if (!amount || parseFloat(amount) <= 0) {
      toast.error("Por favor ingrese un monto válido");
      return;
    }

    const qrPayload = JSON.stringify({
      type: "SINPE_REQUEST",
      recipient: userData.phone,
      recipientName: userData.name,
      amount: parseFloat(amount),
      currency: "CRC",
      timestamp: new Date().toISOString(),
    });

    // Generar link de pago
    const encodedData = btoa(qrPayload);
    const link = `${window.location.origin}/pay?data=${encodeURIComponent(encodedData)}`;

    setQrData(qrPayload);
    setPaymentLink(link);
    setCopied(false);
    toast.success("Código QR y link generados exitosamente");
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(paymentLink);
      setCopied(true);
      toast.success("Link copiado al portapapeles");
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error("Error al copiar el link");
    }
  };

  const handleShareLink = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Solicitud de pago",
          text: `Por favor realiza un pago de ₡${parseFloat(amount).toLocaleString()} a ${userData.name}`,
          url: paymentLink,
        });
      } catch (error) {
        // Usuario canceló el compartir
      }
    } else {
      handleCopyLink();
    }
  };

  const handleRequestPayment = () => {
    if (!requestPhone || !requestAmount || parseFloat(requestAmount) <= 0) {
      toast.error("Por favor complete todos los campos requeridos");
      return;
    }

    const newRequest: PaymentRequest = {
      id: Date.now().toString(),
      phoneNumber: requestPhone,
      amount: parseFloat(requestAmount),
      note: requestNote,
      status: "pending",
      date: new Date().toISOString(),
    };

    setPaymentRequests([newRequest, ...paymentRequests]);
    setRequestPhone("");
    setRequestAmount("");
    setRequestNote("");
    toast.success("Solicitud de pago enviada exitosamente");
  };

  const getStatusIcon = (status: PaymentRequest["status"]) => {
    switch (status) {
      case "pending":
        return <Clock className="w-5 h-5 text-warning" />;
      case "completed":
        return <CheckCircle2 className="w-5 h-5 text-success" />;
      case "rejected":
        return <XCircle className="w-5 h-5 text-destructive" />;
    }
  };

  const getStatusText = (status: PaymentRequest["status"]) => {
    switch (status) {
      case "pending":
        return "Pendiente";
      case "completed":
        return "Completada";
      case "rejected":
        return "Rechazada";
    }
  };

  return (
    <div className="min-h-screen bg-secondary/30">
      {/* Header */}
      <div className="bg-gradient-primary text-primary-foreground px-6 pt-12 pb-8 rounded-b-3xl shadow-xl">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate("/dashboard")}
                className="text-primary-foreground hover:bg-white/10"
              >
                <ArrowLeft className="w-6 h-6" />
              </Button>
              <h1 className="text-2xl font-bold">Recibir Dinero</h1>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-white/10 rounded-full">
                  <HelpCircle className="w-5 h-5" />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Guía: Recibir dinero</DialogTitle>
                  <DialogDescription>
                    Aprende cómo recibir pagos de forma fácil y rápida
                  </DialogDescription>
                </DialogHeader>
                <ScrollArea className="h-[400px] pr-4">
                  <div className="space-y-4 text-sm">
                    <div>
                      <h3 className="font-semibold mb-2">Generar QR</h3>
                      <ol className="space-y-2 text-muted-foreground list-decimal list-inside">
                        <li>Ingresa el monto que deseas recibir</li>
                        <li>Presiona "Generar Código QR"</li>
                        <li>Comparte el QR con la persona que te pagará</li>
                        <li>Ella lo escaneará y el pago llegará automáticamente</li>
                      </ol>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-2">Link de Pago</h3>
                      <p className="text-muted-foreground mb-2">
                        Además del QR, se genera un link que puedes compartir:
                      </p>
                      <ul className="space-y-1 text-muted-foreground list-disc list-inside">
                        <li><strong>Copiar link:</strong> Copia el enlace al portapapeles</li>
                        <li><strong>Compartir:</strong> Envía por WhatsApp, email, etc.</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-2">Solicitar Pago</h3>
                      <ol className="space-y-2 text-muted-foreground list-decimal list-inside">
                        <li>Ve a la pestaña "Solicitar Pago"</li>
                        <li>Ingresa el número de teléfono del pagador</li>
                        <li>Escribe el monto que necesitas recibir</li>
                        <li>Opcionalmente agrega una nota descriptiva</li>
                        <li>Presiona "Solicitar Pago"</li>
                        <li>La persona recibirá la solicitud en su app</li>
                      </ol>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-2">Historial</h3>
                      <p className="text-muted-foreground">
                        En "Solicitar Pago" verás el historial de todas tus solicitudes con su estado: Pendiente, Completada o Rechazada.
                      </p>
                    </div>

                    <div className="bg-muted/50 p-3 rounded-lg">
                      <p className="font-semibold mb-2">💡 Consejos</p>
                      <ul className="space-y-1 text-muted-foreground text-xs list-disc list-inside">
                        <li>Verifica el monto antes de generar el QR</li>
                        <li>El QR y link son válidos por tiempo limitado</li>
                        <li>Usa la nota para especificar el concepto del pago</li>
                        <li>Guarda los comprobantes de pagos importantes</li>
                      </ul>
                    </div>
                  </div>
                </ScrollArea>
              </DialogContent>
            </Dialog>
          </div>
          <p className="text-primary-foreground/80 text-sm">
            Genera un código QR para solicitar un pago
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-8 max-w-md mx-auto space-y-6">
        <Tabs defaultValue="qr" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="qr">Generar QR</TabsTrigger>
            <TabsTrigger value="request">Solicitar Pago</TabsTrigger>
          </TabsList>

          <TabsContent value="qr" className="space-y-6 mt-6">
            <Card className="p-6 border-0 shadow-md">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="amount" className="text-base font-semibold">
                    Monto a recibir
                  </Label>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-2xl font-bold text-muted-foreground">
                      ₡
                    </span>
                    <Input
                      id="amount"
                      type="number"
                      placeholder="0.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="text-2xl font-bold border-0 border-b-2 border-input rounded-none px-2 focus-visible:ring-0 focus-visible:border-primary"
                    />
                  </div>
                </div>

                <Button onClick={handleGenerateQR} className="w-full" size="lg">
                  <QrCode className="w-5 h-5 mr-2" />
                  Generar Código QR
                </Button>
              </div>
            </Card>

            {qrData && (
              <Card className="p-6 border-0 shadow-md animate-fade-in">
                <div className="text-center space-y-4">
                  <h3 className="font-bold text-lg">Código QR Generado</h3>
                  <p className="text-sm text-muted-foreground">
                    Comparte este código para recibir el pago
                  </p>

                  <div className="bg-white p-6 rounded-lg inline-block">
                    <QRCodeSVG
                      value={qrData}
                      size={200}
                      level="H"
                      includeMargin={true}
                    />
                  </div>

                  <div className="bg-secondary/50 p-4 rounded-lg space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Monto:</span>
                      <span className="font-bold text-primary">
                        ₡{parseFloat(amount).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Cuenta:</span>
                      <span className="font-semibold">{userData.phone}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Beneficiario:</span>
                      <span className="font-semibold">{userData.name}</span>
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground">
                    El código QR contiene toda la información necesaria para
                    completar la transferencia automáticamente
                  </p>

                  {/* Link de pago */}
                  <div className="space-y-3 pt-4 border-t">
                    <Label className="text-sm font-semibold">Link de pago</Label>
                    <div className="bg-secondary/50 p-3 rounded-lg break-all text-xs text-muted-foreground font-mono">
                      {paymentLink}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleCopyLink}
                        className="w-full"
                      >
                        {copied ? (
                          <>
                            <Check className="w-4 h-4 mr-2" />
                            Copiado
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4 mr-2" />
                            Copiar link
                          </>
                        )}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleShareLink}
                        className="w-full"
                      >
                        <Share2 className="w-4 h-4 mr-2" />
                        Compartir
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="request" className="space-y-6 mt-6">
            <Card className="p-6 border-0 shadow-md">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="requestPhone" className="text-sm font-semibold">
                    Número de teléfono
                  </Label>
                  <Input
                    id="requestPhone"
                    type="tel"
                    placeholder="8888-8888"
                    value={requestPhone}
                    onChange={(e) => setRequestPhone(e.target.value)}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="requestAmount" className="text-sm font-semibold">
                    Monto a solicitar
                  </Label>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xl font-bold text-muted-foreground">₡</span>
                    <Input
                      id="requestAmount"
                      type="number"
                      placeholder="0.00"
                      value={requestAmount}
                      onChange={(e) => setRequestAmount(e.target.value)}
                      className="text-xl font-bold"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="requestNote" className="text-sm font-semibold">
                    Nota (opcional)
                  </Label>
                  <Textarea
                    id="requestNote"
                    placeholder="Descripción del pago"
                    value={requestNote}
                    onChange={(e) => setRequestNote(e.target.value)}
                    className="mt-2"
                    rows={3}
                  />
                </div>

                <Button onClick={handleRequestPayment} className="w-full" size="lg">
                  <Send className="w-5 h-5 mr-2" />
                  Solicitar Pago
                </Button>
              </div>
            </Card>

            {/* Historial de solicitudes */}
            {paymentRequests.length > 0 && (
              <div className="space-y-3">
                <h3 className="font-bold text-lg">Historial de Solicitudes</h3>
                {paymentRequests.map((request) => (
                  <Card key={request.id} className="p-4 border-0 shadow-md">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          {getStatusIcon(request.status)}
                          <span className="font-semibold">{request.phoneNumber}</span>
                        </div>
                        {request.note && (
                          <p className="text-sm text-muted-foreground mb-2">
                            {request.note}
                          </p>
                        )}
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>
                            {new Date(request.date).toLocaleDateString("es-CR", {
                              day: "2-digit",
                              month: "short",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                          <span className="font-semibold">{getStatusText(request.status)}</span>
                        </div>
                      </div>
                      <div className="text-right ml-4">
                        <p className="font-bold text-lg text-primary">
                          ₡{request.amount.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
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

export default Receive;
