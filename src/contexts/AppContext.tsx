import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface Transaction {
  id: string;
  name: string;
  type: "sent" | "received" | "recharge";
  amount: number;
  date: string;
  phoneNumber?: string;
  operator?: string;
}

export interface PaymentRequest {
  id: number;
  name: string;
  phone: string;
  amount: number;
  note: string;
  date: string;
  status: "pending" | "completed" | "rejected";
}

export interface Contact {
  id: string;
  name: string;
  phoneNumber: string;
  email?: string;
}

interface AppContextType {
  balance: number;
  transactions: Transaction[];
  contacts: Contact[];
  isAccountLocked: boolean;
  paymentRequests: PaymentRequest[];
  blockedNumbers: string[];
  addTransaction: (transaction: Omit<Transaction, "id" | "date">) => void;
  addContact: (contact: Omit<Contact, "id">) => void;
  updateContact: (id: string, contact: Omit<Contact, "id">) => void;
  deleteContact: (id: string) => void;
  updateBalance: (amount: number) => void;
  lockAccount: () => void;
  unlockAccount: () => void;
  updatePaymentRequest: (id: number, status: "pending" | "completed" | "rejected") => void;
  addBlockedNumber: (phone: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const INITIAL_BALANCE = 125450;
const STORAGE_KEYS = {
  BALANCE: "app_balance",
  TRANSACTIONS: "app_transactions",
  CONTACTS: "app_contacts",
};

const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: "1",
    name: "María González",
    type: "received",
    amount: 15000,
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    phoneNumber: "8765-4321",
  },
];

const INITIAL_PAYMENT_REQUESTS: PaymentRequest[] = [
  {
    id: 1,
    name: "Juan Pérez",
    phone: "8888-5555",
    amount: 15000,
    note: "Cena de ayer",
    date: "2024-01-15",
    status: "pending",
  },
  {
    id: 2,
    name: "Laura Castro",
    phone: "8888-6666",
    amount: 8500,
    note: "Gasolina",
    date: "2024-01-14",
    status: "pending",
  },
];

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [balance, setBalance] = useState<number>(INITIAL_BALANCE);

  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);

  const [contacts, setContacts] = useState<Contact[]>([]);

  const [isAccountLocked, setIsAccountLocked] = useState<boolean>(false);

  const [paymentRequests, setPaymentRequests] = useState<PaymentRequest[]>(INITIAL_PAYMENT_REQUESTS);

  const [blockedNumbers, setBlockedNumbers] = useState<string[]>([]);


  const addTransaction = (transaction: Omit<Transaction, "id" | "date">) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
      date: new Date().toISOString(),
    };

    setTransactions((prev) => [newTransaction, ...prev]);

    // Update balance
    if (transaction.type === "sent" || transaction.type === "recharge") {
      setBalance((prev) => prev - transaction.amount);
    } else if (transaction.type === "received") {
      setBalance((prev) => prev + transaction.amount);
    }
  };

  const addContact = (contact: Omit<Contact, "id">) => {
    const newContact: Contact = {
      ...contact,
      id: Date.now().toString(),
    };
    setContacts((prev) => [...prev, newContact]);
  };

  const updateContact = (id: string, contact: Omit<Contact, "id">) => {
    setContacts((prev) =>
      prev.map((c) => (c.id === id ? { ...contact, id } : c))
    );
  };

  const deleteContact = (id: string) => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
  };

  const updateBalance = (amount: number) => {
    setBalance(amount);
  };

  const lockAccount = () => {
    setIsAccountLocked(true);
  };

  const unlockAccount = () => {
    setIsAccountLocked(false);
  };

  const updatePaymentRequest = (id: number, status: "pending" | "completed" | "rejected") => {
    setPaymentRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, status } : req))
    );
  };

  const addBlockedNumber = (phone: string) => {
    setBlockedNumbers((prev) => [...prev, phone]);
    setPaymentRequests((prev) =>
      prev.map((req) =>
        req.phone === phone ? { ...req, status: "rejected" as const } : req
      )
    );
  };

  return (
    <AppContext.Provider
      value={{
        balance,
        transactions,
        contacts,
        isAccountLocked,
        paymentRequests,
        blockedNumbers,
        addTransaction,
        addContact,
        updateContact,
        deleteContact,
        updateBalance,
        lockAccount,
        unlockAccount,
        updatePaymentRequest,
        addBlockedNumber,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
};
