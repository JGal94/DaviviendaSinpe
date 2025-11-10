import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight } from "lucide-react";
import daviviendaLogo from "@/assets/davivienda-logo-main.png";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
const Login = () => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [idNumber, setIdNumber] = useState("");
  const navigate = useNavigate();
  const handleContinue = () => {
    if (phoneNumber.length >= 8 && idNumber.length >= 6) {
      navigate("/verify");
    }
  };
  return <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="px-6 py-6">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-center mb-6">
            <img src={daviviendaLogo} alt="Davivienda" className="h-16 object-contain" />
          </div>
          
          <p className="text-center text-muted-foreground text-sm">
            Transferencias instantáneas y seguras
          </p>
        </div>
      </div>

      {/* Formulario */}
      <div className="flex-1 px-6 py-4 max-w-md mx-auto w-full">
        <div className="animate-slide-up">
          <h2 className="text-2xl font-bold mb-2">Bienvenido</h2>
          <p className="text-muted-foreground mb-8">
            Ingresa tu número telefónico para continuar
          </p>

          <div className="space-y-4">
            <div>
              <label htmlFor="idNumber" className="text-sm font-medium mb-2 block">
                Número de identificación
              </label>
              <Input id="idNumber" type="text" placeholder="Ingresa tu cédula" value={idNumber} onChange={e => setIdNumber(e.target.value)} className="h-14 text-lg rounded-2xl border-2 focus:border-primary transition-all" />
            </div>

            <div>
              <label htmlFor="phone" className="text-sm font-medium mb-2 block">
                Número de teléfono
              </label>
              <Input id="phone" type="tel" placeholder="8888-8888" value={phoneNumber} onChange={e => setPhoneNumber(e.target.value)} className="h-14 text-lg rounded-2xl border-2 focus:border-primary transition-all" />
            </div>

            <Button onClick={handleContinue} disabled={phoneNumber.length < 8 || idNumber.length < 6} className="w-full h-14 text-lg rounded-2xl shadow-lg hover:shadow-xl transition-all">
              Continuar
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              ¿Primera vez aquí?{" "}
              <Dialog>
                <DialogTrigger asChild>
                  <button className="text-primary font-semibold hover:underline">
                    Crear cuenta
                  </button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Crear cuenta SINPE Móvil</DialogTitle>
                    <DialogDescription>
                      Para usar esta aplicación, necesitas tener una cuenta de SINPE Móvil activa
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <p className="text-sm">
                      Debes abrir tu cuenta de SINPE Móvil con Davivienda. Sigue estos videos explicativos para aprender cómo:
                    </p>
                    <div className="space-y-3">
                      <a 
                        href="https://youtu.be/3gIBFDXxrXA?si=_rX_POhlbZR9aSi_" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
                      >
                        <div className="bg-primary/10 p-2 rounded">
                          <ArrowRight className="w-4 h-4 text-primary" />
                        </div>
                        <span className="text-sm font-medium">Video 1: Introducción SINPE Móvil</span>
                      </a>
                      <a 
                        href="https://youtu.be/9aW49ndiId4?si=Z59LYEV34xBRWto6" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
                      >
                        <div className="bg-primary/10 p-2 rounded">
                          <ArrowRight className="w-4 h-4 text-primary" />
                        </div>
                        <span className="text-sm font-medium">Video 2: Cómo activar tu cuenta</span>
                      </a>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-6 text-center">
        <p className="text-xs text-muted-foreground">
          Tus datos están protegidos y encriptados
        </p>
      </div>
    </div>;
};
export default Login;