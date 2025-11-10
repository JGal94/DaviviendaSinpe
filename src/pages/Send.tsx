import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import { ArrowLeft, User, QrCode, Clock, CheckCircle2, XCircle, Ban, HelpCircle } from "lucide-react";
import QrScanner from "react-qr-scanner";
import { toast } from "sonner";
import { useApp } from "@/contexts/AppContext";

const Send = () => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [scanning, setScanning] = useState(false);
  const [showLockedAlert, setShowLockedAlert] = useState(false);
  const navigate = useNavigate();
  const { balance, contacts, isAccountLocked, paymentRequests, blockedNumbers, updatePaymentRequest, addBlockedNumber } = useApp();

  useEffect(() => {
    if (isAccountLocked) {
      setShowLockedAlert(true);
    }
  }, [isAccountLocked]);

  const frequentContacts = contacts.slice(0, 3).map((c) => ({
    id: c.id,
    name: c.name,
    phone: c.phoneNumber,
    avatar: c.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2),
  }));

  const handleSend = () => {
    if (phoneNumber && amount) {
      navigate("/confirm-send", {
        state: {
          amount,
          phoneNumber,
          recipientName: frequentContacts.find((c) => c.phone === phoneNumber)?.name || "Destinatario",
          note,
        },
      });
    }
  };

  const handleScan = (data: any) => {
    if (data) {
      try {
        const parsed = JSON.parse(data.text);
        if (parsed.type === "SINPE_REQUEST") {
          setPhoneNumber(parsed.recipient);
          setAmount(parsed.amount.toString());
          setScanning(false);
          toast.success(
            `Datos cargados: ${parsed.recipientName} - ₡${parsed.amount.toLocaleString()}`
          );
        }
      } catch (error) {
        toast.error("Código QR no válido");
      }
    }
  };

  const handleError = (error: any) => {
    console.error(error);
    toast.error("Error al acceder a la cámara");
  };

  const handlePayRequest = (requestId: number) => {
    const request = paymentRequests.find((r) => r.id === requestId);
    if (request) {
      navigate("/confirm-send", {
        state: {
          amount: request.amount.toString(),
          phoneNumber: request.phone,
          recipientName: request.name,
          note: request.note,
          isPaymentRequest: true,
          requestId,
        },
      });
    }
  };

  const handleRejectRequest = (requestId: number) => {
    updatePaymentRequest(requestId, "rejected");
    toast.success("Solicitud rechazada");
  };

  const handleBlockNumber = (phone: string) => {
    addBlockedNumber(phone);
    toast.success(`Número ${phone} bloqueado`);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case "completed":
        return <CheckCircle2 className="w-4 h-4 text-green-500" />;
      case "rejected":
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "pending":
        return "Pendiente";
      case "completed":
        return "Pagado";
      case "rejected":
        return "Rechazado";
      default:
        return "";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-primary text-primary-foreground px-6 py-6 rounded-b-3xl shadow-xl">
        <div className="max-w-md mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate(-1)}
              className="text-primary-foreground hover:bg-white/10 rounded-full"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-2xl font-bold">Enviar dinero</h1>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-white/10 rounded-full">
                <HelpCircle className="w-5 h-5" />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Guía: Enviar dinero</DialogTitle>
                <DialogDescription>
                  Aprende cómo enviar dinero de forma rápida y segura
                </DialogDescription>
              </DialogHeader>
              <ScrollArea className="h-[400px] pr-4">
                <div className="space-y-4 text-sm">
                  <div>
                    <h3 className="font-semibold mb-2">Envío Manual</h3>
                    <ol className="space-y-2 text-muted-foreground list-decimal list-inside">
                      <li>Ingresa el número de teléfono del destinatario (8 dígitos)</li>
                      <li>Escribe el monto que deseas enviar</li>
                      <li>Opcionalmente agrega una nota descriptiva</li>
                      <li>Presiona "Enviar" y confirma con tu PIN</li>
                    </ol>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Contactos Frecuentes</h3>
                    <p className="text-muted-foreground">
                      Tus contactos más usados aparecen en la parte superior. Toca uno para autocompletar el número de teléfono.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Escanear QR</h3>
                    <ol className="space-y-2 text-muted-foreground list-decimal list-inside">
                      <li>Presiona "Escanear código QR"</li>
                      <li>Permite el acceso a la cámara</li>
                      <li>Apunta al código QR del destinatario</li>
                      <li>Los datos se completarán automáticamente</li>
                    </ol>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Solicitudes de Pago</h3>
                    <p className="text-muted-foreground mb-2">
                      En la pestaña "Solicitudes" verás las peticiones de pago que te han enviado.
                    </p>
                    <ul className="space-y-1 text-muted-foreground list-disc list-inside">
                      <li><strong>Pagar:</strong> Procesa la solicitud inmediatamente</li>
                      <li><strong>Rechazar:</strong> Declina el pago (ícono X)</li>
                      <li><strong>Bloquear:</strong> Rechaza y bloquea al remitente (ícono prohibido)</li>
                    </ul>
                  </div>

                  <div className="bg-muted/50 p-3 rounded-lg">
                    <p className="font-semibold mb-2">💡 Consejos</p>
                    <ul className="space-y-1 text-muted-foreground text-xs list-disc list-inside">
                      <li>Verifica el número antes de enviar</li>
                      <li>Confirma el monto dos veces</li>
                      <li>Guarda los comprobantes importantes</li>
                      <li>No compartas tu PIN con nadie</li>
                    </ul>
                  </div>
                </div>
              </ScrollArea>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="px-6 py-8 max-w-md mx-auto">
        <Tabs defaultValue="send" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="send">Enviar</TabsTrigger>
            <TabsTrigger value="requests">
              Solicitudes
              {paymentRequests.filter((r) => r.status === "pending").length > 0 && (
                <span className="ml-2 bg-destructive text-destructive-foreground rounded-full w-5 h-5 flex items-center justify-center text-xs">
                  {paymentRequests.filter((r) => r.status === "pending").length}
                </span>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="send" className="space-y-8">
            {/* Contactos frecuentes */}
            <div>
              <h2 className="text-sm font-semibold text-muted-foreground mb-4">
                Contactos frecuentes
              </h2>
              <div className="flex gap-4 overflow-x-auto pb-2">
                {frequentContacts.map((contact) => (
                  <div
                    key={contact.id}
                    className="flex flex-col items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity min-w-[80px]"
                    onClick={() => setPhoneNumber(contact.phone)}
                  >
                    <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold shadow-md">
                      {contact.avatar}
                    </div>
                    <p className="text-xs font-medium text-center">
                      {contact.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Botón Escanear QR */}
            <div>
              <Button
                onClick={() => setScanning(!scanning)}
                variant="outline"
                className="w-full h-14 rounded-2xl border-2 hover:border-primary transition-all"
              >
                <QrCode className="w-5 h-5 mr-2" />
                {scanning ? "Cerrar escáner" : "Escanear código QR"}
              </Button>
            </div>

            {/* Escáner QR */}
            {scanning && (
              <Card className="p-6 border-0 shadow-lg animate-fade-in">
                <div className="space-y-4">
                  <div className="text-center space-y-2 mb-4">
                    <h3 className="font-bold text-lg">Escanear Código QR</h3>
                    <p className="text-sm text-muted-foreground">
                      Apunta la cámara al código QR de pago
                    </p>
                  </div>
                  <div className="relative rounded-lg overflow-hidden bg-black aspect-square">
                    <QrScanner
                      delay={300}
                      onError={handleError}
                      onScan={handleScan}
                      style={{ width: "100%" }}
                      constraints={{
                        video: { facingMode: "environment" },
                      }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground text-center">
                    Los datos del destinatario y monto se autocompletarán
                  </p>
                </div>
              </Card>
            )}

            {/* Formulario */}
            <Card className="p-6 border-0 shadow-lg">
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Número de teléfono
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="tel"
                      placeholder="8888-8888"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="pl-12 h-14 rounded-2xl border-2 focus:border-primary transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Monto</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-muted-foreground">
                      ₡
                    </span>
                    <Input
                      type="number"
                      placeholder="0.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="pl-12 h-16 text-2xl font-bold rounded-2xl border-2 focus:border-primary transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Nota (opcional)
                  </label>
                  <Input
                    type="text"
                    placeholder="Agregar mensaje"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="h-12 rounded-2xl border-2 focus:border-primary transition-all"
                  />
                </div>

                <Button
                  onClick={handleSend}
                  disabled={!phoneNumber || !amount}
                  className="w-full h-14 text-lg rounded-2xl shadow-lg hover:shadow-xl transition-all"
                >
                  Enviar ₡{amount ? parseFloat(amount).toLocaleString() : "0"}
                </Button>
              </div>
            </Card>

            {/* Saldo disponible */}
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                Saldo disponible: <span className="font-bold">₡{balance.toLocaleString()}</span>
              </p>
            </div>
          </TabsContent>

          <TabsContent value="requests" className="space-y-4">
            <h2 className="text-sm font-semibold text-muted-foreground mb-4">
              Solicitudes de pago recibidas
            </h2>

            {paymentRequests.filter((r) => !blockedNumbers.includes(r.phone)).length === 0 ? (
              <Card className="p-8 border-0 shadow-lg text-center">
                <p className="text-muted-foreground">No tienes solicitudes de pago</p>
              </Card>
            ) : (
              <div className="space-y-3">
                {paymentRequests
                  .filter((r) => !blockedNumbers.includes(r.phone))
                  .map((request) => (
                    <Card key={request.id} className="p-4 border-0 shadow-lg">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-bold">{request.name}</h3>
                            {getStatusIcon(request.status)}
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {request.phone}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {new Date(request.date).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-bold text-primary">
                            ₡{request.amount.toLocaleString()}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {getStatusText(request.status)}
                          </p>
                        </div>
                      </div>
                      {request.note && (
                        <p className="text-sm mb-3 text-muted-foreground italic">
                          "{request.note}"
                        </p>
                      )}
                      {request.status === "pending" && (
                        <div className="flex gap-2">
                          <Button
                            onClick={() => handlePayRequest(request.id)}
                            className="flex-1 rounded-xl"
                          >
                            Pagar
                          </Button>
                          <Button
                            onClick={() => handleRejectRequest(request.id)}
                            variant="outline"
                            className="rounded-xl"
                          >
                            <XCircle className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => handleBlockNumber(request.phone)}
                            variant="destructive"
                            className="rounded-xl"
                          >
                            <Ban className="w-4 h-4" />
                          </Button>
                        </div>
                      )}
                    </Card>
                  ))}
              </div>
            )}

            {blockedNumbers.length > 0 && (
              <Card className="p-4 border-0 shadow-lg mt-6">
                <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
                  <Ban className="w-4 h-4 text-destructive" />
                  Números bloqueados
                </h3>
                <div className="space-y-1">
                  {blockedNumbers.map((phone, index) => (
                    <p key={index} className="text-sm text-muted-foreground">
                      {phone}
                    </p>
                  ))}
                </div>
              </Card>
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

export default Send;
