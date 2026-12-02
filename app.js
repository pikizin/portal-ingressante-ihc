/**
 * UFABC INGRESSA - INTERFACE INTERATIVA (VERSAO FINAL FIGMA)
 * Disciplina: Interacao Humano-Computador (IHC)
 * Sem emojis. Icones vetoriais SVG, simbolos tipograficos e WCAG 2.2 AA.
 */

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initHome();
  initChecklist();
  initNextAction();
  initCursos();
  initModalidades();
  initNotasCorte();
  initFaq();
  initGlossary();
  initGlobalSearch();
  initAccessibility();
  initVLibras();
});

function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

/* ==========================================================================
   1. NAVEGACAO ENTRE ABAS
   ========================================================================== */
function irParaSecao(targetId, options = {}) {
  const destino = document.querySelector(`.nav-item-btn[data-target="${targetId}"]`);
  if (!destino) return;
  destino.click();
  const focusTarget = options.focusSelector
    ? document.querySelector(options.focusSelector)
    : document.querySelector(`#${targetId} h2`);
  if (focusTarget) {
    focusTarget.tabIndex = -1;
    focusTarget.focus({ preventScroll: Boolean(options.scrollIntoView) });
    if (options.scrollIntoView) {
      focusTarget.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
}

function irParaPasso(id) {
  const itemEl = document.getElementById(`item_${id}`);
  if (!itemEl) return;
  const navTrilha = document.querySelector('.nav-item-btn[data-target="tabChecklist"]');
  if (navTrilha) navTrilha.click();
  document.querySelectorAll("#checklistItemsList .checklist-item.is-next").forEach(el => {
    el.classList.remove("is-next");
  });
  itemEl.classList.add("is-next");
  const checkbox = itemEl.querySelector("input");
  if (checkbox) checkbox.focus({ preventScroll: true });
  window.requestAnimationFrame(() => {
    itemEl.scrollIntoView({ block: "center", behavior: "smooth" });
  });
}

function initNavigation() {
  const navButtons = document.querySelectorAll(".nav-item-btn");
  const contentSections = document.querySelectorAll(".content-section");
  const brandBtn = document.getElementById("brandHomeBtn");
  const goCampusBtn = document.getElementById("btnGoCampus");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileMenuCloseBtn = document.getElementById("mobileMenuCloseBtn");
  const mobileNavBackdrop = document.getElementById("mobileNavBackdrop");
  const appSidebar = document.getElementById("appSidebar");

  function closeMobileMenu({ restoreFocus = false } = {}) {
    if (!appSidebar || !appSidebar.classList.contains("open")) return;
    appSidebar.classList.remove("open");
    if (mobileNavBackdrop) mobileNavBackdrop.classList.remove("open");
    document.body.classList.remove("mobile-nav-open");
    if (mobileMenuBtn) {
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      if (restoreFocus) mobileMenuBtn.focus();
    }
  }

  function openMobileMenu() {
    if (!appSidebar) return;
    appSidebar.classList.add("open");
    if (mobileNavBackdrop) mobileNavBackdrop.classList.add("open");
    document.body.classList.add("mobile-nav-open");
    if (mobileMenuBtn) mobileMenuBtn.setAttribute("aria-expanded", "true");
    const activeItem = appSidebar.querySelector(".nav-item-btn.active") || mobileMenuCloseBtn;
    if (activeItem) activeItem.focus();
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => {
      if (appSidebar && appSidebar.classList.contains("open")) {
        closeMobileMenu({ restoreFocus: true });
      } else {
        openMobileMenu();
      }
    });
  }

  if (mobileMenuCloseBtn) {
    mobileMenuCloseBtn.addEventListener("click", () => closeMobileMenu({ restoreFocus: true }));
  }

  if (mobileNavBackdrop) {
    mobileNavBackdrop.addEventListener("click", () => closeMobileMenu({ restoreFocus: true }));
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && appSidebar && appSidebar.classList.contains("open")) {
      closeMobileMenu({ restoreFocus: true });
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) closeMobileMenu();
  });

  document.querySelectorAll("[data-mobile-font]").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetBtn = btn.dataset.mobileFont === "inc"
        ? document.getElementById("btnFontIncrease")
        : document.getElementById("btnFontDecrease");
      if (targetBtn) targetBtn.click();
    });
  });

  navButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");

      navButtons.forEach(b => {
        b.classList.remove("active");
        b.removeAttribute("aria-current");
      });
      contentSections.forEach(sec => sec.classList.remove("active"));

      btn.classList.add("active");
      btn.setAttribute("aria-current", "page");

      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.classList.add("active");
      }

      closeMobileMenu();
    });
  });

  if (brandBtn) {
    brandBtn.addEventListener("click", () => {
      closeMobileMenu();
      irParaSecao("tabHome", { focusSelector: "#heroTitle" });
    });
  }

  document.querySelectorAll("[data-go-to]").forEach(btn => {
    btn.addEventListener("click", () => {
      irParaSecao(btn.dataset.goTo);
    });
  });

  if (goCampusBtn) {
    goCampusBtn.addEventListener("click", () => {
      const extrasGrid = document.getElementById("campusExtrasGrid");
      const toggleExtrasBtn = document.getElementById("btnToggleCampusExtras");
      if (extrasGrid && toggleExtrasBtn) {
        extrasGrid.hidden = false;
        toggleExtrasBtn.setAttribute("aria-expanded", "true");
        toggleExtrasBtn.textContent = "Ocultar locais";
      }
      irParaSecao("tabModalidades", { focusSelector: "#modLocaisHeading", scrollIntoView: true });
    });
  }
}

/* ==========================================================================
   1b. TELA INICIAL (HOME): TRES ENTRADAS
   ========================================================================== */
function initHome() {
  const escolhas = document.querySelectorAll("[data-home-choice]");
  if (!escolhas.length) return;

  escolhas.forEach(btn => {
    btn.addEventListener("click", () => {
      const escolha = btn.dataset.homeChoice;
      if (escolha === "comecar") {
        const pendente = proximoPassoPendente();
        if (pendente) irParaPasso(pendente.id);
        else irParaSecao("tabChecklist");
        return;
      }
      if (escolha === "documentos") {
        irParaSecao("tabModalidades");
        return;
      }
      irParaSecao("tabFaq");
    });
  });
}

/* ==========================================================================
   2. TRILHA DO INGRESSANTE (CHECKLIST ONBOARDING)
   ========================================================================== */
const CHECKLIST_ITEMS = [
  { id: "step_doc", title: "Envio de documentos para matrícula", desc: "Digitalizar RG, Histórico Escolar, Certificado de Conclusão e documentos de cotas (se aplicável).", category: "Pré-ingresso" },
  { id: "step_email", title: "Criação do e-mail institucional", desc: "Ativar a conta @aluno.ufabc.edu.br no portal do NTI para ter acesso aos sistemas e benefícios.", category: "Acesso" },
  { id: "step_sigaa", title: "Acesso ao SIGAA / portal do aluno", desc: "Primeiro login para verificar as disciplinas atribuídas automaticamente no 1º quadrimestre.", category: "Acadêmico" },
  { id: "step_carteirinha", title: "Solicitação da carteirinha estudantil", desc: "Emitir o cartão de identificação estudantil físico/digital para acesso às catracas e bibliotecas.", category: "Campus" },
  { id: "step_fretado", title: "Cadastramento no fretado intercampi", desc: "Entender os horários da linha de ônibus gratuita entre os campi Santo André e São Bernardo.", category: "Transporte" },
  { id: "step_ru", title: "Primeiro almoço no Restaurante Universitário", desc: "Conhecer o RU, adquirir créditos e verificar o cardápio semanal nutricional subsidiado.", category: "Alimentação" },
  { id: "step_tpi", title: "Compreensão da fórmula T-P-I", desc: "Compreender as horas de aula teórica, prática e dedicação individual esperadas.", category: "Sobrevivência" },
  { id: "step_bloco_a", title: "Tour das torres do Bloco A", desc: "Descobrir as conexões das Torres 1, 2 e 3 nos andares 0, 1 e 2 do Campus Santo André.", category: "Campus" }
];

function lerChecklistSalvo() {
  try {
    return JSON.parse(localStorage.getItem("ufabc_checklist_progress") || "{}");
  } catch {
    return {};
  }
}

