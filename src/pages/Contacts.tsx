import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Search, UserPlus, Send, Trash2, Edit } from "lucide-react";
import { useApp, Contact } from "@/contexts/AppContext";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

const Contacts = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const { contacts, addContact, updateContact, deleteContact } = useApp();
  const [isAddingContact, setIsAddingContact] = useState(false);
  const [newContact, setNewContact] = useState({
    name: "",
    phoneNumber: "",
  });
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [isEditingContact, setIsEditingContact] = useState(false);

  const handleAddContact = () => {
    if (!newContact.name || !newContact.phoneNumber) {
      toast.error("Por favor complete los campos requeridos");
      return;
    }

    if (newContact.phoneNumber.length !== 8) {
      toast.error("El número debe tener 8 dígitos");
      return;
    }

    addContact(newContact);
    toast.success("Contacto agregado correctamente");
    setNewContact({ name: "", phoneNumber: "" });
    setIsAddingContact(false);
  };

  const handleEditContact = () => {
    if (!editingContact || !editingContact.name || !editingContact.phoneNumber) {
      toast.error("Por favor complete los campos requeridos");
      return;
    }

    if (editingContact.phoneNumber.length !== 8) {
      toast.error("El número debe tener 8 dígitos");
      return;
    }

    updateContact(editingContact.id, {
      name: editingContact.name,
      phoneNumber: editingContact.phoneNumber,
    });
    toast.success("Contacto actualizado correctamente");
    setEditingContact(null);
    setIsEditingContact(false);
  };

  const handleDeleteContact = (id: string, name: string) => {
    deleteContact(id);
    toast.success(`${name} eliminado de contactos`);
  };

  const filteredContacts = contacts.filter(
    (contact) =>
      contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.phoneNumber.includes(searchQuery)
  );

  const favoriteContacts = filteredContacts.slice(0, 3);
  const otherContacts = filteredContacts.slice(3);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-primary text-primary-foreground px-6 py-6 rounded-b-3xl shadow-xl">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate(-1)}
              className="text-primary-foreground hover:bg-white/10 rounded-full"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-2xl font-bold">Contactos</h1>
          </div>

          {/* Búsqueda */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-foreground/70" />
            <Input
              type="text"
              placeholder="Buscar contacto..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 rounded-2xl border-2 border-white/20 bg-white/10 text-primary-foreground placeholder:text-primary-foreground/70 focus:border-white/40 transition-all"
            />
          </div>
        </div>
      </div>

      <div className="px-6 py-8 max-w-md mx-auto">
        {/* Agregar contacto */}
        <Dialog open={isAddingContact} onOpenChange={setIsAddingContact}>
          <DialogTrigger asChild>
            <Button
              variant="outline"
              className="w-full mb-6 h-12 rounded-2xl border-2 border-dashed hover:border-primary hover:text-primary transition-all"
            >
              <UserPlus className="w-5 h-5 mr-2" />
              Agregar nuevo contacto
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nuevo Contacto</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Nombre completo *</Label>
                <Input
                  id="name"
                  value={newContact.name}
                  onChange={(e) =>
                    setNewContact({ ...newContact, name: e.target.value })
                  }
                  placeholder="Juan Pérez"
                />
              </div>
              <div>
                <Label htmlFor="phone">Teléfono *</Label>
                <Input
                  id="phone"
                  type="tel"
                  maxLength={8}
                  value={newContact.phoneNumber}
                  onChange={(e) =>
                    setNewContact({ ...newContact, phoneNumber: e.target.value })
                  }
                  placeholder="88888888"
                />
              </div>
              <Button onClick={handleAddContact} className="w-full">
                Guardar contacto
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Dialog para editar contacto */}
        <Dialog open={isEditingContact} onOpenChange={setIsEditingContact}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Editar Contacto</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="edit-name">Nombre completo *</Label>
                <Input
                  id="edit-name"
                  value={editingContact?.name || ""}
                  onChange={(e) =>
                    setEditingContact(editingContact ? { ...editingContact, name: e.target.value } : null)
                  }
                  placeholder="Juan Pérez"
                />
              </div>
              <div>
                <Label htmlFor="edit-phone">Teléfono *</Label>
                <Input
                  id="edit-phone"
                  type="tel"
                  maxLength={8}
                  value={editingContact?.phoneNumber || ""}
                  onChange={(e) =>
                    setEditingContact(editingContact ? { ...editingContact, phoneNumber: e.target.value } : null)
                  }
                  placeholder="88888888"
                />
              </div>
              <Button onClick={handleEditContact} className="w-full">
                Guardar cambios
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Favoritos */}
        {favoriteContacts.length > 0 && (
          <div className="mb-8">
            <h2 className="text-sm font-semibold text-muted-foreground mb-4">
              Favoritos
            </h2>
            <div className="space-y-3">
              {favoriteContacts.map((contact) => (
                <Card
                  key={contact.id}
                  className="p-4 border-0 shadow-md hover:shadow-lg transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold shadow-md">
                        {contact.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)}
                      </div>
                      <div>
                        <p className="font-semibold">{contact.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {contact.phoneNumber}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="icon"
                        className="rounded-full shadow-md"
                        onClick={() => navigate("/send")}
                      >
                        <Send className="w-4 h-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="outline"
                        className="rounded-full"
                        onClick={() => {
                          setEditingContact(contact);
                          setIsEditingContact(true);
                        }}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="destructive"
                        className="rounded-full"
                        onClick={() => handleDeleteContact(contact.id, contact.name)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Otros contactos */}
        {otherContacts.length > 0 && (
          <div>
            <h2 className="text-sm font-semibold text-muted-foreground mb-4">
              Todos los contactos
            </h2>
            <div className="space-y-3">
              {otherContacts.map((contact) => (
                <Card
                  key={contact.id}
                  className="p-4 border-0 shadow-md hover:shadow-lg transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center font-bold text-muted-foreground">
                        {contact.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)}
                      </div>
                      <div>
                        <p className="font-semibold">{contact.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {contact.phoneNumber}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="icon"
                        variant="outline"
                        className="rounded-full"
                        onClick={() => navigate("/send")}
                      >
                        <Send className="w-4 h-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="outline"
                        className="rounded-full"
                        onClick={() => {
                          setEditingContact(contact);
                          setIsEditingContact(true);
                        }}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="destructive"
                        className="rounded-full"
                        onClick={() => handleDeleteContact(contact.id, contact.name)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {filteredContacts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No se encontraron contactos</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Contacts;
