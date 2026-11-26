# Portal do Ingressante UFABC

Protótipo interativo de acolhimento e navegação orientada por tarefas para novos estudantes da Universidade Federal do ABC (UFABC), desenvolvido no âmbito da disciplina de **Interação Humano-Computador (IHC)**.

O objetivo do portal é reduzir a sobrecarga cognitiva e a burocracia do processo de matrícula e primeiros passos na universidade, transformando editais e normas institucionais em uma experiência clara, acessível e focada na ação do estudante.

---

## 1. Princípios de Design e IHC

O projeto foi construído e avaliado com base em três pilares teóricos da área de IHC:

1. **10 Heurísticas de Usabilidade (Jakob Nielsen):**
   - *Visibilidade do status:* barras de progresso da trilha e checklist de documentos com persistência local.
   - *Compatibilidade com o mundo real:* vocabulário real do cotidiano universitário (T-P-I, RU, fretado, SIGAA) com siglas expandidas no contexto.
   - *Prevenção de erros:* avisos explícitos e destacados de que a lista é para auto-organização pessoal e não substitui a matrícula oficial nos sistemas da universidade.
   - *Reconhecimento em vez de recordação:* catálogo estruturado dos cursos de ingresso e formações específicas com campi e links oficiais em acordeões; listas de checagem específicas por modalidade de cota.
   - *Design minimalista:* foco em uma próxima ação por tela, ausência de elementos puramente decorativos e política rigorosa de **zero emojis** para eliminar ruído visual.

2. **Princípios Fundamentais do Design (Donald Norman):**
   - *Affordance e Significantes (Signifiers):* estados interativos visíveis (hover, foco acessível), atalho `Ctrl K` sinalizado no cabeçalho e badges institucionais de campus e cota.
   - *Mapeamento Natural (Mapping):* a trilha organiza as etapas na sequência cronológica do calouro (envio de documentos, e-mail institucional, SIGAA, carteirinha, alimentação/transporte e início das aulas).
   - *Restrições (Constraints):* o cartão de ação exige a definição da via de ingresso (SiSU, transferência, etc.) antes de exibir os passos subsequentes, evitando premissas erradas.

3. **Acessibilidade Digital (WCAG 2.2 Nível AA):**
   - *Perceptível:* contraste mínimo superior a 4.5:1 para texto padrão e 3:1 para elementos gráficos, suporte a tema claro/escuro, modo de **Alto Contraste** e controles de redimensionamento de fonte (`A+` / `A-`).
   - *Operável:* link de salto (`skip-link`) para o conteúdo principal, navegação completa por teclado (`Tab`, `Enter`, `Esc`, `Ctrl + K`) sem armadilhas de foco (*focus traps*).
   - *Compreensível:* títulos semânticos ordenados (`h1` a `h4`), atributos `aria-expanded`, `aria-live` e tags `<abbr>` com descrições das siglas.
   - *Robusto:* construído em HTML5 semântico nativo e Vanilla JavaScript, garantindo interpretação correta em leitores de tela (NVDA, TalkBack) sem dependência de frameworks client-side pesados.

---

## 2. Funcionalidades da Interface

- **Início (Orientação por Tarefa):**
  - Três entradas direcionadas: *"Vou começar agora"* (foco imediato no primeiro passo pendente da trilha), *"Já enviei os documentos"* (vai direto para a conferência por modalidade) e *"Tenho uma dúvida"* (abre o FAQ).
  - Cartão contextual de **Sua próxima ação**, que adapta as orientações conforme a via de ingresso (SiSU, Transferência externa ou Outro processo).
- **Trilha do ingressante (8 passos):**
  - Checklist interativo das etapas essenciais do ingresso ao primeiro quadrimestre, com atalhos de orientação, barra de progresso dinâmica e salvamento local no navegador (`localStorage`).
- **Cursos e como se entra:**
  - Apresentação dos 5 cursos de ingresso (`BC&T`, `BC&H`, `LCH`, `LCNE` e `LEILA`) e suas 29 formações específicas organizadas em acordeões por campi (Santo André e São Bernardo do Campo) com links oficiais (`rel="noopener"`).
  - Explicação didática do regime de três quadrimestres letivos por ano e das formas de ingresso (SiSU, PROEP-ABC, vagas olímpicas, transferência externa e egressos interdisciplinares).
