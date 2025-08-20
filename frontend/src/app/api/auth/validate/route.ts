import { type NextRequest, NextResponse } from "next/server"
import jwt from "jsonwebtoken"

const JWT_SECRET = process.env.JWT_SECRET || "sua-chave-secreta-super-segura"

// Simulação de banco de dados de usuários
const users = [
  {
    id: "1",
    name: "Admin ACI",
    email: "admin@aci.com.br",
    role: "admin",
    avatar: null,
  },
  {
    id: "2",
    name: "Maria Oliveira",
    email: "maria@aci.com.br",
    role: "manager",
    avatar: null,
  },
  {
    id: "3",
    name: "João Silva",
    email: "joao@aci.com.br",
    role: "user",
    avatar: null,
  },
]

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization")

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ message: "Token de acesso requerido" }, { status: 401 })
    }

    const token = authHeader.substring(7)

    // Verificar e decodificar o token
    const decoded = jwt.verify(token, JWT_SECRET) as any

    // Buscar usuário atualizado
    const user = users.find((u) => u.id === decoded.userId)

    if (!user) {
      return NextResponse.json({ message: "Usuário não encontrado" }, { status: 404 })
    }

    return NextResponse.json({
      message: "Token válido",
      user,
    })
  } catch (error) {
    console.error("Erro na validação do token:", error)
    return NextResponse.json({ message: "Token inválido" }, { status: 401 })
  }
}
