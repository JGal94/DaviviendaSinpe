import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Lock } from "lucide-react";
import { toast } from "sonner";

const VerifyPin = () => {
  const navigate = useNavigate();
  const [pin, setPin] = useState(["", "", "", ""]);
  const [error, setError] = useState(false);

  const handlePinChange = (index: number, value: string) => {
    if (value.length > 1) return;
    if (!/^\d*$/.test(value)) return;

    const newPin = [...pin];
    newPin[index] = value;
    setPin(newPin);
    setError(false);

    // Auto focus next input
    if (value && index < 3) {
      const nextInput = document.getElementById(`pin-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !pin[index] && index > 0) {
      const prevInput = document.getElementById(`pin-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleVerifyPin = () => {
    const enteredPin = pin.join("");
    const savedPin = localStorage.getItem("userPin");

    if (enteredPin.length !== 4) {
      toast.error("Ingresa tu PIN completo");
      return;
    }

    if (savedPin && enteredPin === savedPin) {
      toast.success("PIN verificado correctamente");
      setTimeout(() => navigate("/dashboard"), 500);
    } else {
      setError(true);
      setPin(["", "", "", ""]);
      toast.error("PIN incorrecto");
      document.getElementById("pin-0")?.focus();
    }
  };

  useEffect(() => {
    document.getElementById("pin-0")?.focus();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-secondary/10 flex items-center justify-center p-6">
      <Card className="w-full max-w-md p-8 border-0 shadow-xl">
        <div className="text-center mb-8">
          <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Verificar PIN</h1>
          <p className="text-muted-foreground">
            Ingresa tu nuevo PIN para acceder
          </p>
        </div>

        <div className="space-y-6">
          <div className="flex justify-center gap-4">
            {pin.map((digit, index) => (
              <input
                key={index}
                id={`pin-${index}`}
                type="password"
                maxLength={1}
                value={digit}
                onChange={(e) => handlePinChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className={`w-16 h-16 text-center text-2xl font-bold border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all ${
                  error
                    ? "border-destructive bg-destructive/5"
                    : "border-input bg-background"
                }`}
              />
            ))}
          </div>

          <Button className="w-full" size="lg" onClick={handleVerifyPin}>
            Verificar PIN
          </Button>

          <button
            className="w-full text-sm text-muted-foreground hover:text-primary transition-colors"
            onClick={() => navigate("/settings")}
          >
            Volver a ajustes
          </button>
        </div>
      </Card>
    </div>
  );
};

export default VerifyPin;
