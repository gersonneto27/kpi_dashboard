# 🚀 Deploy no Render - Guia Completo

## 📋 Pré-requisitos

1. **Conta no Render**: [render.com](https://render.com)
2. **Repositório GitHub**: Código commitado no GitHub
3. **Certificar-se de que os arquivos estão configurados**:
   - `render.yaml` na raiz
   - `backend/build.sh` executável
   - `backend/requirements.txt` atualizado

## 🎯 Passo a Passo para Deploy

### 1. 📤 Preparar Repositório

```bash
# Fazer commit de todas as alterações
git add .
git commit -m "feat: configuração para deploy no Render"
git push origin main
```

### 2. 🔗 Conectar ao Render

1. **Acessar**: https://render.com
2. **Login/Cadastro** com GitHub
3. **Dashboard** → **New** → **Blueprint**
4. **Conectar repositório**: Selecione seu repositório `dashboard_v1`
5. **Branch**: `main`
6. **Blueprint Path**: `render.yaml`

### 3. ⚙️ Configurar Variáveis de Ambiente

O Render irá configurar automaticamente via `render.yaml`, mas verifique:

#### Backend:

- `SECRET_KEY`: ✅ Gerado automaticamente
- `DATABASE_URL`: ✅ Conectado ao PostgreSQL
- `DEBUG`: `False`
- `RENDER`: `true`
- `ALLOWED_HOSTS`: `*`

#### Frontend:

- `NEXT_PUBLIC_DJANGO_API_URL`: ✅ Conectado ao backend automaticamente

### 4. 🚀 Deploy Automático

1. **Aplicar Blueprint**: Clique em "Apply"
2. **Aguardar deploy**:
   - PostgreSQL database será criado
   - Backend será construído e deployed
   - Frontend será construído e deployed

### 5. ✅ Verificar Deploy

#### URLs geradas (exemplos):

- **Backend**: `https://dashboard-backend-xxx.onrender.com`
- **Frontend**: `https://dashboard-frontend-xxx.onrender.com`
- **Database**: Interno, conectado automaticamente

#### Testes:

1. **Frontend**: Acessar URL e verificar se carrega
2. **Backend API**: `/api/` endpoints funcionando
3. **Admin Django**: `/admin/` acessível
4. **Database**: Migrations executadas

### 6. 🔧 Configurações Adicionais

#### Criar Superuser:

```bash
# Via Render Shell (dashboard backend):
python manage.py createsuperuser
```

#### Verificar Logs:

- **Backend**: Render Dashboard > Backend Service > Logs
- **Frontend**: Render Dashboard > Frontend Service > Logs

### 7. 🌐 Custom Domain (Opcional)

1. **Backend**: Settings > Custom Domains
2. **Frontend**: Settings > Custom Domains
3. **DNS**: Configurar CNAME records

## 📊 Monitoramento

### Métricas Render:

- **CPU/Memory**: Dashboard de cada serviço
- **Uptime**: Status page
- **Logs**: Real-time via dashboard

### Health Checks:

- **Backend**: Django admin health
- **Frontend**: Next.js health
- **Database**: Connection status

## 🆘 Troubleshooting

### Build Falha:

```bash
# Verificar logs do build
# Render Dashboard > Service > Logs > Build
```

### Database Connection:

```bash
# Verificar DATABASE_URL
# Environment > DATABASE_URL deve estar configurada
```

### CORS Errors:

```bash
# Verificar se frontend URL está em CORS_ALLOWED_ORIGINS
# Render configura automaticamente via render.yaml
```

### Static Files:

```bash
# Whitenoise está configurado
# collectstatic roda no build.sh
```

## 🔄 Updates/Redeploy

### Automático:

- **Push para main**: Deploy automático
- **Environment vars**: Redeploy automático

### Manual:

- **Render Dashboard**: Manual Deploy button

## 💰 Custos

### Free Tier:

- **Web Services**: 750 horas/mês
- **PostgreSQL**: 1GB storage
- **Bandwidth**: 100GB/mês

### Limitações Free:

- **Sleep**: 15min inatividade
- **Build time**: 90s limite

---

## ✅ Checklist Final

- [ ] `render.yaml` configurado
- [ ] `build.sh` executável
- [ ] Código no GitHub (branch main)
- [ ] Blueprint aplicado no Render
- [ ] Services rodando (backend + frontend + db)
- [ ] URLs funcionando
- [ ] Admin acessível
- [ ] API respondendo
- [ ] Frontend carregando

🎉 **Deploy concluído com sucesso!**
