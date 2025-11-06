# Estrutura do Projeto Combo Tech

## 📂 Árvore de Diretórios

```
Combo Tech/
│
├── 📄 .gitignore                    # Arquivos ignorados pelo Git
├── 📄 README.md                     # Documentação principal do projeto
│
├── 📁 public/                       # Páginas HTML acessíveis publicamente
│   ├── 🌐 index.html               # Página de login (ponto de entrada)
│   ├── 🌐 dashboard.html           # Dashboard principal com estatísticas
│   ├── 🌐 profile.html             # Página de perfil do usuário
│   ├── 🌐 tasks.html               # Gerenciador de tarefas
│   └── 🌐 settings.html            # Configurações do sistema
│
└── 📁 src/                          # Código fonte e recursos
    │
    ├── 📁 css/                      # Folhas de estilo
    │   ├── 🎨 login.css            # Estilos da página de login
    │   ├── 🎨 dashboard.css        # Estilos do dashboard
    │   ├── 🎨 profile.css          # Estilos da página de perfil
    │   ├── 🎨 tasks.css            # Estilos do gerenciador de tarefas
    │   ├── 🎨 settings.css         # Estilos da página de configurações
    │   └── 🎨 dark-theme.css       # Tema escuro (aplicado globalmente)
    │
    ├── 📁 js/                       # Scripts JavaScript
    │   ├── ⚙️ app.js               # Lógica de autenticação e login
    │   ├── ⚙️ dashboard.js         # Funcionalidades do dashboard
    │   ├── ⚙️ profile.js           # Funcionalidades do perfil
    │   ├── ⚙️ tasks.js             # Gerenciamento de tarefas
    │   └── ⚙️ settings.js          # Controle de configurações
    │
    └── 📁 images/                   # Recursos visuais
        ├── 🖼️ logo.png             # Logotipo da aplicação
        └── 🖼️ user.png             # Avatar padrão do usuário
```

## 🔗 Relacionamento entre Arquivos

### 1️⃣ index.html (Login)
```
index.html
├── → src/css/login.css          (Estilos)
├── → src/css/dark-theme.css     (Tema escuro)
├── → src/js/app.js              (Lógica de login)
├── → src/images/logo.png        (Logo)
└── → src/images/user.png        (Ícone de usuário)
```

### 2️⃣ dashboard.html (Dashboard)
```
dashboard.html
├── → src/css/dashboard.css      (Estilos)
├── → src/css/dark-theme.css     (Tema escuro)
├── → src/js/dashboard.js        (Lógica)
├── → src/images/logo.png        (Logo sidebar)
└── → src/images/user.png        (Avatar usuário)
```

### 3️⃣ profile.html (Perfil)
```
profile.html
├── → src/css/dashboard.css      (Estilos base)
├── → src/css/profile.css        (Estilos específicos)
├── → src/css/dark-theme.css     (Tema escuro)
├── → src/js/dashboard.js        (Funcionalidades base)
├── → src/js/profile.js          (Lógica específica)
├── → src/images/logo.png        (Logo sidebar)
└── → src/images/user.png        (Avatar)
```

### 4️⃣ tasks.html (Tarefas)
```
tasks.html
├── → src/css/dashboard.css      (Estilos base)
├── → src/css/tasks.css          (Estilos específicos)
├── → src/css/dark-theme.css     (Tema escuro)
├── → src/js/dashboard.js        (Funcionalidades base)
├── → src/js/tasks.js            (Gerenciamento de tarefas)
└── → src/images/logo.png        (Logo sidebar)
```

### 5️⃣ settings.html (Configurações)
```
settings.html
├── → src/css/dashboard.css      (Estilos base)
├── → src/css/settings.css       (Estilos específicos)
├── → src/css/dark-theme.css     (Tema escuro)
├── → src/js/dashboard.js        (Funcionalidades base)
├── → src/js/settings.js         (Controles de configuração)
└── → src/images/logo.png        (Logo sidebar)
```

