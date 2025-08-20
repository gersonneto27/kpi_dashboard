# accounts/management/commands/create_test_users.py
from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model

User = get_user_model()

class Command(BaseCommand):
    help = 'Criar usuários de teste'

    def handle(self, *args, **options):
        # Criar usuários de teste
        test_users = [
            {
                'username': 'admin',
                'email': 'admin@aci.com.br',
                'first_name': 'Admin',
                'last_name': 'ACI',
                'password': '123456',
                'role': 'admin',
                'is_staff': True,
                'is_superuser': True,
            },
            {
                'username': 'maria',
                'email': 'maria@aci.com.br',
                'first_name': 'Maria',
                'last_name': 'Oliveira',
                'password': '123456',
                'role': 'manager',
            },
            {
                'username': 'joao',
                'email': 'joao@aci.com.br',
                'first_name': 'João',
                'last_name': 'Silva',
                'password': '123456',
                'role': 'user',
            },
        ]

        for user_data in test_users:
            if not User.objects.filter(email=user_data['email']).exists():
                user = User.objects.create_user(**user_data)
                self.stdout.write(
                    self.style.SUCCESS(f'Usuário {user.email} criado com sucesso!')
                )
            else:
                self.stdout.write(
                    self.style.WARNING(f'Usuário {user_data["email"]} já existe!')
                )