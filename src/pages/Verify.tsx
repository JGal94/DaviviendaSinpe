import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ShieldCheck, ArrowLeft } from "lucide-react";

const Verify = () => {
  const [code, setCode] = useState("");
  const navigate = useNavigate();

  const handleVerify = () => {
    if (code.length === 6) {
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="px-6 py-6">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate(-1)}
          className="rounded-full"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
      </div>

      {/* Contenido */}
      <div className="flex-1 px-6 py-8 max-w-md mx-auto w-full">
        <div className="animate-slide-up">
          <div className="flex justify-center mb-8">
            <div className="bg-accent p-6 rounded-full">
              <ShieldCheck className="w-16 h-16 text-primary" />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-center mb-2">
            Verificación
          </h2>
          <p className="text-muted-foreground text-center mb-8">
            Ingresa el código de 6 dígitos que enviamos a tu teléfono
          </p>

          <div className="space-y-6">
            <div>
              <Input
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="000000"
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                className="h-16 text-2xl text-center tracking-widest rounded-2xl border-2 focus:border-primary transition-all font-bold"
              />
            </div>

            <Button
              onClick={handleVerify}
              disabled={code.length !== 6}
              className="w-full h-14 text-lg rounded-2xl shadow-lg hover:shadow-xl transition-all"
            >
              Verificar
            </Button>

            <div className="text-center">
              <button className="text-sm text-muted-foreground hover:text-primary transition-colors">
                ¿No recibiste el código?{" "}
                <span className="font-semibold">Reenviar</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Verify;
