import os
from pathlib import Path
from dotenv import load_dotenv
from datetime import timedelta
import dj_database_url

if os.getenv("RENDER") is None:
    load_dotenv()

# Definição do diretório base do projeto
BASE_DIR = Path(__file__).resolve().parent.parent

# Chave secreta do Django
SECRET_KEY = os.environ.get("SECRET_KEY", "django-insecure-fallback-key-for-dev")

# Modo de depuração (True ou False)
DEBUG = os.environ.get("DEBUG", "True").lower() == "true"

# Hosts permitidos
ALLOWED_HOSTS = [
    "localhost",
    "127.0.0.1",
    "0.0.0.0",
]

# Adicionar hosts dinamicamente em produção
if os.getenv("RENDER"):
    ALLOWED_HOSTS.extend(
        [
            "*",  # Render permite qualquer host
        ]
    )
else:
    ALLOWED_HOSTS.extend(
        [
            "dashboard-v1-oc23.onrender.com",
            "*.onrender.com",
        ]
    )

# Adicionar configuração para CSRF
CSRF_TRUSTED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

# Adicionar origens CSRF dinamicamente
if os.getenv("RENDER"):
    CSRF_TRUSTED_ORIGINS.extend(
        [
            "https://*.onrender.com",
        ]
    )
else:
    CSRF_TRUSTED_ORIGINS.extend(
        [
            "https://dashboard-v1-oc23.onrender.com",
            "https://*.onrender.com",
        ]
    )

# Aplicações instaladas
INSTALLED_APPS = [
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    "rest_framework",
    "drf_spectacular",
    "corsheaders",
    "core",
    "rest_framework_simplejwt",
    "accounts",
    "partners",
    "django_filters",
]