function initChecklist() {
  const container = document.getElementById("checklistItemsList");
  if (!container) return;

  const savedState = lerChecklistSalvo();
  container.innerHTML = "";

  CHECKLIST_ITEMS.forEach(item => {
    const isChecked = !!savedState[item.id];
    const itemEl = document.createElement("div");
    itemEl.className = `checklist-item ${isChecked ? "completed" : ""}`;
    itemEl.id = `item_${item.id}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = item.id;
    checkbox.checked = isChecked;
    checkbox.setAttribute("aria-label", item.title);

    const content = document.createElement("div");
    content.className = "checklist-content";

    const label = document.createElement("label");
    label.className = "checklist-title";
    label.htmlFor = item.id;
    label.textContent = item.title;

    const desc = document.createElement("div");
    desc.className = "checklist-desc";
    desc.textContent = item.desc;

    content.append(label, desc);

    const badge = document.createElement("span");
    badge.className = "checklist-badge";
    badge.textContent = item.category;

    checkbox.addEventListener("change", (e) => {
      const currentState = lerChecklistSalvo();
      currentState[item.id] = e.target.checked;
      localStorage.setItem("ufabc_checklist_progress", JSON.stringify(currentState));
      itemEl.classList.toggle("completed", e.target.checked);
      updateProgressDisplay();
    });

    itemEl.append(checkbox, content, badge);
    container.appendChild(itemEl);
  });

  updateProgressDisplay();
}

function updateProgressDisplay() {
  const savedState = lerChecklistSalvo();
  const total = CHECKLIST_ITEMS.length;
  const completed = CHECKLIST_ITEMS.filter(item => Boolean(savedState[item.id])).length;
  const percentage = Math.round((completed / total) * 100);

  const textEl = document.getElementById("heroProgressText");
  const subEl = document.getElementById("heroProgressSub");
  const trailText = document.getElementById("trailProgressText");
  const trailFill = document.getElementById("trailProgressFill");

  if (textEl) textEl.textContent = `${completed} de ${total} passos concluídos`;
  if (trailText) trailText.textContent = `${completed} de ${total} passos concluídos`;
  if (trailFill) trailFill.style.width = `${percentage}%`;

  if (subEl) {
    if (percentage === 100) {
      subEl.textContent = " · Todos os passos concluídos";
    } else if (percentage >= 50) {
      subEl.textContent = " · Mais da metade do acolhimento concluído";
    } else {
      subEl.textContent = " · Etapas iniciais em andamento";
    }
  }

  refreshNextAction();
}

/* ==========================================================================
   2b. PROXIMA ACAO (ORIENTACAO POR TAREFA)
   ========================================================================== */
const VIA_STORAGE_KEY = "ufabc_via_ingresso";
const VIAS_INGRESSO = {
  sisu: { nome: "SiSU (ENEM)" },
  transferencia: { nome: "Transferência externa" },
  outro: { nome: "Outro processo / não sei" }
};
const LINK_CALENDARIOS = "https://prograd.ufabc.edu.br/calendarios";
const LINK_CONTATOS = "https://prograd.ufabc.edu.br/contatos";

function lerViaIngresso() {
  const via = localStorage.getItem(VIA_STORAGE_KEY) || "";
  return VIAS_INGRESSO[via] ? via : "";
}

function proximoPassoPendente() {
  const savedState = lerChecklistSalvo();
  return CHECKLIST_ITEMS.find(item => !savedState[item.id]) || null;
}

function refreshNextAction() {
  const titleEl = document.getElementById("nextActionTitle");
  const descEl = document.getElementById("nextActionDesc");
  const controls = document.getElementById("nextActionControls");
  const noteEl = document.getElementById("nextActionNote");
  const openBtn = document.getElementById("nextActionOpen");
  const doneBtn = document.getElementById("nextActionDone");
  if (!titleEl || !descEl || !controls || !openBtn || !doneBtn) return;

  const via = lerViaIngresso();
  const pendente = proximoPassoPendente();

  document.querySelectorAll("#viaSelector [data-via]").forEach(btn => {
    const key = btn.dataset.via;
    const ativo = key === via;
    const baseLabel = VIAS_INGRESSO[key] ? VIAS_INGRESSO[key].nome : "";
    btn.classList.toggle("active", ativo);
    btn.setAttribute("aria-pressed", String(ativo));
    btn.textContent = ativo ? `✓ ${baseLabel} · selecionado` : baseLabel;
  });

  doneBtn.hidden = !via || via === "outro" || !pendente;

  if (!via) {
    titleEl.textContent = "Diga como você ingressa na UFABC";
    descEl.textContent = "Isso muda os documentos e os prazos que você precisa conferir. A escolha fica salva apenas neste navegador.";
    controls.hidden = true;
    if (noteEl) noteEl.textContent = "";
    return;
  }

  controls.hidden = false;

  if (via === "outro") {
    titleEl.textContent = "Confirme seu processo no edital oficial";
    descEl.textContent = "Ainda não temos uma lista específica para o seu processo de ingresso neste protótipo. Consulte o edital do seu processo e fale com a ProGrad.";
    openBtn.textContent = "Abrir contatos oficiais";
    if (noteEl) noteEl.textContent = "O protótipo não confirma matrícula nem prazos.";
    return;
  }

  if (!pendente) {
    titleEl.textContent = "Você marcou todos os passos desta lista";
    descEl.textContent = "Confira o calendário acadêmico oficial para as datas do seu quadrimestre. As datas podem mudar.";
    openBtn.textContent = "Abrir calendário oficial";
    if (noteEl) noteEl.textContent = "Lista do protótipo: não substitui o calendário nem o edital.";
    return;
  }

  titleEl.textContent = pendente.title;
  descEl.textContent = pendente.desc;
  openBtn.textContent = "Abrir este passo";
  if (noteEl) {
    const savedState = lerChecklistSalvo();
    const restantes = CHECKLIST_ITEMS.filter(item => !savedState[item.id]).length;
    noteEl.textContent = `Via escolhida: ${VIAS_INGRESSO[via].nome}. ${restantes} de ${CHECKLIST_ITEMS.length} passos pendentes.`;
  }
}

function initNextAction() {
  const selector = document.getElementById("viaSelector");
  const openBtn = document.getElementById("nextActionOpen");
  const doneBtn = document.getElementById("nextActionDone");
  if (!selector || !openBtn || !doneBtn) return;

  selector.querySelectorAll("[data-via]").forEach(btn => {
    btn.addEventListener("click", () => {
      localStorage.setItem(VIA_STORAGE_KEY, btn.dataset.via);
      refreshNextAction();
    });
  });

  openBtn.addEventListener("click", () => {
    const via = lerViaIngresso();
    const pendente = proximoPassoPendente();
    if (!via || via === "outro" || !pendente) {
      window.open(via === "outro" ? LINK_CONTATOS : LINK_CALENDARIOS, "_blank", "noopener");
      return;
    }
    irParaPasso(pendente.id);
  });

  doneBtn.addEventListener("click", () => {
    const pendente = proximoPassoPendente();
    if (!pendente) return;
    const savedState = lerChecklistSalvo();
    savedState[pendente.id] = true;
    localStorage.setItem("ufabc_checklist_progress", JSON.stringify(savedState));
    const checkbox = document.getElementById(pendente.id);
    if (checkbox) checkbox.checked = true;
    const itemEl = document.getElementById(`item_${pendente.id}`);
    if (itemEl) {
      itemEl.classList.add("completed");
      itemEl.classList.remove("is-next");
    }
    updateProgressDisplay();
  });

  refreshNextAction();
}

/* ==========================================================================
   3. CURSOS: INGRESSO E FORMACAO ESPECIFICA
   Fonte: https://prograd.ufabc.edu.br/cursos
   ========================================================================== */
const CURSOS_INGRESSO = [
  {
    id: "bct",
    sigla: "BC&T",
    nome: "Bacharelado em Ciência e Tecnologia",
    url: "https://prograd.ufabc.edu.br/bct",
    campi: "Santo André e São Bernardo do Campo",
    duracao: "3 anos previstos (9 quadrimestres)",
    grupos: [
      { titulo: "Bacharelados · Santo André", itens: [["Biotecnologia", "bb"], ["Ciência da Computação", "bcc"], ["Ciência de Dados", "bcd"], ["Ciências Biológicas", "bcb"], ["Física", "bfis"], ["Matemática", "bm"], ["Química", "bq"]] },
      { titulo: "Bacharelados · São Bernardo do Campo", itens: [["Neurociência", "bn"]] },
      { titulo: "Engenharias · Santo André", itens: [["Ambiental e Urbana", "eau"], ["Energia", "ee"], ["Informação", "ei"], ["Instrumentação, Automação e Robótica", "eiar"], ["Materiais", "em"]] },
      { titulo: "Engenharias · São Bernardo do Campo", itens: [["Aeroespacial", "ea"], ["Biomédica", "eb"], ["Gestão", "eg"]] }
    ]
  },
  {
    id: "bch",
    sigla: "BC&H",
    nome: "Bacharelado em Ciências e Humanidades",
    url: "https://prograd.ufabc.edu.br/bch",
    campi: "São Bernardo do Campo",
    duracao: "3 anos previstos (9 quadrimestres)",
    grupos: [
      { titulo: "Bacharelados · São Bernardo do Campo", itens: [["Ciências Econômicas", "bce"], ["Filosofia", "bfil"], ["Planejamento Territorial", "bpt"], ["Políticas Públicas", "bpp"], ["Relações Internacionais", "bri"]] }
    ]
  },
  {
    id: "lch",
    sigla: "LCH",
    nome: "Licenciatura em Ciências Humanas",
    url: "https://prograd.ufabc.edu.br/lch",
    campi: "São Bernardo do Campo",
    duracao: "4 anos previstos (12 quadrimestres)",
    grupos: [
      { titulo: "Licenciaturas · São Bernardo do Campo", itens: [["Filosofia", "lfil"], ["Geografia", "lg"], ["História", "lh"]] }
    ]
  },
  {
    id: "lcne",
    sigla: "LCNE",
    nome: "Licenciatura em Ciências Naturais e Exatas",
    url: "https://prograd.ufabc.edu.br/lcne",
    campi: "Santo André",
    duracao: "4 anos previstos (12 quadrimestres)",
    grupos: [
      { titulo: "Licenciaturas · Santo André", itens: [["Ciências Biológicas", "lcb"], ["Física", "lfis"], ["Matemática", "lm"], ["Química", "lq"]] }
    ]
  },
  {
    id: "leila",
    sigla: "LEILA",
    nome: "Licenciatura em Educação das Infâncias, Linguagens e Artes",
    url: "https://prograd.ufabc.edu.br/leila",
    campi: "Santo André",
    duracao: "Prazo no projeto pedagógico do curso",
    grupos: [
      { titulo: "Licenciatura · Santo André", itens: [["Pedagogia", "lp"]] }
    ]
  }
];

function initCursos() {
  const lista = document.getElementById("courseList");
  if (!lista) return;

  lista.innerHTML = "";

  CURSOS_INGRESSO.forEach(curso => {
    const totalFormacoes = curso.grupos.reduce((soma, grupo) => soma + grupo.itens.length, 0);

    const detalhe = document.createElement("details");
    detalhe.className = "course-item";
    detalhe.id = `curso_${curso.id}`;

    const resumo = document.createElement("summary");

    const marker = document.createElement("span");
    marker.className = "course-marker";
    marker.setAttribute("aria-hidden", "true");

    const imgClosed = document.createElement("img");
    imgClosed.className = "chevron-closed";
    imgClosed.src = "assets/icon-chevron-closed.svg";
    imgClosed.alt = "";
    imgClosed.width = 9;
    imgClosed.height = 22;

    const imgOpen = document.createElement("img");
    imgOpen.className = "chevron-open";
    imgOpen.src = "assets/icon-chevron-open.svg";
    imgOpen.alt = "";
    imgOpen.width = 10;
    imgOpen.height = 21;

    marker.append(imgClosed, imgOpen);

    const titulo = document.createElement("span");
    titulo.className = "course-item-title";
    titulo.textContent = `${curso.sigla} · ${curso.nome}`;

    const meta = document.createElement("span");
    meta.className = "course-item-meta";
    const rotulo = totalFormacoes === 1 ? "formação" : "formações";
    meta.textContent = `${totalFormacoes} ${rotulo} · ${curso.campi}`;

    resumo.append(marker, titulo, meta);

    const corpo = document.createElement("div");
    corpo.className = "course-item-body";

    const linha = document.createElement("p");
    linha.className = "course-item-summary";
    const linkCurso = document.createElement("a");
    linkCurso.href = curso.url;
    linkCurso.target = "_blank";
    linkCurso.rel = "noopener";
    linkCurso.textContent = "Página oficial do curso";
    linha.append(`${curso.duracao}. `, linkCurso);
    corpo.appendChild(linha);

    curso.grupos.forEach(grupo => {
      const grupoTitulo = document.createElement("p");
      grupoTitulo.className = "course-group-title";
      grupoTitulo.textContent = grupo.titulo;

      const itens = document.createElement("ul");
      itens.className = "course-tags";
      grupo.itens.forEach(([nomeFormacao, slug]) => {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = `https://prograd.ufabc.edu.br/cursos/${slug}`;
        link.target = "_blank";
        link.rel = "noopener";
        link.textContent = nomeFormacao;
        item.appendChild(link);
        itens.appendChild(item);
      });

      corpo.append(grupoTitulo, itens);
    });

    detalhe.append(resumo, corpo);
    lista.appendChild(detalhe);
  });
}

