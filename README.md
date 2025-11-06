# Combo Tech - Dashboard Web Application

## 📋 Descrição
Sistema de dashboard web completo com autenticação, perfil de usuário, gerenciamento de tarefas e configurações personalizáveis. Interface moderna e responsiva com suporte a tema escuro.

## 🚀 Funcionalidades

- ✅ **Autenticação de Usuário**: Tela de login com animações suaves
- 📊 **Dashboard**: Visão geral com estatísticas e atividades recentes
- 👤 **Perfil**: Gerenciamento de informações pessoais e habilidades
- 📋 **Tarefas**: Sistema completo de gerenciamento de tarefas com prioridades
- ⚙️ **Configurações**: Personalização de tema, idioma, notificações e privacidade
- 🌙 **Tema Escuro**: Suporte completo a modo claro/escuro/automático

## 📁 Estrutura do Projeto

```
Combo Tech/
├── public/                      # Arquivos HTML públicos
│   ├── index.html              # Página de login
│   ├── dashboard.html          # Dashboard principal
│   ├── profile.html            # Página de perfil
│   ├── tasks.html              # Gerenciador de tarefas
│   └── settings.html           # Página de configurações
│
├── src/                        # Código fonte
│   ├── css/                    # Folhas de estilo
│   │   ├── css.css            # Estilos da página de login
│   │   ├── dashboard.css      # Estilos do dashboard
│   │   ├── profile.css        # Estilos do perfil
│   │   ├── tasks.css          # Estilos das tarefas
│   │   ├── settings.css       # Estilos das configurações
│   │   └── dark-theme.css     # Tema escuro
│   │
│   ├── js/                     # Scripts JavaScript
│   │   ├── app.js             # Lógica de autenticação
│   │   ├── dashboard.js       # Lógica do dashboard
│   │   ├── profile.js         # Lógica do perfil
│   │   ├── tasks.js           # Lógica de tarefas
│   │   └── settings.js        # Lógica de configurações
│   │
│   └── images/                 # Recursos de imagem
│       ├── logo.png           # Logo da aplicação
│       └── user.png           # Avatar padrão do usuário
│
└── README.md                   # Este arquivo
```

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Estilização moderna com animações
- **JavaScript (Vanilla)**: Lógica da aplicação
- **LocalStorage**: Armazenamento de dados do cliente

## 📦 Como Usar

### Pré-requisitos
- Navegador web moderno (Chrome, Firefox, Edge, Safari)
- Servidor web local (opcional, para desenvolvimento)

### Instalação

1. Clone o repositório ou baixe os arquivos
```bash
git clone [seu-repositorio]
cd "Combo Tech"
```

2. Abra o arquivo `public/index.html` no seu navegador ou use um servidor local:

**Usando Python:**
```bash
python -m http.server 8000
```

**Usando Node.js (http-server):**
```bash
npx http-server -p 8000
```

3. Acesse `http://localhost:8000/public/index.html`

### Credenciais de Teste
- O sistema aceita qualquer usuário/senha preenchidos
- Os dados são armazenados localmente no navegador

## 💡 Características Técnicas

### Responsividade
- Layout adaptável para desktop, tablet e mobile
- Sidebar colapsável em telas menores

### Temas
- **Claro**: Tema padrão
- **Escuro**: Modo noturno confortável
- **Automático**: Segue preferência do sistema

### Performance
- Carregamento rápido com CSS/JS otimizados
- Uso de `defer` para scripts não-bloqueantes
- Animações CSS nativas

### Armazenamento Local
- Preferências de tema
- Dados de usuário
- Lista de tarefas
- Configurações personalizadas

## 🎨 Personalizações

### Modificar Cores
Edite as variáveis CSS em `src/css/[arquivo].css`:
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    /* ... outras variáveis */
}
```

### Adicionar Novas Páginas
1. Crie o HTML em `public/`
2. Adicione os estilos em `src/css/`
3. Adicione a lógica em `src/js/`
4. Atualize o menu lateral nas páginas existentes

## 🐛 Correções Realizadas

### Estrutura
- ✅ Reorganização profissional de diretórios
- ✅ Separação clara de recursos (HTML, CSS, JS, imagens)

### Código
- ✅ Caminhos corrigidos para nova estrutura
- ✅ Indentação padronizada
- ✅ Remoção de código duplicado
- ✅ Scripts de tema unificados
- ✅ Espaçamento CSS corrigido

### Performance
- ✅ Remoção de links CSS duplicados
- ✅ Otimização de carregamento de scripts
- ✅ Carregamento condicional do tema escuro

## 📝 Páginas

### 1. Login (`index.html`)
- Formulário de autenticação
- Animações de entrada suaves
- Validação de campos
- Transição animada para dashboard

### 2. Dashboard (`dashboard.html`)
- Cards de estatísticas
- Atividades recentes
- Notificações
- Menu lateral navegável

### 3. Perfil (`profile.html`)
- Informações pessoais editáveis
- Estatísticas do usuário
- Bio/sobre
- Tags de habilidades

### 4. Tarefas (`tasks.html`)
- Adicionar/editar/excluir tarefas
- Sistema de prioridades
- Filtros (todas, pendentes, concluídas)
- Contador de tarefas

### 5. Configurações (`settings.html`)
- Aparência (tema, idioma, animações)
- Conta e segurança
- Notificações
- Privacidade e dados
- Opções avançadas

## 🔒 Segurança

⚠️ **Nota**: Esta é uma aplicação de demonstração. Para uso em produção:
- Implemente autenticação real no backend
- Use HTTPS
- Valide dados no servidor
- Implemente proteção CSRF
- Hash de senhas com bcrypt ou similar

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:
1. Fazer fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abrir um Pull Request

## 📄 Licença

Este projeto está sob licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 👨‍💻 Desenvolvedor

**Kauan Kaled**
- Versão: 1.0.0
- Última atualização: 06 Nov 2025

## 📞 Suporte

Para reportar bugs ou sugerir melhorias, abra uma issue no repositório do projeto.

---

⭐ Se este projeto foi útil, considere dar uma estrela!
