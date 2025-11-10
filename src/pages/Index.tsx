import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Shield, Zap, ArrowRight, Smartphone, HelpCircle, Send, QrCode, History, Settings } from "lucide-react";
import daviviendaLogo from "@/assets/davivienda-logo-main.png";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
const Index = () => {
  const navigate = useNavigate();
  return <div className="min-h-screen bg-background flex flex-col">
      {/* Hero Section */}
      <div className="flex-1 flex flex-col items-center justify-start px-6 pt-8 pb-12">
        <div className="max-w-md mx-auto text-center animate-fade-in">
          {/* Logo/Icon */}
          <div className="mb-1 flex justify-center">
            <img src={daviviendaLogo} alt="Davivienda" className="h-16 object-contain" />
          </div>

          {/* Botón de Guía */}
          <div className="mb-4 flex justify-end">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="ghost" size="sm">
                  <HelpCircle className="w-4 h-4 mr-2" />
                  Guía de uso
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Guía de uso</DialogTitle>
                  <DialogDescription>
                    Aprende cómo usar todas las funciones de la aplicación
                  </DialogDescription>
                </DialogHeader>
                <ScrollArea className="h-[400px] pr-4">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="bg-primary/10 p-2 rounded-lg">
                          <Send className="w-5 h-5 text-primary" />
                        </div>
                        <h3 className="font-semibold">Enviar dinero</h3>
                      </div>
                      <p className="text-sm text-muted-foreground pl-11">
                        Transfiere dinero a contactos guardados o nuevos destinatarios. Solo ingresa el monto y confirma con tu PIN.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="bg-success/10 p-2 rounded-lg">
                          <QrCode className="w-5 h-5 text-success" />
                        </div>
                        <h3 className="font-semibold">Recibir dinero</h3>
                      </div>
                      <p className="text-sm text-muted-foreground pl-11">
                        Genera un código QR o link de pago. Compártelo con quien te vaya a pagar y recibirás el dinero instantáneamente.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="bg-accent p-2 rounded-lg">
                          <Smartphone className="w-5 h-5 text-primary" />
                        </div>
                        <h3 className="font-semibold">Recargar teléfono</h3>
                      </div>
                      <p className="text-sm text-muted-foreground pl-11">
                        Recarga tu teléfono o el de otros seleccionando el operador (Kolbi, Claro, Tigo, Liberty) y el monto deseado.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="bg-secondary/50 p-2 rounded-lg">
                          <History className="w-5 h-5" />
                        </div>
                        <h3 className="font-semibold">Historial</h3>
                      </div>
                      <p className="text-sm text-muted-foreground pl-11">
                        Revisa todas tus transacciones anteriores con detalles completos y posibilidad de generar comprobantes.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="bg-secondary/50 p-2 rounded-lg">
                          <Settings className="w-5 h-5" />
                        </div>
                        <h3 className="font-semibold">Configuración</h3>
                      </div>
                      <p className="text-sm text-muted-foreground pl-11">
                        Gestiona tu perfil, cambia tu PIN de seguridad y configura opciones de privacidad. Si olvidas tu PIN, la cuenta se bloqueará por seguridad.
                      </p>
                    </div>

                    <div className="bg-muted/50 p-4 rounded-lg">
                      <p className="text-sm font-semibold mb-2">💡 Consejos de seguridad</p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>• Nunca compartas tu PIN con nadie</li>
                        <li>• Verifica el destinatario antes de enviar dinero</li>
                        <li>• Si tu cuenta se bloquea, contacta al banco</li>
                        <li>• Revisa tu historial regularmente</li>
                      </ul>
                    </div>
                  </div>
                </ScrollArea>
              </DialogContent>
            </Dialog>
          </div>

          {/* Heading */}
          
          <p className="text-xl text-muted-foreground mb-12">
            Transferencias instantáneas, seguras y sin complicaciones
          </p>

          {/* Features */}
          <div className="grid gap-4 mb-12 text-left">
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-secondary/50 backdrop-blur-sm">
              <div className="bg-primary/10 p-3 rounded-xl">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Transferencias instantáneas</h3>
                <p className="text-sm text-muted-foreground">
                  Envía dinero en segundos a cualquier persona
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-secondary/50 backdrop-blur-sm">
              <div className="bg-success/10 p-3 rounded-xl">
                <Shield className="w-6 h-6 text-success" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">100% seguro</h3>
                <p className="text-sm text-muted-foreground">
                  Tus datos están protegidos y encriptados
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-secondary/50 backdrop-blur-sm">
              <div className="bg-accent p-3 rounded-xl">
                <Smartphone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Fácil de usar</h3>
                <p className="text-sm text-muted-foreground">
                  Interfaz intuitiva y moderna para todos
                </p>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <Button onClick={() => navigate("/login")} size="lg" className="w-full h-14 text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all">
            Comenzar ahora
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>

          
        </div>
      </div>

      {/* Footer */}
      <footer className="px-6 py-6 text-center">
        
      </footer>
    </div>;
};
export default Index;