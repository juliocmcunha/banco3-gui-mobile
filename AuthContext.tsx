import React, { createContext, ReactNode, useState } from "react";
import { Client } from "./types/Client";

interface AuthContextProps {
  client: Client | null;
  login: (email: string, senha: string) => Promise<boolean>;
  register: (data: Client) => Promise<boolean>;
  updateUser: (data: Partial<Client>) => Promise<void>;
}

export const AuthContext = createContext<AuthContextProps>({
  client: null,
  login: async () => false,
  register: async () => false,
  updateUser: async () => {},
});

interface ProviderProps {
  children: ReactNode;
}

const API_URL = "http://192.168.0.50:8080";
export const AuthProvider: React.FC<ProviderProps> = ({ children }) => {
  const [client, setClient] = useState<Client | null>(null);

  const login = async (email: string, senha: string) => {
    // Aqui você chamaria seu backend real
    // fetch("/login"...)
    try {
      const resp = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha })
      });

      if (!resp.ok) throw new Error("Credenciais inválidas!");

      const data: Client = await resp.json();
      setClient(data);
    } catch (error) {
      console.error("Erro no login:", error);
      throw error;
    }
    /*
    const mock: Client = {
      nome: "Usuário Teste",
      cpf: "00000000000",
      email,
      senha,
      idade: 25,
      dinheiro: 100.0,
    };
    */
    return true;
  };

  const register = async (data: Client) => {

    try {
      const resp = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      if (!resp.ok) throw new Error("Erro ao registrar!");

      const newClient: Client = await resp.json();
      setClient(newClient);
    } catch (error) {
      console.error("Erro no registro:", error);
      throw error;
    }

    return true;
  };

  const updateUser = async (data: Partial<Client>) => {
    if (client) setClient({ ...client, ...data });
  };

  return (
    <AuthContext.Provider value={{ client, login, register, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};
