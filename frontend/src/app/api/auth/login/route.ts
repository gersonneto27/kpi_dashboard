import { type NextRequest, NextResponse } from "next/server"
import jwt from "jsonwebtoken"

// Simulação de banco de dados de usuários
const users = [
  {
    id: "1",
    name: "Admin ACI",
    email: "admin@aci.com.br",
    password: "123456", // Em produção, use hash da senha
    role: "admin",
    avatar: null,
  },
  {
    id: "2",
    name: "Maria Oliveira",
    email: "maria@aci.com.br",
    password: "123456",
    role: "manager",
    avatar: null,
  },
  {
    id: "3",
    name: "João Silva",
    email: "joao@aci.com.br",
    password: "123456",
    role: "user",
    avatar: null,
  },
]

const JWT_SECRET = process.env.JWT_SECRET || "sua-chave-secreta-super-segura"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // Validar dados de entrada
    if (!email || !password) {
      return NextResponse.json({ message: "Email e senha são obrigatórios" }, { status: 400 })
    }

    // Buscar usuário
    const user = users.find((u) => u.email === email)

    if (!user) {
      return NextResponse.json({ message: "Credenciais inválidas" }, { status: 401 })
    }

    // Verificar senha (em produção, use bcrypt para comparar hash)
    if (user.password !== password) {
      return NextResponse.json({ message: "Credenciais inválidas" }, { status: 401 })
    }

    // Gerar JWT token
    const token = jwt.sign(
      {
        userId: user.id,
        email: user.email,
        role: user.role,
      },
      JWT_SECRET,
      { expiresIn: "7d" },
    )

    // Remover senha do objeto de resposta
    const { password: _, ...userWithoutPassword } = user

    return NextResponse.json({
      message: "Login realizado com sucesso",
      token,
      user: userWithoutPassword,
    })
  } catch (error) {
    console.error("Erro no login:", error)
    return NextResponse.json({ message: "Erro interno do servidor" }, { status: 500 })
  }
}
