import { NextResponse } from 'next/server';

// Esta rota pode ser expandida para incluir validação de acesso ao relatório
export async function GET() {
  return NextResponse.json({ 
    message: 'Relatório de Performance disponível',
    timestamp: new Date().toISOString()
  });
}