/* ==========================================================================
   4. POR MODALIDADE & LUGARES NO CAMPUS
   ========================================================================== */
const MODALIDADES_CONFIG = {
  ac: {
    nome: "Ampla concorrência (AC)",
    sub: "Sem reserva de vagas",
    docs: [
      "Documento de identidade oficial com foto (RG ou CNH)",
      "Certificado de conclusão do ensino médio",
      "Histórico escolar completo do ensino médio",
      "Título de eleitor e comprovante de quitação eleitoral",
      "Certificado de quitação do serviço militar (homens de 18 a 45 anos)"
    ],
    locais: [
      { nome: "Comissão de homologação", sala: "Atendimento online via SIGAA / E-mail institucional", desc: "Homologação documental e análise de recursos de matrícula de todas as modalidades: comissao.homologacao@ufabc.edu.br." },
      { nome: "Seção de matrículas e registro acadêmico (ProGrad)", sala: "Campus Santo André - Bloco A, Torre 1, 2º Andar", desc: "Local para retirada de documentos oficiais, declarações de matrícula e certidões acadêmicas." }
    ]
  },
  renda: {
    nome: "Cotas de renda (L1, L2)",
    sub: "Renda per capita até 1 salário mínimo",
    docs: [
      "Todos os documentos básicos da modalidade geral",
      "Formulário socioeconômico de comprovação de renda preenchido",
      "Comprovantes de rendimento de todos os membros do grupo familiar (CTPS, holerites, extratos bancários)",
      "Comprovante de residência atualizado (últimos 3 meses)",
      "Autodeclaração de pertencimento e documentação de ações afirmativas (se L2)"
    ],
    locais: [
      { nome: "Divisão de assuntos comunitários e permanência (ProAP)", sala: "Campus Santo André - Bloco A, Torre 1, 1º Andar", desc: "Gestão dos auxílios estudantis do PAAE: auxílio-permanência, auxílio-alimentação e auxílio-transporte." },
      { nome: "Comissão de homologação", sala: "Atendimento preferencialmente online via SIGAA / E-mail institucional", desc: "Análise e homologação documental de todas as modalidades de ingresso (renda, cotas, heteroidentificação, PCD e ações afirmativas): comissao.homologacao@ufabc.edu.br." }
    ]
  },
  pcd: {
    nome: "Pessoas com deficiência (PCD)",
    sub: "Acessibilidade e necessidades educacionais",
    docs: [
      "Documentação básica de conclusão do ensino médio",
      "Laudo médico pericial recente com CID da condição de deficiência",
      "Relatório descritivo de recursos pedagógicos e de acessibilidade necessários"
    ],
    locais: [
      { nome: "NAE - Núcleo de Acessibilidade da UFABC", sala: "Campus Santo André - Bloco A, Torre 1, Sala Térrea (Acesso Rampa)", desc: "Acolhimento de estudantes com deficiência, empréstimo de tecnologia assistiva, intérpretes de Libras e adaptação de material didático." },
      { nome: "Rotas acessíveis e elevadores", sala: "Bloco A (todas as torres possuem elevadores com identificação sonora e em Braille)", desc: "Conexões planas e rampas nos andares 0, 1 e 2." }
    ]
  },
  trans: {
    nome: "Ações afirmativas",
    sub: "Transgêneros, indígenas e quilombolas",
    docs: [
      "Documentação básica de conclusão de estudos",
      "Autodeclaração específica da modalidade de ação afirmativa",
      "Formulário de inclusão e solicitação de uso de nome social no SIGAA / UFABC",
      "Declaração de pertencimento comunitário (indígenas e quilombolas)"
    ],
    locais: [
      { nome: "Assessoria de diversidade e direitos humanos", sala: "Campus Santo André - Bloco A, Torre 2, 1º Andar", desc: "Apoio e garantia do uso do nome social em chamadas, sistemas e carteirinha sem burocracia." },
      { nome: "Coletivos e centros acadêmicos", sala: "Campus Santo André: Vivência estudantil / SBC: Térreo", desc: "Espaço de integração comunitária e acolhimento dos estudantes ingressantes." }
    ]
  },
  noturno: {
    nome: "Ingressante noturno",
    sub: "Estudante trabalhador",
    docs: [
      "Documentação básica de ingresso",
      "Declaração da empresa com horário de jornada de trabalho (caso solicite permuta ou adaptação de estágio)",
      "Carteira de trabalho física ou digital"
    ],
    locais: [
      { nome: "Secretaria de atendimento acadêmico do turno noturno", sala: "Campus Santo André - Bloco A, Torre 1, Térreo", desc: "Atendimento estendido até as 21h30 para recebimento de requerimentos de estudantes que trabalham durante o dia." },
      { nome: "Ponto do fretado noturno", sala: "Partidas programadas logo após o término da última aula das 22h30", desc: "Transporte seguro para integração com linhas de trem e metrô." }
    ]
  }
};