## 📊 Fluxo da Aplicação

```
1. Usuário acessa index.html (Login)
           ↓
2. Preenche credenciais
           ↓
3. app.js valida e armazena no localStorage
           ↓
4. Redireciona para dashboard.html
           ↓
5. Dashboard carrega dados do localStorage
           ↓
6. Usuário navega entre páginas via sidebar:
   - profile.html (Perfil)
   - tasks.html (Tarefas)
   - settings.html (Configurações)
           ↓
7. Cada página mantém estado via localStorage
           ↓
8. Botão "Sair" limpa localStorage e volta para login
```

## 🎨 Sistema de Temas

```
Detecção de Tema (em cada HTML):
├── Verifica localStorage["theme-select"]
├── Opções: "light" | "dark" | "auto"
│
├── Se "dark"
│   └── Aplica dark-theme.css
│
├── Se "auto"
│   └── Verifica prefers-color-scheme do sistema
│       └── Se dark → Aplica dark-theme.css
│
└── Se "light" (padrão)
    └── Usa estilos padrão
```

## 💾 Armazenamento Local (localStorage)

```javascript
Dados Armazenados:
├── "username"           // Nome do usuário logado
├── "isLoggedIn"         // Status de autenticação
├── "theme-select"       // Preferência de tema
├── "tasks"              // Array de tarefas
├── "userProfile"        // Dados do perfil
└── "settings"           // Configurações do usuário
```

## 🎯 Padrões de Nomenclatura

### Arquivos HTML
- **Padrão**: `nome-da-pagina.html`
- **Localização**: `public/`
- **Exemplo**: `dashboard.html`, `settings.html`

### Arquivos CSS
- **Padrão**: `nome-descritivo.css`
- **Localização**: `src/css/`
- **Exemplo**: `login.css`, `dark-theme.css`

### Arquivos JavaScript
- **Padrão**: `nome-funcionalidade.js`
- **Localização**: `src/js/`
- **Exemplo**: `app.js`, `tasks.js`

### Imagens
- **Padrão**: `nome-descritivo.extensao`
- **Localização**: `src/images/`
- **Exemplo**: `logo.png`, `user.png`

## 🔄 Convenções de Código

### HTML
- Indentação: 4 espaços
- Atributos: aspas duplas
- Idioma: `lang="pt-br"`
- Encoding: `UTF-8`

### CSS
- Indentação: 4 espaços ou 2 espaços (consistente)
- Seletores: kebab-case
- Propriedades: ordenadas alfabeticamente (recomendado)

### JavaScript
- Indentação: 4 espaços
- Variáveis: camelCase
- Constantes: UPPER_CASE
- Funções: camelCase
- Comentários: descritivos e concisos

## 📝 Melhorias Implementadas

✅ **Estrutura Profissional**
- Separação clara de recursos
- Nomenclatura padronizada
- Documentação completa

✅ **Código Limpo**
- Remoção de duplicações
- Indentação consistente
- Espaçamento correto

✅ **Manutenibilidade**
- Caminhos relativos corretos
- Comentários úteis
- Estrutura escalável

✅ **Performance**
- Carregamento otimizado
- Scripts com defer
- CSS modular

✅ **Acessibilidade**
- Atributos alt em imagens
- Estrutura semântica
- Navegação clara

## 🚀 Próximos Passos Sugeridos

1. **Backend Integration**
   - Implementar API REST
   - Banco de dados
   - Autenticação JWT

2. **Build Process**
   - Minificação CSS/JS
   - Otimização de imagens
   - Bundling

3. **Testing**
   - Testes unitários
   - Testes de integração
   - Testes E2E

4. **CI/CD**
   - Pipeline de deploy
   - Testes automatizados
   - Versionamento

5. **Features**
   - PWA (Progressive Web App)
   - Notificações push
   - Modo offline

---

**Última atualização:** 06 Nov 2025
**Versão:** 1.0.0
