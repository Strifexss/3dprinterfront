"use client";
import { useState } from 'react';
import { clientes } from './data';

export default function useClientes() {
  const [clientesList, setClientesList] = useState(clientes);
  // Aqui você pode adicionar funções para manipular os clientes futuramente
  return { clientesList };
}