function initModalidades() {
  const selectorGrid = document.getElementById("modalidadeSelectorGrid");
  const docsList = document.getElementById("modDocsList");
  const docsProgress = document.getElementById("modDocsProgress");
  const locaisList = document.getElementById("modLocaisList");
  const toggleL1Btn = document.getElementById("btnToggleL1L2");
  const closeL1Btn = document.getElementById("btnCloseL1L2");
  const notaL1Box = document.getElementById("notaL1L2Box");
  const extrasGrid = document.getElementById("campusExtrasGrid");
  const toggleExtrasBtn = document.getElementById("btnToggleCampusExtras");

  if (!selectorGrid) return;

  function renderDocs(key, config) {
    if (!docsList) return;
    let salvos = {};
    try {
      salvos = JSON.parse(localStorage.getItem("ufabc_docs_checklist") || "{}");
    } catch {
      salvos = {};
    }
    const marcados = salvos[key] || {};
    docsList.replaceChildren();

    const atualizarProgresso = () => {
      if (!docsProgress) return;
      const feitos = config.docs.filter((_, index) => Boolean(marcados[index])).length;
      docsProgress.textContent = `${feitos} de ${config.docs.length} documentos separados.`;
    };

    config.docs.forEach((doc, index) => {
      const item = document.createElement("li");
      item.className = "doc-item";

      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "checkbox";
      input.id = `doc_${key}_${index}`;
      input.checked = Boolean(marcados[index]);

      const text = document.createElement("span");
      text.textContent = doc;

      label.append(input, text);
      item.appendChild(label);
      item.classList.toggle("checked", input.checked);

      input.addEventListener("change", () => {
        if (input.checked) marcados[index] = true;
        else delete marcados[index];
        salvos[key] = marcados;
        localStorage.setItem("ufabc_docs_checklist", JSON.stringify(salvos));
        item.classList.toggle("checked", input.checked);
        atualizarProgresso();
      });

      docsList.appendChild(item);
    });

    atualizarProgresso();
  }

  function renderDetails(key) {
    const config = MODALIDADES_CONFIG[key];
    if (!config) return;

    renderDocs(key, config);

    if (locaisList) {
      locaisList.replaceChildren();
      config.locais.forEach(local => {
        const card = document.createElement("div");
        card.className = "mod-locais-card";

        const h4 = document.createElement("h4");
        h4.textContent = local.nome;

        const sala = document.createElement("p");
        sala.textContent = local.sala;

        const desc = document.createElement("p");
        desc.textContent = local.desc;

        card.append(h4, sala, desc);
        locaisList.appendChild(card);
      });
    }
  }

  selectorGrid.replaceChildren();
  const keys = Object.keys(MODALIDADES_CONFIG);

  keys.forEach((key, index) => {
    const item = MODALIDADES_CONFIG[key];
    const active = index === 0;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `modalidade-card-btn ${active ? "active" : ""}`;
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", String(active));
    btn.dataset.modKey = key;

    const checkMark = document.createElement("span");
    checkMark.className = "mod-check-mark";
    checkMark.setAttribute("aria-hidden", "true");
    checkMark.textContent = "✓";

    const circle = document.createElement("span");
    circle.className = "mod-radio-indicator";
    circle.setAttribute("aria-hidden", "true");

    const textWrap = document.createElement("span");
    textWrap.className = "mod-card-text";

    const titleEl = document.createElement("span");
    titleEl.className = "mod-title";
    titleEl.textContent = item.nome;

    const subEl = document.createElement("span");
    subEl.className = "mod-subtitle";
    subEl.textContent = active ? `${item.sub} ·` : item.sub;

    const selectedEl = document.createElement("span");
    selectedEl.className = "mod-selected-label";
    selectedEl.textContent = "Selecionado";

    textWrap.append(titleEl, subEl, selectedEl);
    btn.append(checkMark, circle, textWrap);

    btn.addEventListener("click", () => {
      selectorGrid.querySelectorAll(".modalidade-card-btn").forEach(b => {
        const isCurrent = b === btn;
        const bConfig = MODALIDADES_CONFIG[b.dataset.modKey];
        b.classList.toggle("active", isCurrent);
        b.setAttribute("aria-checked", String(isCurrent));
        const bSub = b.querySelector(".mod-subtitle");
        if (bSub && bConfig) {
          bSub.textContent = isCurrent ? `${bConfig.sub} ·` : bConfig.sub;
        }
      });
      renderDetails(key);
    });

    selectorGrid.appendChild(btn);
  });

  if (toggleL1Btn && notaL1Box) {
    toggleL1Btn.addEventListener("click", () => {
      const isHidden = notaL1Box.hidden;
      notaL1Box.hidden = !isHidden;
      toggleL1Btn.setAttribute("aria-expanded", String(isHidden));
    });
  }

  if (closeL1Btn && notaL1Box && toggleL1Btn) {
    closeL1Btn.addEventListener("click", () => {
      notaL1Box.hidden = true;
      toggleL1Btn.setAttribute("aria-expanded", "false");
      toggleL1Btn.focus();
    });
  }

  if (toggleExtrasBtn && extrasGrid) {
    toggleExtrasBtn.addEventListener("click", () => {
      const willShow = extrasGrid.hidden;
      extrasGrid.hidden = !willShow;
      toggleExtrasBtn.setAttribute("aria-expanded", String(willShow));
      toggleExtrasBtn.textContent = willShow ? "Ocultar locais" : "Ver todos os locais (RU, fretado)";
    });
  }

  renderDetails("ac");
}

/* ==========================================================================
   5. NOTAS DE CORTE E CENARIO 2027 (DADOS SIMULADOS)
   ========================================================================== */
const NOTAS_CORTE_DATA = {
  "BC&T": {
    AC: { 2023: 710, 2024: 722, 2025: 730, 2026: 738, 2027: 730 },
    L1: { 2023: 685, 2024: 697, 2025: 705, 2026: 713, 2027: 705 },
    PCD: { 2023: 670, 2024: 682, 2025: 690, 2026: 698, 2027: 690 }
  },
  "BC&H": {
    AC: { 2023: 695, 2024: 707, 2025: 715, 2026: 723, 2027: 715 },
    L1: { 2023: 670, 2024: 682, 2025: 690, 2026: 698, 2027: 690 },
    PCD: { 2023: 655, 2024: 667, 2025: 675, 2026: 683, 2027: 675 }
  },
  LCH: {
    AC: { 2023: 665, 2024: 675, 2025: 682, 2026: 690, 2027: 684 },
    L1: { 2023: 640, 2024: 650, 2025: 657, 2026: 665, 2027: 659 },
    PCD: { 2023: 625, 2024: 635, 2025: 642, 2026: 650, 2027: 644 }
  },
  LCNE: {
    AC: { 2023: 675, 2024: 685, 2025: 693, 2026: 701, 2027: 695 },
    L1: { 2023: 650, 2024: 660, 2025: 668, 2026: 676, 2027: 670 },
    PCD: { 2023: 635, 2024: 645, 2025: 653, 2026: 661, 2027: 655 }
  },
  LEILA: {
    AC: { 2023: 650, 2024: 660, 2025: 668, 2026: 676, 2027: 670 },
    L1: { 2023: 625, 2024: 635, 2025: 643, 2026: 651, 2027: 645 },
    PCD: { 2023: 610, 2024: 620, 2025: 628, 2026: 636, 2027: 630 }
  }
};

const NOTAS_MOD_NOMES = {
  AC: "Ampla concorrência",
  L1: "Cotas de renda (L1)",
  PCD: "Pessoas com deficiência (PCD)"
};

function formatarNotaBR(valor) {
  return Number(valor).toFixed(2).replace(".", ",");
}

function formatarVariacaoBR(diff) {
  if (diff === null || diff === undefined) return "—";
  const absFormatted = formatarNotaBR(Math.abs(diff));
  if (diff > 0) return `+${absFormatted} pontos`;
  if (diff < 0) return `−${absFormatted} pontos`;
  return "0,00 pontos";
}