- **Por modalidade:**
  - Seleção de perfil por modalidade de ingresso: **Ampla concorrência (AC)**, **Cotas de renda (L1, L2)**, **Pessoas com deficiência (PCD)**, **Ações afirmativas** e **Ingressante noturno**.
  - Checklist de documentos exigidos com contador de progresso em `localStorage`, nota explicativa para L1/L2 e locais físicos de referência no campus (incluindo RU e terminal do fretado intercampi).
- **Notas de corte (cenário simulado 2027):**
  - Consulta interativa de histórico 2023–2026 e cenário simulado para 2027 por curso de ingresso, modalidade (`AC`, `L1`, `PCD`) e intervalo de edições, com gráfico SVG, cartão-resumo, tabela comparativa e exportação da simulação.
- **Dúvidas frequentes (FAQ) e Siglas essenciais:**
  - FAQ com busca textual por palavra-chave e filtros por categoria (`Todas`, `Matrícula`, `Aulas`, `Fretado`, `RU`, `Trocas`).
  - Glossário de siglas essenciais filtrável por `Todos`, `Acadêmico`, `Cursos` e `Campus`.
- **Acessibilidade, Busca Global (`Ctrl K`) e VLibras:**
  - Modal **Preferências de acessibilidade** com controles de Texto, Foco e movimento, Cor e tela, e Toque, zoom e orientação com prévia ao vivo e persistência local.
  - Busca global instantânea (`Ctrl K`) para navegar diretamente para guias, siglas, cursos e perguntas.
  - Botão flutuante **VLibras** integrado ao tradutor em Língua Brasileira de Sinais.

---

## 3. Privacidade e Ética de Dados

- **Estado 100% no cliente:** Todas as preferências (`localStorage`: tema visual, tamanho de fonte, via de ingresso escolhida e itens checados) existem apenas no navegador do estudante. Nenhum dado é enviado a servidores externos.
- **Transparência institucional:** Não são fabricadas certezas. Prazos, convocações e exigências documentais remetem explicitamente aos editais e calendários vigentes da Pró-Reitoria de Graduação (ProGrad).

---

## 4. Estrutura do Repositório

```text
├── index.html                    # Estrutura semântica e acessível do portal
├── app.css                       # Estilização completa, temas e controles de acessibilidade
├── app.js                        # Lógica de interface, cursos, notas simuladas, busca e persistência
├── assets/                       # Recursos estáticos locais da interface
│   ├── vlibras-btn.png           # Ícone do botão flutuante VLibras
│   ├── icon-search.svg           # Ícone da busca global
│   ├── icon-chevron-closed.svg   # Marcador de acordeão fechado
│   └── icon-chevron-open.svg     # Marcador de acordeão aberto
├── README.md                     # Apresentação do projeto e instruções de uso
└── .gitignore                    # Regras de exclusão de arquivos de desenvolvimento
```

---

## 5. Como Executar

Por ser uma aplicação web estática nativa (`HTML5`, `CSS3` e `Vanilla JavaScript`), o protótipo não exige compilação, dependências `npm` ou processos de build.

### Opção A: Execução direta no navegador
Basta abrir o arquivo `index.html` diretamente em qualquer navegador web moderno (Chrome, Firefox, Safari, Edge).

### Opção B: Servidor HTTP estático local
Se desejar rodar através de um servidor local:

```powershell
# Usando npx serve
npx serve .

# Ou usando Python
python -m http.server 8080
```

Em seguida, acesse no navegador: `http://localhost:8080` (ou a porta informada).

---

## 6. Publicação (Vercel e GitHub Pages)

Como a aplicação é 100% estática (`index.html`, `app.css`, `app.js` e `assets/`), ela pode ser publicada diretamente sem etapa de build na **Vercel** ou no **GitHub Pages**:

### Vercel
- Conecte o repositório ao projeto na Vercel (framework `Other` / `null`, diretório raiz `/`) ou publique via Vercel CLI / plugin MCP apontando para os arquivos estáticos da raiz.

### GitHub Pages
1. No repositório no GitHub, acesse **Settings > Pages**.
2. Em **Build and deployment > Source**, selecione **Deploy from a branch**.
3. Escolha a branch `main` e a pasta `/ (root)`.
4. Clique em **Save**. O portal estará publicado e acessível publicamente via HTTPS.