# Middlewares
MIDDLEWARE = [
    "corsheaders.middleware.CorsMiddleware",
    "django.middleware.security.SecurityMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "whitenoise.middleware.WhiteNoiseMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

AUTHENTICATION_BACKENDS = [
    "accounts.backends.EmailBackend",
    "django.contrib.auth.backends.ModelBackend",
]

# Configuração de URLs
ROOT_URLCONF = "kpiproject.urls"

# Configuração de Templates
TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.debug",
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

# Configuração do WSGI
WSGI_APPLICATION = "kpiproject.wsgi.application"

CORS_ALLOW_ALL_ORIGINS = False

# Configuração de CORS baseada no ambiente
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

# Configuração dinâmica para Render
if os.getenv("RENDER"):
    # Em produção no Render, permitir todas as origens .onrender.com
    CORS_ALLOW_ALL_ORIGINS = True
else:
    # Para outros ambientes, adicionar URLs específicas
    CORS_ALLOWED_ORIGINS.extend(
        [
            "https://*.onrender.com",
            "https://dashboard-v1-oc23.onrender.com",
        ]
    )

CORS_ALLOW_CREDENTIALS = True

CORS_ALLOW_METHODS = [
    "DELETE",
    "GET",
    "OPTIONS",
    "PATCH",
    "POST",
    "PUT",
]

CORS_ALLOW_HEADERS = [
    "accept",
    "accept-encoding",
    "authorization",
    "content-type",
    "dnt",
    "origin",
    "user-agent",
    "x-csrftoken",
    "x-requested-with",
]

REST_FRAMEWORK = {
    "DEFAULT_AUTHENTICATION_CLASSES": (
        "rest_framework_simplejwt.authentication.JWTAuthentication",
        "rest_framework.authentication.SessionAuthentication",  # <--- Essencial para o Admin
    ),
    "DEFAULT_PERMISSION_CLASSES": (
        "rest_framework.permissions.IsAuthenticated",  # Garante que apenas logados podem acessar APIs
    ),
    "DEFAULT_SCHEMA_CLASS": "drf_spectacular.openapi.AutoSchema",
}
SPECTACULAR_SETTINGS = {
    "TITLE": "Minha API",
    "DESCRIPTION": "Documentação da API com Swagger/OpenAPI 3",
    "VERSION": "1.0.0",
    "SERVE_PERMISSIONS": [
        "rest_framework.permissions.IsAuthenticated"
    ],  # Exige autenticação
    "SERVE_AUTHENTICATION": [
        "rest_framework.authentication.SessionAuthentication",  # <--- Essencial para o Swagger
        "rest_framework_simplejwt.authentication.JWTAuthentication",  # Para que o Swagger aceite tokens se forem enviados manualmente
    ],
    "SECURITY": [{"BearerAuth": []}],
    "COMPONENTS": {
        "securitySchemes": {
            "BearerAuth": {
                "type": "http",
                "scheme": "bearer",
                "bearerFormat": "JWT",
                "description": "Token JWT de autenticação. Pode ser usado no botão Authorize.",
            }
        }
    },
    "SWAGGER_UI_SETTINGS": {
        "deepLinking": True,
        "persistAuthorization": True,
        "displayRequestDuration": True,
        "filter": True,
        "docExpansion": "none",
    },
}
SIMPLE_JWT = {
    "ACCESS_TOKEN_LIFETIME": timedelta(minutes=60),  # Tempo de vida do token de acesso
    "REFRESH_TOKEN_LIFETIME": timedelta(days=7),  # Tempo de vida do token de refresh
    "ROTATE_REFRESH_TOKENS": False,
    "BLACKLIST_AFTER_ROTATION": False,
    "UPDATE_LAST_LOGIN": False,
    "ALGORITHM": "HS256",
    "SIGNING_KEY": SECRET_KEY,  # Reutiliza sua SECRET_KEY do Django (essencial!)
    "VERIFYING_KEY": None,
    "AUDIENCE": None,
    "ISSUER": None,
    "JWK_URL": None,
    "LEEWAY": 0,
    "AUTH_HEADER_TYPES": ("Bearer",),
    "AUTH_HEADER_NAME": "HTTP_AUTHORIZATION",
    "USER_ID_FIELD": "id",
    "USER_ID_CLAIM": "user_id",
    "USER_AUTHENTICATION_RULE": "rest_framework_simplejwt.authentication.default_user_authentication_rule",
    "AUTH_TOKEN_CLASSES": ("rest_framework_simplejwt.tokens.AccessToken",),
    "TOKEN_TYPE_CLAIM": "token_type",
    "TOKEN_USER_CLASS": "rest_framework_simplejwt.models.TokenUser",
    "JTI_CLAIM": "jti",
    "SLIDING_TOKEN_LIFETIME": timedelta(minutes=5),
    "SLIDING_TOKEN_REFRESH_LIFETIME": timedelta(days=1),
}

# Configuração do banco de dados
ENVIRONMENT = os.getenv("ENVIRONMENT", "local")

MIDDLEWARE.insert(0, "corsheaders.middleware.CorsMiddleware")

# Configuração do banco de dados usando dj_database_url
DATABASES = {"default": dj_database_url.config(default=os.getenv("DATABASE_URL"))}


# Validação de senha
AUTH_PASSWORD_VALIDATORS = [
    {
        "NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator"
    },
    {"NAME": "django.contrib.auth.password_validation.MinimumLengthValidator"},
    {"NAME": "django.contrib.auth.password_validation.CommonPasswordValidator"},
    {"NAME": "django.contrib.auth.password_validation.NumericPasswordValidator"},
]

# Internacionalização
LANGUAGE_CODE = "en-us"
TIME_ZONE = "UTC"
USE_I18N = True
USE_TZ = True

# Arquivos estáticos
STATIC_URL = "/static/"
STATIC_ROOT = os.path.join(BASE_DIR, "staticfiles")

# Configuração de arquivos estáticos para produção
STATICFILES_STORAGE = "whitenoise.storage.CompressedManifestStaticFilesStorage"

# Diretórios de arquivos estáticos
STATICFILES_DIRS = []
if DEBUG:
    STATICFILES_DIRS = [os.path.join(BASE_DIR, "static")]

# Configurações de segurança para produção
if not DEBUG:
    SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
    SECURE_SSL_REDIRECT = True
    SESSION_COOKIE_SECURE = True
    CSRF_COOKIE_SECURE = True
    SECURE_BROWSER_XSS_FILTER = True
    SECURE_CONTENT_TYPE_NOSNIFF = True

AUTH_USER_MODEL = "accounts.User"