function initNotasCorte() {
  const cursoSelect = document.getElementById("notasCursoSelect");
  const modSelect = document.getElementById("notasModSelect");
  const edicoesSelect = document.getElementById("notasEdicoesSelect");
  const btnConsultar = document.getElementById("btnNotasConsultar");
  const btnLimpar = document.getElementById("btnNotasLimpar");
  const btnExportar = document.getElementById("btnNotasExportar");
  const svgEl = document.getElementById("notasChartSvg");
  const chartCaptionEl = document.getElementById("notasChartCaption");
  const summaryValueEl = document.getElementById("notasSummaryValue");
  const summaryDeltaEl = document.getElementById("notasSummaryDelta");
  const summaryDescEl = document.getElementById("notasSummaryDesc");
  const tableCaptionEl = document.getElementById("notasTableCaption");
  const tableBodyEl = document.getElementById("notasTableBody");

  if (!cursoSelect || !modSelect || !edicoesSelect || !svgEl || !tableBodyEl) return;

  function obterAnosSelecionados() {
    const val = edicoesSelect.value;
    if (val === "2024-2027") return [2024, 2025, 2026, 2027];
    if (val === "2023-2026") return [2023, 2024, 2025, 2026];
    return [2023, 2024, 2025, 2026, 2027];
  }

  function renderNotasChart(series, anos) {
    const svgNS = "http://www.w3.org/2000/svg";
    svgEl.replaceChildren();

    const valores = anos.map(a => series[a]);
    const minVal = Math.min(...valores);
    const maxVal = Math.max(...valores);
    const yMin = Math.floor((minVal - 1) / 20) * 20;
    const span = maxVal - yMin;
    const step = span > 60 ? 20 * Math.ceil(span / 60) : 20;
    const yMax = yMin + step * 3;
    const ticks = [yMin, yMin + step, yMin + step * 2, yMax];

    const yTop = 30;
    const yBottom = 230;
    const xStart = 90;
    const xEnd = 530;
    const xStep = anos.length > 1 ? (xEnd - xStart) / (anos.length - 1) : 0;

    const mapY = val => yBottom - ((val - yMin) / (yMax - yMin)) * (yBottom - yTop);
    const points = anos.map((ano, idx) => ({
      ano,
      val: series[ano],
      isScenario: ano === 2027,
      x: anos.length === 1 ? (xStart + xEnd) / 2 : xStart + idx * xStep,
      y: mapY(series[ano])
    }));

    const textColor = getComputedStyle(document.documentElement).getPropertyValue("--text-main").trim() || "#14201d";
    const primaryColor = getComputedStyle(document.documentElement).getPropertyValue("--color-primary").trim() || "#00483b";
    const accentColor = getComputedStyle(document.documentElement).getPropertyValue("--color-accent").trim() || "#b45309";
    const surfaceColor = getComputedStyle(document.documentElement).getPropertyValue("--bg-surface").trim() || "#ffffff";

    // Linhas de grade horizontais
    ticks.forEach(tick => {
      const y = mapY(tick);
      const line = document.createElementNS(svgNS, "line");
      line.setAttribute("x1", "60");
      line.setAttribute("x2", "560");
      line.setAttribute("y1", y.toFixed(1));
      line.setAttribute("y2", y.toFixed(1));
      line.setAttribute("stroke", "#d7e2de");
      line.setAttribute("stroke-width", "1.5");
      svgEl.appendChild(line);

      const label = document.createElementNS(svgNS, "text");
      label.setAttribute("x", "8");
      label.setAttribute("y", (y + 5).toFixed(1));
      label.setAttribute("fill", textColor);
      label.setAttribute("font-size", "15");
      label.setAttribute("font-family", "Inter, sans-serif");
      label.textContent = String(tick);
      svgEl.appendChild(label);
    });

    const histPoints = points.filter(p => !p.isScenario);
    const scenPoint = points.find(p => p.isScenario);

    if (histPoints.length >= 2) {
      const polyline = document.createElementNS(svgNS, "polyline");
      polyline.setAttribute("fill", "none");
      polyline.setAttribute("stroke", primaryColor);
      polyline.setAttribute("stroke-width", "4");
      polyline.setAttribute("stroke-linecap", "round");
      polyline.setAttribute("stroke-linejoin", "round");
      polyline.setAttribute("points", histPoints.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" "));
      svgEl.appendChild(polyline);
    }

    if (scenPoint && histPoints.length >= 1) {
      const lastHist = histPoints[histPoints.length - 1];
      const dashed = document.createElementNS(svgNS, "line");
      dashed.setAttribute("x1", lastHist.x.toFixed(1));
      dashed.setAttribute("y1", lastHist.y.toFixed(1));
      dashed.setAttribute("x2", scenPoint.x.toFixed(1));
      dashed.setAttribute("y2", scenPoint.y.toFixed(1));
      dashed.setAttribute("stroke", accentColor);
      dashed.setAttribute("stroke-width", "4");
      dashed.setAttribute("stroke-dasharray", "8 6");
      svgEl.appendChild(dashed);
    }

    points.forEach(p => {
      if (p.isScenario) {
        const rect = document.createElementNS(svgNS, "rect");
        rect.setAttribute("x", (p.x - 8).toFixed(1));
        rect.setAttribute("y", (p.y - 8).toFixed(1));
        rect.setAttribute("width", "16");
        rect.setAttribute("height", "16");
        rect.setAttribute("fill", surfaceColor);
        rect.setAttribute("stroke", accentColor);
        rect.setAttribute("stroke-width", "3");
        svgEl.appendChild(rect);
      } else {
        const circle = document.createElementNS(svgNS, "circle");
        circle.setAttribute("cx", p.x.toFixed(1));
        circle.setAttribute("cy", p.y.toFixed(1));
        circle.setAttribute("r", "6");
        circle.setAttribute("fill", primaryColor);
        svgEl.appendChild(circle);
      }

      const valText = document.createElementNS(svgNS, "text");
      valText.setAttribute("x", p.x.toFixed(1));
      valText.setAttribute("y", (p.y - 16).toFixed(1));
      valText.setAttribute("text-anchor", "middle");
      valText.setAttribute("fill", p.isScenario ? accentColor : textColor);
      valText.setAttribute("font-size", "16");
      valText.setAttribute("font-weight", "700");
      valText.setAttribute("font-family", "Inter, sans-serif");
      valText.textContent = String(p.val);
      svgEl.appendChild(valText);

      const yearText = document.createElementNS(svgNS, "text");
      yearText.setAttribute("x", p.x.toFixed(1));
      yearText.setAttribute("y", "262");
      yearText.setAttribute("text-anchor", "middle");
      yearText.setAttribute("fill", textColor);
      yearText.setAttribute("font-size", "15");
      yearText.setAttribute("font-family", "Inter, sans-serif");
      yearText.textContent = String(p.ano);
      svgEl.appendChild(yearText);
    });
  }

  function renderNotas() {
    const curso = cursoSelect.value;
    const mod = modSelect.value;
    const anos = obterAnosSelecionados();
    const series = (NOTAS_CORTE_DATA[curso] && NOTAS_CORTE_DATA[curso][mod]) || NOTAS_CORTE_DATA["BC&T"].AC;

    renderNotasChart(series, anos);

    const histAnos = anos.filter(a => a !== 2027);
    const firstHist = histAnos[0];
    const lastHist = histAnos[histAnos.length - 1];
    const prevHist = histAnos.length >= 2 ? histAnos[histAnos.length - 2] : null;
    const diffLast = prevHist ? series[lastHist] - series[prevHist] : null;

    if (summaryValueEl) summaryValueEl.textContent = formatarNotaBR(series[lastHist]);
    if (summaryDeltaEl) {
      summaryDeltaEl.textContent = diffLast !== null
        ? `${formatarVariacaoBR(diffLast)} em relação a ${prevHist}`
        : `Edição de ${lastHist}`;
    }
    if (summaryDescEl) {
      const histText = `Histórico de ${formatarNotaBR(series[firstHist])} a ${formatarNotaBR(series[lastHist])} (${firstHist}–${lastHist}).`;
      const scenText = anos.includes(2027) ? ` Cenário 2027: ${formatarNotaBR(series[2027])}, simulado.` : "";
      summaryDescEl.textContent = histText + scenText;
    }

    if (chartCaptionEl) {
      chartCaptionEl.textContent = anos.includes(2027)
        ? `Linha contínua: histórico ${firstHist}–${lastHist}. Linha tracejada com quadrado: cenário 2027 (simulado).`
        : `Linha contínua: histórico ${firstHist}–${lastHist} (simulado, não oficial).`;
    }

    if (tableCaptionEl) {
      tableCaptionEl.textContent = `${curso} · ${NOTAS_MOD_NOMES[mod]} · Chamada regular (dados simulados, não oficiais)`;
    }

    tableBodyEl.replaceChildren();
    const anosDesc = [...anos].sort((a, b) => b - a);
    anosDesc.forEach(ano => {
      const tr = document.createElement("tr");

      const th = document.createElement("th");
      th.scope = "row";
      th.textContent = ano === 2027 ? "2027 (cenário)" : String(ano);

      const tdNota = document.createElement("td");
      tdNota.textContent = formatarNotaBR(series[ano]);

      const tdVar = document.createElement("td");
      const prevYear = ano - 1;
      const diff = anos.includes(prevYear) ? series[ano] - series[prevYear] : null;
      tdVar.textContent = formatarVariacaoBR(diff);

      const tdTipo = document.createElement("td");
      tdTipo.textContent = ano === 2027 ? "Cenário · simulado" : "Simulação · não oficial";

      tr.append(th, tdNota, tdVar, tdTipo);
      tableBodyEl.appendChild(tr);
    });
  }

  if (btnConsultar) btnConsultar.addEventListener("click", renderNotas);
  cursoSelect.addEventListener("change", renderNotas);
  modSelect.addEventListener("change", renderNotas);
  edicoesSelect.addEventListener("change", renderNotas);

  if (btnLimpar) {
    btnLimpar.addEventListener("click", () => {
      cursoSelect.value = "BC&T";
      modSelect.value = "AC";
      edicoesSelect.value = "2023-2027";
      renderNotas();
    });
  }

  if (btnExportar) {
    btnExportar.addEventListener("click", () => {
      const curso = cursoSelect.value;
      const mod = modSelect.value;
      const anos = obterAnosSelecionados();
      const series = NOTAS_CORTE_DATA[curso][mod];
      const linhas = [
        `# UFABC Ingressa — Simulação de Notas de Corte (dados simulados, não oficiais)`,
        `# Curso: ${curso} | Modalidade: ${NOTAS_MOD_NOMES[mod]} | Recorte: Santo André / Matutino / SiSU`,
        `Edicao;Nota de corte;Variacao anual;Tipo de dado`
      ];
      [...anos].sort((a, b) => b - a).forEach(ano => {
        const prev = ano - 1;
        const diff = anos.includes(prev) ? formatarVariacaoBR(series[ano] - series[prev]) : "-";
        const tipo = ano === 2027 ? "Cenario simulado" : "Simulacao nao oficial";
        linhas.push(`${ano};${formatarNotaBR(series[ano])};${diff};${tipo}`);
      });

      const blob = new Blob(["\uFEFF" + linhas.join("\n")], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `notas-corte-simulacao-${curso.toLowerCase().replace(/[^a-z0-9]+/g, "")}-${mod.toLowerCase()}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  renderNotas();
}

/* ==========================================================================
   6. PERGUNTAS E RESPOSTAS (FAQ)
   ========================================================================== */
const FAQ_DATA = [
  {
    cat: "Matrícula",
    q: "Quando começam as aulas para calouros na UFABC?",
    a: "Para os ingressantes via SiSU do processo anual regular, as aulas dos calouros iniciam sempre no 2º Quadrimestre Letivo da universidade (em torno de junho). O 1º quadrimestre letivo do ano é cursado prioritariamente pelos veteranos."
  },
  {
    cat: "Matrícula",
    q: "Preciso ir presencialmente para efetuar a matrícula?",
    a: "Não. A matrícula é realizada 100% de forma online através de link seguro enviado pela ProGrad ao e-mail cadastrado no SiSU. As digitalizações dos documentos pessoais e escolares não necessitam de autenticação em cartório."
  },
  {
    cat: "Matrícula",
    q: "Eu preciso escolher matérias no meu primeiro quadrimestre?",
    a: "Não! No primeiro quadrimestre de ingresso, a ProGrad faz a matrícula automática em turmas introdutórias do seu curso (ex: Funções de Uma Variável, Bases Computacionais da Ciência, Evolução Histórica da Ciência). A escolha livre de matérias só começa a partir do seu segundo quadrimestre."
  },
  {
    cat: "Aulas",
    q: "O que acontece se eu reprovar em uma disciplina do 1º quadrimestre?",
    a: "Você não perde a vaga na universidade nem é jubilado por uma reprovação inicial. A matéria reprovada precisará ser cursada novamente em quadrimestre futuro. Atenção: a nota entra no cálculo do CR, mas seu CA considera apenas aprovações."
  },
  {
    cat: "Transporte",
    q: "Como funciona o ônibus Fretado entre Santo André e São Bernardo?",
    a: "O fretado é gratuito para toda a comunidade discente da UFABC. Ele circula durante todo o período de aulas ligando os dois campi. O embarque é realizado mediante apresentação da carteirinha da UFABC física ou digital no celular."
  },
  {
    cat: "Alimentação",
    q: "Como funciona o Restaurante Universitário (RU) e quanto custa?",
    a: "O RU oferece almoço e jantar subsidiados, com cardápios que incluem opções tradicionais e opções veganas/vegetarianas completas. Os créditos são inseridos na carteirinha estudantil via portal online ou no guichê do campus."
  },
  {
    cat: "Trocas",
    q: "É possível trocar de turno ou campus logo que entro na UFABC?",
    a: "Para mudança de turno no primeiro quadrimestre, apenas em casos excepcionais previstos em edital de permuta ou comprovação imediata de trabalho incompatível com o horário. A transferência interna regular exige ter concluído no mínimo 3 quadrimestres."
  },
  {
    cat: "Acadêmico",
    q: "O que é o sistema T-P-I que aparece no plano de ensino?",
    a: "É a métrica de carga horária da UFABC: T = Teoria (horas com professor), P = Prática (horas em laboratório) e I = Indivíduo (horas semanais de estudo autônomo recomendadas fora da sala de aula)."
  },
  {
    cat: "Acadêmico",
    q: "O que é Trancamento de Matrícula e como ele me protege?",
    a: "Regulado pela Resolução CONSEPE 243, o trancamento permite suspender as atividades por um quadrimestre inteiro sem ser reprovado por falta nem perder o vínculo com a universidade, congelando seus coeficientes."
  }
];

function initFaq() {
  const container = document.getElementById("faqAccordionContainer");
  const searchInput = document.getElementById("faqSearchInput");
  const filterPills = document.querySelectorAll(".faq-pill-btn");

  let activeCat = "Todas";
  let queryText = "";

  function renderFaq() {
    if (!container) return;
    container.replaceChildren();

    const qNorm = normalizeText(queryText);
    const filtered = FAQ_DATA.filter(item => {
      const matchCat = activeCat === "Todas" || item.cat === activeCat;
      const matchQuery = !qNorm || normalizeText(item.q).includes(qNorm) || normalizeText(item.a).includes(qNorm);
      return matchCat && matchQuery;
    });

    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.style.padding = "2rem";
      empty.style.textAlign = "center";
      empty.style.color = "var(--text-muted)";
      empty.textContent = "Nenhuma pergunta encontrada para sua busca.";
      container.appendChild(empty);
      return;
    }

    filtered.forEach(item => {
      const card = document.createElement("article");
      card.className = "faq-card";

      const badge = document.createElement("span");
      badge.className = "faq-badge";
      badge.textContent = item.cat;

      const h3 = document.createElement("h3");
      h3.textContent = item.q;

      const p = document.createElement("p");
      p.textContent = item.a;

      card.append(badge, h3, p);
      container.appendChild(card);
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      queryText = e.target.value.trim();
      renderFaq();
    });
  }

  filterPills.forEach(p => {
    p.addEventListener("click", () => {
      filterPills.forEach(x => x.classList.remove("active"));
      p.classList.add("active");
      activeCat = p.getAttribute("data-cat");
      renderFaq();
    });
  });

  renderFaq();
}

/* ==========================================================================
   7. SIGLAS ESSENCIAIS DO INGRESSANTE
   ========================================================================== */
const ESSENTIAL_SIGLAS = [
  { sigla: "T-P-I", nome: "Teoria, prática, indivíduo", desc: "Métrica semanal da UFABC. Ex: 4-0-4 significa 4 horas de aula teórica com professor e 4 horas semanais esperadas de estudo individual fora da sala.", categoria: "Acadêmico" },
  { sigla: "CR", nome: "Coeficiente de rendimento", desc: "Média ponderada dos conceitos em todas as matérias cursadas, incluindo reprovações.", categoria: "Acadêmico" },
  { sigla: "CA", nome: "Coeficiente de aproveitamento", desc: "Média ponderada dos conceitos calculada apenas nas matérias em que o aluno foi aprovado.", categoria: "Acadêmico" },
  { sigla: "CP", nome: "Coeficiente de progressão", desc: "Percentual de créditos já integralizados pelo discente em relação ao total exigido pelo curso.", categoria: "Acadêmico" },
  { sigla: "BC&T", nome: "Bacharelado em Ciência e Tecnologia", desc: "Curso interdisciplinar de entrada de exatas que dá acesso a engenharias, computação e ciências exatas.", categoria: "Cursos" },
  { sigla: "BC&H", nome: "Bacharelado em Ciências e Humanidades", desc: "Curso interdisciplinar de entrada com ênfase em ciências sociais, econômicas e humanas.", categoria: "Cursos" },
  { sigla: "SIGAA", nome: "Sistema Integrado de Gestão Acadêmica", desc: "Portal oficial de notas, histórico, turmas virtuais e onde são feitas as matrículas a partir do 2º quadrimestre.", categoria: "Sistemas" },
  { sigla: "Fretado", nome: "Ônibus gratuito intercampi", desc: "Linha gratuita que conecta os campi Santo André e São Bernardo do Campo com apresentação de carteirinha estudantil.", categoria: "Campus" },
  { sigla: "RU", nome: "Restaurante Universitário", desc: "Refeições com valor subsidiado preparadas por nutricionistas nos dois campi da universidade.", categoria: "Campus" },
  { sigla: "NAE", nome: "Núcleo de Acessibilidade", desc: "Setor responsável por acolhimento de PCDs, tecnologia assistiva, intérpretes de Libras e adaptações de acessibilidade.", categoria: "Acessibilidade" },
  { sigla: "ProGrad", nome: "Pró-Reitoria de Graduação", desc: "Órgão central responsável pelas matrículas, editais de ingresso e normativas dos cursos de graduação.", categoria: "Acadêmico" },
  { sigla: "ProAP", nome: "Pró-Reitoria de Assuntos Comunitários", desc: "Órgão gestor dos auxílios de permanência, moradia e alimentação (PAAE) para estudantes em vulnerabilidade.", categoria: "Acadêmico" }
];

function initGlossary() {
  const container = document.getElementById("glossaryCardsContainer");
  const searchInput = document.getElementById("glossarySearchInput");
  const filterPills = document.querySelectorAll(".glossary-pill-btn");

  let currentCategory = "Todos";
  let searchTerm = "";

  function render() {
    if (!container) return;
    container.replaceChildren();

    const qNorm = normalizeText(searchTerm);
    const filtered = ESSENTIAL_SIGLAS.filter(item => {
      const matchCat = currentCategory === "Todos" || item.categoria === currentCategory;
      const matchText = !qNorm ||
        normalizeText(item.sigla).includes(qNorm) ||
        normalizeText(item.nome).includes(qNorm) ||
        normalizeText(item.desc).includes(qNorm);
      return matchCat && matchText;
    });

    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.style.gridColumn = "1 / -1";
      empty.style.padding = "2rem";
      empty.style.textAlign = "center";
      empty.style.color = "var(--text-muted)";
      empty.textContent = "Nenhum termo encontrado para os critérios selecionados.";
      container.appendChild(empty);
      return;
    }

    filtered.forEach(item => {
      const card = document.createElement("article");
      card.className = "sigla-card";

      const badge = document.createElement("span");
      badge.className = "sigla-badge";
      badge.textContent = item.categoria;

      const code = document.createElement("h3");
      code.className = "sigla-code";
      code.textContent = item.sigla;

      const name = document.createElement("div");
      name.className = "sigla-name";
      name.textContent = item.nome;

      const desc = document.createElement("p");
      desc.className = "sigla-desc";
      desc.textContent = item.desc;

      card.append(badge, code, name, desc);
      container.appendChild(card);
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchTerm = e.target.value.trim();
      render();
    });
  }

  filterPills.forEach(pill => {
    pill.addEventListener("click", () => {
      filterPills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      currentCategory = pill.getAttribute("data-category");
      render();
    });
  });

  render();
}

/* ==========================================================================
   8. BUSCA GLOBAL COM MODAL (CTRL + K)
   ========================================================================== */
function initGlobalSearch() {
  const modalBackdrop = document.getElementById("searchModalBackdrop");
  const modalInput = document.getElementById("searchModalInput");
  const resultsContainer = document.getElementById("searchResultsList");
  const searchTriggerBtn = document.getElementById("searchTriggerBtn");
  const searchCloseBtn = document.getElementById("searchCloseBtn");
  let previousFocus = null;

  function openSearch() {
    if (!modalBackdrop) return;
    previousFocus = document.activeElement;
    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    modalInput.value = "";
    modalInput.focus();
    renderResults("");
  }

  function closeSearch() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus();
  }

  if (searchCloseBtn) searchCloseBtn.addEventListener("click", closeSearch);
  if (searchTriggerBtn) searchTriggerBtn.addEventListener("click", openSearch);

  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      modalBackdrop && modalBackdrop.classList.contains("open") ? closeSearch() : openSearch();
    }
    if (e.key === "Escape" && modalBackdrop && modalBackdrop.classList.contains("open")) {
      closeSearch();
    }
    if (e.key === "Tab" && modalBackdrop && modalBackdrop.classList.contains("open")) {
      const focusable = Array.from(modalBackdrop.querySelectorAll("input, button"));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeSearch();
    });
  }

  function renderResults(query) {
    if (!resultsContainer) return;
    resultsContainer.replaceChildren();

    const searchPool = [
      ...CHECKLIST_ITEMS.map(i => ({ title: i.title, desc: i.desc, tab: "tabChecklist", type: "Trilha" })),
      ...CURSOS_INGRESSO.map(c => ({ title: `${c.sigla} · ${c.nome}`, desc: `${c.campi} — ${c.duracao}`, tab: "tabCursos", type: "Cursos" })),
      { title: "Notas de corte e cenário 2027", desc: "Consulte edições anteriores por curso e modalidade (dados simulados).", tab: "tabNotas", type: "Notas" },
      { title: "Lugares e documentos por modalidade", desc: "Checklist para Ampla Concorrência, Cotas de Renda (L1/L2), PCD, Ações Afirmativas e Noturno.", tab: "tabModalidades", type: "Modalidades" },
      { title: "Restaurante Universitário (RU) e Fretado", desc: "Localização nos campi Santo André e São Bernardo do Campo.", tab: "tabModalidades", type: "Campus" },
      ...FAQ_DATA.map(f => ({ title: f.q, desc: f.a, tab: "tabFaq", type: "FAQ", faq: true })),
      ...ESSENTIAL_SIGLAS.map(g => ({ title: `${g.sigla} - ${g.nome}`, desc: g.desc, tab: "tabSiglas", type: "Siglas" }))
    ];

    const qNorm = normalizeText(query.trim());
    const matches = searchPool
      .filter(p => !qNorm || normalizeText(p.title).includes(qNorm) || normalizeText(p.desc).includes(qNorm))
      .slice(0, 8);

    if (matches.length === 0) {
      const empty = document.createElement("li");
      empty.className = "search-empty";
      empty.textContent = `Nenhum resultado para "${query}".`;
      resultsContainer.appendChild(empty);
      return;
    }

    matches.forEach(m => {
      const li = document.createElement("li");
      const button = document.createElement("button");
      button.type = "button";
      button.className = "search-result-item";

      const content = document.createElement("span");
      const title = document.createElement("span");
      title.className = "search-result-title";
      title.textContent = m.title;
      const desc = document.createElement("span");
      desc.className = "search-result-desc";
      desc.textContent = `${m.desc.slice(0, 100)}…`;
      content.append(title, desc);

      const type = document.createElement("span");
      type.className = "checklist-badge";
      type.textContent = m.type;

      button.append(content, type);
      button.addEventListener("click", () => {
        closeSearch();
        irParaSecao(m.tab);
        if (m.faq) {
          const allFilter = document.querySelector('.faq-pill-btn[data-cat="Todas"]');
          const faqInput = document.getElementById("faqSearchInput");
          if (allFilter) allFilter.click();
          if (faqInput) {
            faqInput.value = "";
            faqInput.dispatchEvent(new Event("input"));
          }
          const faqCard = Array.from(document.querySelectorAll(".faq-card"))
            .find(card => card.textContent.includes(m.title));
          if (faqCard) {
            faqCard.tabIndex = -1;
            faqCard.focus();
            faqCard.scrollIntoView({ block: "center", behavior: "smooth" });
          }
        }
      });

      li.appendChild(button);
      resultsContainer.appendChild(li);
    });
  }

  if (modalInput) {
    modalInput.addEventListener("input", (e) => {
      renderResults(e.target.value);
    });
  }
}

/* ==========================================================================
   9. PREFERENCIAS DE ACESSIBILIDADE (MODAL COMPLETO + PERSISTENCIA)
   ========================================================================== */
const A11Y_STORAGE_KEY = "ufabc_a11y_prefs";
const DEFAULT_A11Y_PREFS = {
  fontScale: 100,
  fontFamily: "padrao",
  boldText: false,
  textColor: "verde",
  textContrast: "padrao",
  lineHeight: 1.5,
  letterSpacing: 0,
  wordSpacing: 0,
  paragraphSpacing: 0,
  reducedMotion: false,
  focusWidth: "padrao",
  focusColor: "azul",
  focusOpacity: 100,
  theme: "claro",
  screenBg: "verde",
  invertColors: false,
  colorIntensity: 100,
  whiteDim: 0,
  colorFilter: "nenhum",
  largeTouch: false,
  zoom: "100",
  orientation: "automatica"
};

const FONT_FAMILIES = {
  padrao: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  legibilidade: '"Verdana", "Tahoma", "Inter", sans-serif',
  serifada: '"Georgia", "Times New Roman", serif'
};

const TEXT_COLORS = {
  verde: "#14201d",
  preto: "#000000",
  azul: "#0f2a66",
  marrom: "#4a2b09",
  branco: "#ffffff"
};

const SCREEN_BGS = {
  verde: "#f2f6f4",
  branco: "#ffffff",
  creme: "#f7f1db",
  cinza: "#e5e7eb",
  azul: "#e5effa"
};

const FOCUS_RGB = {
  azul: "18, 82, 184",
  amarelo: "234, 179, 8",
  laranja: "194, 65, 12",
  roxo: "107, 33, 168"
};

const SCREEN_FILTERS = {
  nenhum: "transparent",
  ambar: "rgba(245, 207, 112, 0.22)",
  azul: "rgba(163, 194, 239, 0.22)",
  verde: "rgba(167, 217, 181, 0.22)",
  rosa: "rgba(237, 183, 200, 0.22)"
};

function initAccessibility() {
  const modalBackdrop = document.getElementById("a11yModalBackdrop");
  const openBtn = document.getElementById("btnOpenA11y");
  const closeBtn = document.getElementById("btnA11yClose");
  const doneBtn = document.getElementById("btnA11yDone");
  const resetBtn = document.getElementById("btnA11yReset");
  const btnFontIncrease = document.getElementById("btnFontIncrease");
  const btnFontDecrease = document.getElementById("btnFontDecrease");
  const overlayEl = document.getElementById("a11yColorOverlay");

  let prefs = { ...DEFAULT_A11Y_PREFS };
  try {
    const saved = JSON.parse(localStorage.getItem(A11Y_STORAGE_KEY) || "null");
    if (saved && typeof saved === "object") {
      prefs = { ...DEFAULT_A11Y_PREFS, ...saved };
    }
  } catch {
    prefs = { ...DEFAULT_A11Y_PREFS };
  }

  let previousFocus = null;
  const mediaDark = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function resolveEffectiveTheme() {
    if (prefs.theme === "escuro") return "dark";
    if (prefs.theme === "dispositivo") {
      return mediaDark && mediaDark.matches ? "dark" : "light";
    }
    return "light";
  }

  function applyAndRender() {
    const root = document.documentElement;
    const effectiveTheme = resolveEffectiveTheme();
    root.setAttribute("data-theme", effectiveTheme);
    root.setAttribute("data-contrast", prefs.textContrast);
    root.setAttribute("data-a11y-motion", prefs.reducedMotion ? "reduced" : "normal");
    root.setAttribute("data-a11y-orientation", prefs.orientation);

    const fontFam = FONT_FAMILIES[prefs.fontFamily] || FONT_FAMILIES.padrao;
    const focusRgb = FOCUS_RGB[prefs.focusColor] || FOCUS_RGB.azul;
    const focusAlpha = (prefs.focusOpacity / 100).toFixed(2);
    const focusRgba = `rgba(${focusRgb}, ${focusAlpha})`;
    const focusPx = prefs.focusWidth === "extragrosso" ? "5px" : prefs.focusWidth === "grosso" ? "4px" : "2px";
    const previewFocusPx = prefs.focusWidth === "extragrosso" ? "4px" : prefs.focusWidth === "grosso" ? "2px" : "1px";

    root.style.setProperty("--a11y-font-scale", String(prefs.fontScale));
    root.style.setProperty("--a11y-font-family", fontFam);
    root.style.setProperty("--a11y-font-weight", prefs.boldText ? "700" : "400");
    root.style.setProperty("--a11y-line-height", String(prefs.lineHeight));
    root.style.setProperty("--a11y-letter-spacing", `${prefs.letterSpacing}px`);
    root.style.setProperty("--a11y-word-spacing", `${prefs.wordSpacing}px`);
    root.style.setProperty("--a11y-paragraph-spacing", `${prefs.paragraphSpacing}px`);
    root.style.setProperty("--a11y-focus-width", focusPx);
    root.style.setProperty("--a11y-focus-color", focusRgba);
    root.style.setProperty("--a11y-touch-min", prefs.largeTouch ? "54px" : "44px");
    root.style.setProperty("--a11y-touch-btn-min", prefs.largeTouch ? "56px" : "48px");
    root.style.setProperty("--a11y-zoom", String(Number(prefs.zoom) / 100));

    // Cor de fundo e cor de texto customizadas em modo claro
    if (effectiveTheme === "light" && prefs.textContrast !== "maximo") {
      if (prefs.screenBg !== "verde") {
        root.style.setProperty("--bg-app", SCREEN_BGS[prefs.screenBg] || "#f2f6f4");
      } else {
        root.style.removeProperty("--bg-app");
      }
      if (prefs.textColor !== "verde") {
        root.style.setProperty("--text-main", TEXT_COLORS[prefs.textColor] || "#14201d");
      } else {
        root.style.removeProperty("--text-main");
      }
    } else {
      root.style.removeProperty("--bg-app");
      root.style.removeProperty("--text-main");
    }

    // Filtro visual global: inversao, intensidade, reducao de branco
    const filters = [];
    if (prefs.invertColors) filters.push("invert(1) hue-rotate(180deg)");
    if (prefs.colorIntensity !== 100) filters.push(`saturate(${prefs.colorIntensity / 100})`);
    if (prefs.whiteDim > 0) filters.push(`brightness(${(100 - prefs.whiteDim * 0.45) / 100})`);
    root.style.setProperty("--a11y-filter", filters.length ? filters.join(" ") : "none");

    if (overlayEl) {
      overlayEl.style.backgroundColor = SCREEN_FILTERS[prefs.colorFilter] || "transparent";
    }

    // Atualizar Previa ao vivo no modal
    const previewBg = effectiveTheme === "dark" ? "#172822" : (SCREEN_BGS[prefs.screenBg] || "#f1f7f4");
    const previewText = prefs.textColor === "branco" && effectiveTheme === "light" && prefs.screenBg !== "verde"
      ? "#14201d"
      : (effectiveTheme === "dark" && prefs.textColor === "verde" ? "#eef5f2" : (TEXT_COLORS[prefs.textColor] || "#14201d"));

    root.style.setProperty("--previa-bg", previewBg);
    root.style.setProperty("--previa-text", previewText);
    root.style.setProperty("--previa-family", fontFam);
    root.style.setProperty("--previa-weight", prefs.boldText ? "700" : "400");
    root.style.setProperty("--previa-size", `${Math.round(18 * (prefs.fontScale / 100))}px`);
    root.style.setProperty("--previa-line-height", String(prefs.lineHeight));
    root.style.setProperty("--previa-letter-spacing", `${prefs.letterSpacing}px`);
    root.style.setProperty("--previa-word-spacing", `${prefs.wordSpacing}px`);
    root.style.setProperty("--previa-paragraph-spacing", `${prefs.paragraphSpacing}px`);
    root.style.setProperty("--previa-focus-width", previewFocusPx);
    root.style.setProperty("--previa-focus-color", focusRgba);

    // Sincronizar exibicao dos valores numericos e selecoes do modal
    const setValText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    setValText("a11yValFontScale", `${prefs.fontScale} %`);
    setValText("a11yValLineHeight", prefs.lineHeight.toFixed(1));
    setValText("a11yValLetterSpacing", `${prefs.letterSpacing} px`);
    setValText("a11yValWordSpacing", `${prefs.wordSpacing} px`);
    setValText("a11yValParagraphSpacing", `${prefs.paragraphSpacing} px`);
    setValText("a11yValFocusOpacity", `${prefs.focusOpacity} %`);
    setValText("a11yValColorIntensity", `${prefs.colorIntensity} %`);
    setValText("a11yValWhiteDim", `${prefs.whiteDim} %`);

    document.querySelectorAll("[data-a11y-set]").forEach(btn => {
      const [key, val] = btn.dataset.a11ySet.split(":");
      const active = String(prefs[key]) === val;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const syncSwitch = (id, checked) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      btn.setAttribute("aria-checked", String(checked));
      const stateEl = btn.querySelector(".a11y-switch-state");
      if (stateEl) stateEl.textContent = checked ? "Ativado" : "Desativado";
    };
    syncSwitch("a11yToggleBold", prefs.boldText);
    syncSwitch("a11yToggleMotion", prefs.reducedMotion);
    syncSwitch("a11yToggleInvert", prefs.invertColors);
    syncSwitch("a11yToggleTouch", prefs.largeTouch);

    localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(prefs));
  }

  function stepPreference(key, delta) {
    if (key === "fontScale") {
      prefs.fontScale = Math.min(160, Math.max(80, prefs.fontScale + delta));
    } else if (key === "lineHeight") {
      prefs.lineHeight = Number(Math.min(2.4, Math.max(1.2, prefs.lineHeight + delta)).toFixed(1));
    } else if (key === "letterSpacing") {
      prefs.letterSpacing = Math.min(6, Math.max(0, prefs.letterSpacing + delta));
    } else if (key === "wordSpacing") {
      prefs.wordSpacing = Math.min(10, Math.max(0, prefs.wordSpacing + delta));
    } else if (key === "paragraphSpacing") {
      prefs.paragraphSpacing = Math.min(24, Math.max(0, prefs.paragraphSpacing + delta));
    } else if (key === "focusOpacity") {
      prefs.focusOpacity = Math.min(100, Math.max(20, prefs.focusOpacity + delta));
    } else if (key === "colorIntensity") {
      prefs.colorIntensity = Math.min(200, Math.max(40, prefs.colorIntensity + delta));
    } else if (key === "whiteDim") {
      prefs.whiteDim = Math.min(80, Math.max(0, prefs.whiteDim + delta));
    }
    applyAndRender();
  }

  function openA11yModal() {
    if (!modalBackdrop) return;
    previousFocus = document.activeElement;
    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    if (closeBtn) closeBtn.focus();
  }

  function closeA11yModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus();
  }

  if (openBtn) openBtn.addEventListener("click", openA11yModal);
  if (closeBtn) closeBtn.addEventListener("click", closeA11yModal);
  if (doneBtn) doneBtn.addEventListener("click", closeA11yModal);

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      prefs = { ...DEFAULT_A11Y_PREFS };
      applyAndRender();
    });
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeA11yModal();
    });
  }

  window.addEventListener("keydown", (e) => {
    if (!modalBackdrop || !modalBackdrop.classList.contains("open")) return;
    if (e.key === "Escape") {
      closeA11yModal();
      return;
    }
    if (e.key === "Tab") {
      const focusable = Array.from(modalBackdrop.querySelectorAll("button, [href], input, select, [tabindex]:not([tabindex='-1'])"))
        .filter(el => !el.disabled && el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  document.querySelectorAll("[data-a11y-step]").forEach(btn => {
    btn.addEventListener("click", () => {
      const [key, deltaStr] = btn.dataset.a11yStep.split(":");
      stepPreference(key, Number(deltaStr));
    });
  });

  document.querySelectorAll("[data-a11y-set]").forEach(btn => {
    btn.addEventListener("click", () => {
      const [key, val] = btn.dataset.a11ySet.split(":");
      prefs[key] = val;
      applyAndRender();
    });
  });

  const bindSwitch = (id, prefKey) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener("click", () => {
      prefs[prefKey] = !prefs[prefKey];
      applyAndRender();
    });
  };
  bindSwitch("a11yToggleBold", "boldText");
  bindSwitch("a11yToggleMotion", "reducedMotion");
  bindSwitch("a11yToggleInvert", "invertColors");
  bindSwitch("a11yToggleTouch", "largeTouch");

  if (btnFontIncrease) {
    btnFontIncrease.addEventListener("click", () => stepPreference("fontScale", 10));
  }
  if (btnFontDecrease) {
    btnFontDecrease.addEventListener("click", () => stepPreference("fontScale", -10));
  }

  if (mediaDark && typeof mediaDark.addEventListener === "function") {
    mediaDark.addEventListener("change", () => {
      if (prefs.theme === "dispositivo") applyAndRender();
    });
  }

  applyAndRender();
}

/* ==========================================================================
   10. VLIBRAS (PLUGIN OFICIAL UNICO)
   ========================================================================== */
function initVLibras() {
  let widgetInitialized = false;

  function tryInitWidget() {
    if (widgetInitialized) return;
    if (window.VLibras && typeof window.VLibras.Widget === "function") {
      try {
        new window.VLibras.Widget("https://vlibras.gov.br/app");
        widgetInitialized = true;
      } catch {
        // Ignora falha caso indisponivel no modo offline
      }
    }
  }

  function loadVLibrasScript() {
    if (widgetInitialized || document.querySelector('script[src*="vlibras-plugin.js"]')) {
      tryInitWidget();
      return;
    }
    const script = document.createElement("script");
    script.src = "https://vlibras.gov.br/app/vlibras-plugin.js";
    script.async = true;
    script.onload = tryInitWidget;
    document.body.appendChild(script);
  }

  if (document.readyState === "complete") {
    loadVLibrasScript();
  } else {
    window.addEventListener("load", loadVLibrasScript, { once: true });
  }
}
