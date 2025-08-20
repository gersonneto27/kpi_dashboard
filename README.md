# Dashboard KPI - Django & Next.js

Projeto fullstack para gestão de KPIs, parceiros e usuários, utilizando:

- **Backend:** Django 5, Django REST Framework, JWT, PostgreSQL
- **Frontend:** Next.js 14, TypeScript, Tailwind CSS, shadcn/ui
- **Infra:** Docker (PostgreSQL e Backend)

## 🚀 Como Rodar Localmente

### 📋 Pré-requisitos

- Python 3.8+
- Node.js 18+
- Docker (apenas para PostgreSQL)

### 1. � Subir containers (backend + banco)

```bash
# Sobe backend (Django) e banco (PostgreSQL) em container
docker-compose up --build
```

### 2. 🎨 Frontend (Next.js Local)

```bash
# Em novo terminal
cd frontend
npm install
npm run dev
```

### 3. 🔗 Acessar Aplicação

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **Admin Django**: http://localhost:8000/admin
- **API Docs**: http://localhost:8000/swagger

### 4. 🛑 Parar Serviços

```bash
# Parar containers (backend e banco)
docker-compose down
# Parar Next.js: Ctrl+C no terminal do frontend
```

## ⚙️ Configurações

### Banco de Dados

- **PostgreSQL**: Roda em container Docker
- **Host**: localhost:5432
- **Database**: meuprojeto
- **User/Password**: postgres/postgres

### Arquivos de Configuração

- **Backend**: `backend/.env` (configurações locais)
- **PostgreSQL**: `.env` (credenciais do container)

## ❌ Problemas Comuns

### PostgreSQL não conecta

```bash
# Verificar se está rodando
docker ps | grep postgres

# Reiniciar se necessário
docker-compose restart db
```

### Erro de dependências

```bash
# Backend
cd backend
pip install -r requirements.txt

# Frontend
cd frontend
npm install
```

## 🌐 Deploy no Render

📖 **Guia completo**: [DEPLOY_RENDER.md](./DEPLOY_RENDER.md)

### Deploy Rápido:

1. **Push para GitHub**: `git push origin main`
2. **Render Dashboard**: New → Blueprint
3. **Conectar repositório**: Selecionar `dashboard_v1`
4. **Apply Blueprint**: Usar `render.yaml`

**✅ Deploy automático configurado!**

---

✅ **Ambiente de desenvolvimento pronto!**
