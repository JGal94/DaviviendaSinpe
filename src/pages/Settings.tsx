import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "next-themes";
import { useApp } from "@/contexts/AppContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  ArrowLeft,
  User,
  Bell,
  Shield,
  LogOut,
  ChevronRight,
  Mail,
  Lock,
  Fingerprint,
  Moon,
  Sun,
  LockKeyhole,
} from "lucide-react";
import { toast } from "sonner";

const Settings = () => {
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const { lockAccount } = useApp();
  const [profile, setProfile] = useState({
    name: "Juan Pérez",
    email: "juan.perez@email.com",
  });

  const [notifications, setNotifications] = useState({
    transactions: true,
    promotions: false,
    security: true,
  });

  const [showPinDialog, setShowPinDialog] = useState(false);
  const [newPin, setNewPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [showLockDialog, setShowLockDialog] = useState(false);
  const [lockPin, setLockPin] = useState(["", "", "", ""]);

  const handleLogout = () => {
    toast.success("Sesión cerrada exitosamente");
    setTimeout(() => navigate("/login"), 1000);
  };

  const handleSaveProfile = () => {
    toast.success("Perfil actualizado correctamente");
  };

  const handleChangePin = () => {
    if (newPin.length !== 4) {
      toast.error("El PIN debe tener 4 dígitos");
      return;
    }
    if (newPin !== confirmPin) {
      toast.error("Los PINs no coinciden");
      return;
    }
    // Guardar PIN en localStorage
    localStorage.setItem("userPin", newPin);
    toast.success("PIN actualizado correctamente");
    setShowPinDialog(false);
    setNewPin("");
    setConfirmPin("");
    setTimeout(() => navigate("/verify-pin"), 500);
  };

  const handleLockAccount = () => {
    const savedPin = localStorage.getItem("userPin");
    const enteredPin = lockPin.join("");
    
    if (!savedPin) {
      toast.error("Debes configurar un PIN primero");
      setShowLockDialog(false);
      return;
    }
    
    if (enteredPin !== savedPin) {
      toast.error("PIN incorrecto");
      setLockPin(["", "", "", ""]);
      return;
    }
    
    lockAccount();
    setShowLockDialog(false);
    setLockPin(["", "", "", ""]);
    toast.success("Cuenta bloqueada exitosamente", {
      description: "Para desbloquear la cuenta ponte en contacto con el banco",
      duration: 5000,
    });
    setTimeout(() => {
      navigate("/dashboard");
    }, 1500);
  };

  const handlePinChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newLockPin = [...lockPin];
    newLockPin[index] = value;
    setLockPin(newLockPin);
    
    // Auto-focus next input
    if (value && index < 3) {
      const nextInput = document.getElementById(`lock-pin-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handlePinKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !lockPin[index] && index > 0) {
      const prevInput = document.getElementById(`lock-pin-${index - 1}`);
      prevInput?.focus();
    }
  };

  return (
    <div className="min-h-screen bg-secondary/30">
      {/* Header */}
      <div className="bg-card px-6 py-4 shadow-sm sticky top-0 z-10">
        <div className="max-w-md mx-auto flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/dashboard")}
            className="hover:bg-accent"
          >
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <h1 className="text-xl font-bold">Ajustes</h1>
        </div>
      </div>

      <div className="px-6 py-6 max-w-md mx-auto space-y-6">
        {/* Profile Section */}
        <Card className="p-6 border-0 shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-primary/10 w-10 h-10 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-lg font-bold">Perfil</h2>
          </div>

          <div className="space-y-4">
            <div>
              <Label htmlFor="name" className="mb-2 block">
                Nombre completo
              </Label>
              <Input
                id="name"
                value={profile.name}
                onChange={(e) =>
                  setProfile({ ...profile, name: e.target.value })
                }
              />
            </div>

            <div>
              <Label htmlFor="email" className="mb-2 block">
                Correo electrónico
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  value={profile.email}
                  onChange={(e) =>
                    setProfile({ ...profile, email: e.target.value })
                  }
                  className="pl-10"
                />
              </div>
            </div>

            <Button className="w-full" onClick={handleSaveProfile}>
              Guardar cambios
            </Button>
          </div>
        </Card>

        {/* Appearance Section */}
        <Card className="p-6 border-0 shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-accent/10 w-10 h-10 rounded-full flex items-center justify-center">
              {theme === "dark" ? (
                <Moon className="w-5 h-5 text-accent-foreground" />
              ) : (
                <Sun className="w-5 h-5 text-accent-foreground" />
              )}
            </div>
            <h2 className="text-lg font-bold">Apariencia</h2>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Modo oscuro</p>
              <p className="text-sm text-muted-foreground">
                Cambia la apariencia de la app
              </p>
            </div>
            <Switch
              checked={theme === "dark"}
              onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
            />
          </div>
        </Card>

        {/* Notifications Section */}
        <Card className="p-6 border-0 shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-accent/10 w-10 h-10 rounded-full flex items-center justify-center">
              <Bell className="w-5 h-5 text-accent-foreground" />
            </div>
            <h2 className="text-lg font-bold">Notificaciones</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Transacciones</p>
                <p className="text-sm text-muted-foreground">
                  Recibir alertas de movimientos
                </p>
              </div>
              <Switch
                checked={notifications.transactions}
                onCheckedChange={(checked) =>
                  setNotifications({ ...notifications, transactions: checked })
                }
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Promociones</p>
                <p className="text-sm text-muted-foreground">
                  Ofertas y novedades
                </p>
              </div>
              <Switch
                checked={notifications.promotions}
                onCheckedChange={(checked) =>
                  setNotifications({ ...notifications, promotions: checked })
                }
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Seguridad</p>
                <p className="text-sm text-muted-foreground">
                  Alertas de acceso y cambios
                </p>
              </div>
              <Switch
                checked={notifications.security}
                onCheckedChange={(checked) =>
                  setNotifications({ ...notifications, security: checked })
                }
              />
            </div>
          </div>
        </Card>

        {/* Security Section */}
        <Card className="p-6 border-0 shadow-md">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-success/10 w-10 h-10 rounded-full flex items-center justify-center">
              <Shield className="w-5 h-5 text-success" />
            </div>
            <h2 className="text-lg font-bold">Seguridad</h2>
          </div>

          <div className="space-y-3">
            <button
              className="w-full flex items-center justify-between p-3 hover:bg-secondary/50 rounded-lg transition-colors"
              onClick={() => setShowPinDialog(true)}
            >
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-muted-foreground" />
                <div className="text-left">
                  <p className="font-medium">Cambiar PIN</p>
                  <p className="text-sm text-muted-foreground">
                    Actualizar código de seguridad
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>

            <Separator />

            <button
              className="w-full flex items-center justify-between p-3 hover:bg-secondary/50 rounded-lg transition-colors"
              onClick={() => toast.info("Próximamente disponible")}
            >
              <div className="flex items-center gap-3">
                <Fingerprint className="w-5 h-5 text-muted-foreground" />
                <div className="text-left">
                  <p className="font-medium">Biometría</p>
                  <p className="text-sm text-muted-foreground">
                    Huella digital o Face ID
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>

            <Separator />

            <button
              className="w-full flex items-center justify-between p-3 hover:bg-secondary/50 rounded-lg transition-colors"
              onClick={() => setShowLockDialog(true)}
            >
              <div className="flex items-center gap-3">
                <LockKeyhole className="w-5 h-5 text-muted-foreground" />
                <div className="text-left">
                  <p className="font-medium">Bloquear cuenta</p>
                  <p className="text-sm text-muted-foreground">
                    Bloquear transacciones temporalmente
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
        </Card>

        {/* Logout Button */}
        <Button
          variant="destructive"
          className="w-full"
          size="lg"
          onClick={handleLogout}
        >
          <LogOut className="w-5 h-5 mr-2" />
          Cerrar sesión
        </Button>
      </div>

      {/* Change PIN Dialog */}
      <Dialog open={showPinDialog} onOpenChange={setShowPinDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Cambiar PIN</DialogTitle>
            <DialogDescription>
              Ingresa tu nuevo PIN de 4 dígitos
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="newPin" className="mb-2 block">
                Nuevo PIN
              </Label>
              <Input
                id="newPin"
                type="password"
                maxLength={4}
                value={newPin}
                onChange={(e) => setNewPin(e.target.value.replace(/\D/g, ""))}
                placeholder="****"
              />
            </div>
            <div>
              <Label htmlFor="confirmPin" className="mb-2 block">
                Confirmar PIN
              </Label>
              <Input
                id="confirmPin"
                type="password"
                maxLength={4}
                value={confirmPin}
                onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, ""))}
                placeholder="****"
              />
            </div>
            <Button className="w-full" onClick={handleChangePin}>
              Guardar PIN
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Lock Account Dialog */}
      <Dialog open={showLockDialog} onOpenChange={setShowLockDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Bloquear cuenta</DialogTitle>
            <DialogDescription>
              Ingresa tu PIN para bloquear la cuenta
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex justify-center gap-3">
              {lockPin.map((digit, index) => (
                <Input
                  key={index}
                  id={`lock-pin-${index}`}
                  type="password"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handlePinChange(index, e.target.value.replace(/\D/g, ""))}
                  onKeyDown={(e) => handlePinKeyDown(index, e)}
                  className="w-14 h-14 text-center text-2xl font-bold"
                />
              ))}
            </div>
            <Button 
              className="w-full" 
              onClick={handleLockAccount}
              disabled={lockPin.some(d => !d)}
            >
              Bloquear cuenta
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Settings;
