/* ==========================================================================
   Moritz Bertz — Portfolio Interactivity (Vanilla JS, Zero Build Step)
   ========================================================================== */

const PIPELINE_STAGES = [
  {
    phase: 'PHASE 01 / 05',
    duration: '0 – 15 s',
    endSeconds: 15,
    title: 'GitOps-Trigger über GitLab CI/CD',
    desc: 'Ein Push auf die deklarative Infrastruktur-Konfiguration startet die versionskontrollierte GitLab-CI/CD-Pipeline. Jede Änderung ist vollständig nachvollziehbar – bei Fehlkonfiguration ist ein kompletter Git-Rollback in unter 2 Minuten möglich.',
    tags: ['GitLab CI/CD', 'GitOps', 'Versionskontrolle'],
    output: '✓ Pipeline-Job validiert & freigegeben',
  },
  {
    phase: 'PHASE 02 / 05',
    duration: '15 – 55 s',
    endSeconds: 55,
    title: 'Deklarative Provisionierung via OpenTofu & Proxmox',
    desc: 'OpenTofu/Terraform kommuniziert über den bpg/proxmox-Provider mit der Proxmox-VE-API und legt die neue Windows-Server-VM samt Ressourcen-Profil in einem netzwerkseitig isolierten, dedizierten VLAN an.',
    tags: ['OpenTofu / Terraform', 'bpg/proxmox', 'Proxmox VE', 'Dediziertes VLAN'],
    output: '✓ VM-Ressourcen & isoliertes VLAN provisioniert',
  },
  {
    phase: 'PHASE 03 / 05',
    duration: '55 – 90 s',
    endSeconds: 90,
    title: 'Klonen des gehärteten Golden Image (Sysprep)',
    desc: 'Statt einer zeitintensiven manuellen Installation wird ein per Sysprep standardisiertes Windows-Server-Template geklont. Das sorgt für reproduzierbare, identische Systemstände ohne Konfigurationsdrift.',
    tags: ['Windows Server', 'Golden Image', 'Sysprep', 'Template'],
    output: '✓ Master-Template geklont & Boot-Medium bereit',
  },
  {
    phase: 'PHASE 04 / 05',
    duration: '90 – 125 s',
    endSeconds: 125,
    title: 'Zero-Touch-Bootstrapping mit Cloudbase-Init',
    desc: 'Beim ersten Start übernimmt Cloudbase-Init automatisch die vollständige System-Initialisierung über das bereitgestellte Konfigurations-ISO: Hostname, statische Netzwerkkonfiguration, Zugangsdaten und Start-Skripte.',
    tags: ['Cloudbase-Init', 'Zero-Touch', 'Konfigurations-ISO'],
    output: '✓ Hostname, Netzwerk & Initial-Skripte angewendet',
  },
  {
    phase: 'PHASE 05 / 05',
    duration: '125 – 145 s',
    endSeconds: 145,
    title: 'Automatisierter AD-Domänenbeitritt & Live-Schaltung',
    desc: 'Abschließend führt PowerShell den automatisierten Active-Directory-Domänenbeitritt durch. Nach exakt 145 Sekunden ist die Windows-Server-Instanz vollständig konfiguriert und produktiv im Netzwerk erreichbar.',
    tags: ['PowerShell', 'Active Directory', 'Zero-Touch Ready'],
    output: '✓ Server in AD-Domäne & nach 145 s im Netzwerk erreichbar',
  },
];

const PROJECTS_DATA = {
  'active-directory': {
    category: 'Infrastruktur & Virtualisierung',
    title: 'Zentrale Benutzer- und Rechteverwaltung mit Active Directory',
    image: 'images/infpic/active-directory-arch.svg',
    alt: 'Active Directory Infrastruktur mit OU- und GPO-Architektur',
    summary: 'Einrichtung und Konfiguration einer Active-Directory-Infrastruktur mit Gruppenrichtlinien.',
    highlights: [
      'Einrichtung eines Domänencontrollers unter Windows Server 2022',
      'Strukturierte OU-Organisation für effiziente Verwaltung',
      'Implementierung von Gruppenrichtlinien (GPOs)',
      'Automatisierte Druckerzuweisung und Netzlaufwerke',
      'Passwortrichtlinien und Sicherheitseinstellungen',
    ],
    stackLabel: 'Tech-Stack',
    stack: [
      'Windows Server 2022',
      'Group Policy Management Console (GPMC)',
      'Remote Server Administration Tools (RSAT)',
    ],
    action: {
      type: 'modal',
      target: 'adDocModal',
      label: 'OU-Dokumentation ansehen',
    },
  },
  'dmz-netzwerk': {
    category: 'Netzwerk & Sicherheit',
    title: 'DMZ-Netzwerk mit Cisco Packet Tracer',
    image: 'images/infpic/dmz-topology.svg',
    alt: 'DMZ-Netzwerk Topologie (Intern, DMZ, Extern)',
    summary: 'Ein komplexes Netzwerk-Setup mit DMZ (Demilitarized Zone) zur sicheren Trennung von internen und externen Diensten.',
    highlights: [
      'Netzwerksegmentierung in drei Zonen (Intern, DMZ, Extern)',
      'Konfiguration von zwei Routern (Edge & Internal) und einem Layer-3-Switch',
      'Implementierung von Access Control Lists (ACLs) für Sicherheit',
      'Statisches Routing zwischen den Netzwerkzonen',
      'IP-Adressierung und Subnetting (192.168.10.0/24, 192.168.20.0/24, 203.0.113.0/24)',
      'Testen der Netzwerkverbindungen und Sicherheitsregeln',
    ],
    stackLabel: 'Gelernte Fähigkeiten',
    stack: [
      'Netzwerksegmentierung und DMZ-Konzepte',
      'Router- und Switch-Konfiguration',
      'ACL-Implementierung für Zugriffskontrolle',
      'Netzwerksicherheit und Best Practices',
    ],
  },
  'vlan-segmentierung': {
    category: 'Netzwerk & Sicherheit',
    title: 'Segmentierung eines Netzwerks mit VLANs und Layer-3-Routing',
    image: 'images/infpic/vlan-routing.svg',
    alt: 'VLAN-Segmentierung mit 802.1Q Trunking und Layer-3-Routing',
    summary: 'Implementierung einer VLAN-basierten Netzwerksegmentierung mit Inter-VLAN-Routing.',
    highlights: [
      'Entwicklung eines VLAN-Konzepts für verschiedene Abteilungen',
      'Konfiguration von Trunk-Ports und Access-Ports',
      'Einrichtung von Inter-VLAN-Routing',
      'Implementierung von Sicherheitsrichtlinien pro VLAN',
      'Netzwerksegmentierung für optimale Performance',
    ],
    stackLabel: 'Tech-Stack',
    stack: [
      'Cisco IOS / Packet Tracer',
      'pfSense Firewall',
      'Unifi Network Controller',
    ],
  },
  'windows-deployment': {
    category: 'Infrastruktur & Virtualisierung',
    title: 'Automatisierte Windows-Installation via PXE und WDS',
    image: 'images/infpic/wds-pxe-deploy.svg',
    alt: 'Windows Deployment Services mit PXE-Boot und unattended.xml',
    summary: 'Einrichtung eines Windows Deployment Services Servers für automatisierte Systeminstallationen.',
    highlights: [
      'Konfiguration eines WDS-Servers',
      'Erstellung und Anpassung von Bootimages',
      'Entwicklung von Antwortdateien (unattended.xml)',
      'Integration von Treibern und Updates',
      'PXE-Boot-Konfiguration',
    ],
    stackLabel: 'Tech-Stack',
    stack: [
      'Windows Server Core/GUI',
      'Deployment Image Servicing and Management (DISM)',
      'Windows Deployment Services (WDS)',
    ],
  },
  'hyperv-virtualisierung': {
    category: 'Infrastruktur & Virtualisierung',
    title: 'Servervirtualisierung mit Hyper-V und VHDX-Snapshots',
    image: 'images/infpic/hyperv-virtualization.svg',
    alt: 'Microsoft Hyper-V Servervirtualisierung und VHDX-Snapshots',
    summary: 'Implementierung einer Hyper-V-basierten Virtualisierungsinfrastruktur.',
    highlights: [
      'Einrichtung eines Hyper-V-Hosts',
      'Konfiguration virtueller Netzwerke',
      'Erstellung und Verwaltung von VMs',
      'Implementierung von VHDX-Snapshots',
      'Performance-Optimierung',
    ],
    stackLabel: 'Tech-Stack',
    stack: [
      'Microsoft Hyper-V',
      'PowerShell für Automatisierung',
      'VHDX-Dateisystem',
      'Windows Admin Center',
    ],
  },
  'powershell-automation': {
    category: 'Automatisierung & Web',
    title: 'Automatisierung von Benutzeranlagen mit PowerShell-Skripten',
    image: 'images/infpic/powershell-ad-automation.svg',
    alt: 'PowerShell-Skript zur CSV-basierten AD-Benutzeranlage',
    summary: 'Entwicklung von PowerShell-Skripten zur Automatisierung von Benutzeranlagen.',
    highlights: [
      'Erstellung von Benutzerkonten in Active Directory',
      'Automatisierte Einrichtung von Homeverzeichnissen',
      'Verwaltung von Gruppenmitgliedschaften',
      'Passwort-Management und -Sicherheit',
      'CSV-basierte Massenverarbeitung',
    ],
    stackLabel: 'Tech-Stack',
    stack: [
      'PowerShell',
      'Active Directory Module',
      'CSV-Import/Export',
    ],
  },
  'portfolio-website': {
    category: 'Web & Eigenentwicklung',
    title: 'Portfolio Website (GitHub Pages)',
    image: 'images/infpic/website.png?v=4',
    alt: 'Aktuelle Portfolio-Website von Moritz Bertz',
    summary: 'Eine responsive, ohne Frameworks entwickelte Bewerbungs-Website, die meine Fähigkeiten und Projekte präsentiert.',
    highlights: [
      'Semantisches HTML5 & modernes CSS3 für responsives Design inkl. Druckansicht',
      'Vanilla JavaScript für interaktive Komponenten ohne Build-Step',
      'Interaktive 3D-Digital-Visitenkarte & 5-Phasen-IaC-Pipeline-Simulator',
      'Dark/Light Mode Toggle mit Persistenz & Barrierefreiheit (Focus-Trap, Reduced Motion)',
      'Direktes Static-Hosting auf GitHub Pages',
    ],
    stackLabel: 'Tech-Stack',
    stack: [
      'Semantic HTML5',
      'Modern CSS3 (Grid & Flexbox)',
      'Vanilla JavaScript (ES6+)',
      'GitHub Pages',
    ],
    action: {
      type: 'external',
      href: 'https://github.com/MoritzBertz/MoritzBertz.github.io',
      label: 'GitHub-Repository öffnen',
    },
  },
};

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/* ==========================================================================
   Toast Helper
   ========================================================================== */
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.hidden = false;
  void toast.offsetWidth;
  toast.classList.add('open');

  toastTimer = setTimeout(() => {
    toast.classList.remove('open');
    setTimeout(() => {
      toast.hidden = true;
    }, prefersReducedMotion() ? 0 : 220);
  }, 2400);
}

/* ==========================================================================
   1. Theme Toggle (Dark-First + Persistenz)
   ========================================================================== */
function initTheme() {
  const toggleBtn = document.getElementById('themeToggle');
  if (!toggleBtn) return;

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    localStorage.setItem('darkMode', theme === 'dark' ? 'enabled' : 'disabled');
    toggleBtn.setAttribute(
      'aria-label',
      theme === 'dark' ? 'Auf helles Design umschalten' : 'Auf dunkles Design umschalten'
    );
  }

  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  toggleBtn.setAttribute(
    'aria-label',
    current === 'dark' ? 'Auf helles Design umschalten' : 'Auf dunkles Design umschalten'
  );

  toggleBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });
}

/* ==========================================================================
   2. Navigation, Mobile Drawer & Scroll-Spy
   ========================================================================== */
function initNavigation() {
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

  function setDrawer(open) {
    if (!mobileBtn || !drawer) return;
    drawer.hidden = !open;
    mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileBtn.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
  }

  if (mobileBtn && drawer) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = mobileBtn.getAttribute('aria-expanded') === 'true';
      setDrawer(!isOpen);
    });

    document.addEventListener('click', (e) => {
      if (drawer.hidden) return;
      if (!drawer.contains(e.target) && !mobileBtn.contains(e.target)) {
        setDrawer(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hidden) {
        setDrawer(false);
        mobileBtn.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 960 && !drawer.hidden) {
        setDrawer(false);
      }
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      setDrawer(false);
    });
  });

  const sections = document.querySelectorAll('section[id]');
  if (!sections.length) return;

  function setActive(id) {
    navLinks.forEach((link) => {
      const isMatch = link.dataset.section === id;
      link.classList.toggle('active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
  );

  sections.forEach((sec) => spy.observe(sec));
}

/* ==========================================================================
   3. Interactive 3D Digital Business Card (Tilt + Spotlight + Flip + inert)
   ========================================================================== */
function initBusinessCard() {
  const stage = document.getElementById('vcardStage');
  const tilt = document.getElementById('vcardTilt');
  const card = document.getElementById('vcard');
  if (!stage || !tilt || !card) return;

  const frontFace = card.querySelector('.vcard-front');
  const backFace = card.querySelector('.vcard-back');
  const flipButtons = card.querySelectorAll('[data-flip-card]');

  function setFlipped(flipped, { moveFocus = false } = {}) {
    card.setAttribute('data-flipped', flipped ? 'true' : 'false');
    if (frontFace) {
      frontFace.setAttribute('aria-hidden', flipped ? 'true' : 'false');
      frontFace.inert = flipped;
    }
    if (backFace) {
      backFace.setAttribute('aria-hidden', flipped ? 'false' : 'true');
      backFace.inert = !flipped;
    }
    if (moveFocus) {
      const targetFace = flipped ? backFace : frontFace;
      const targetBtn = targetFace ? targetFace.querySelector('[data-flip-card]') : null;
      if (targetBtn) {
        setTimeout(() => targetBtn.focus({ preventScroll: true }), prefersReducedMotion() ? 0 : 120);
      }
    }
  }

  flipButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isFlipped = card.getAttribute('data-flipped') === 'true';
      setFlipped(!isFlipped, { moveFocus: true });
    });
  });

  // Initial sync
  setFlipped(false);

  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!canHover || prefersReducedMotion()) return;

  const MAX_ROT = 7;

  stage.addEventListener('pointermove', (e) => {
    const rect = stage.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * (MAX_ROT * 2);
    const rx = (0.5 - py) * (MAX_ROT * 2);

    tilt.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    tilt.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    tilt.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
  });

  stage.addEventListener('pointerleave', () => {
    tilt.style.transform = 'rotateX(0deg) rotateY(0deg)';
  });
}

/* ==========================================================================
   4. Interactive 5-Stage IHK IaC Pipeline Simulator (inkl. Tastaturnavigation)
   ========================================================================== */
function initPipelineSimulator() {
  const root = document.getElementById('pipelineSimulator');
  if (!root) return;

  const stepButtons = Array.from(root.querySelectorAll('.pipeline-step'));
  const inspector = document.getElementById('pipelineInspector');
  const railFill = document.getElementById('pipelineRailFill');
  const runBtn = document.getElementById('pipelineRunBtn');
  const runLabel = document.getElementById('pipelineRunLabel');
  const statusBadge = document.getElementById('pipelineStatusBadge');
  const statusText = document.getElementById('pipelineStatusText');
  const timerEl = document.getElementById('pipelineTimer');

  const phaseEl = document.getElementById('inspectorPhase');
  const durationEl = document.getElementById('inspectorDuration');
  const titleEl = document.getElementById('inspectorTitle');
  const descEl = document.getElementById('inspectorDesc');
  const tagsEl = document.getElementById('inspectorTags');
  const outputEl = document.getElementById('inspectorOutput');

  let simRaf = null;
  let isRunning = false;

  function formatSeconds(sec) {
    return `${String(Math.round(sec)).padStart(3, '0')} s / 145 s`;
  }

  function renderStage(index, { markCompletedUpTo = -1, focusTab = false } = {}) {
    const stage = PIPELINE_STAGES[index];
    if (!stage) return;

    stepButtons.forEach((btn, i) => {
      const isCurrent = i === index;
      btn.classList.toggle('active', isCurrent);
      btn.classList.toggle('completed', i <= markCompletedUpTo);
      btn.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
      btn.setAttribute('tabindex', isCurrent ? '0' : '-1');
    });

    if (inspector && stepButtons[index]) {
      inspector.setAttribute('aria-labelledby', stepButtons[index].id);
    }

    const pct = (index / (PIPELINE_STAGES.length - 1)) * 100;
    if (railFill) railFill.style.width = `${pct}%`;

    if (phaseEl) phaseEl.textContent = stage.phase;
    if (durationEl) durationEl.textContent = stage.duration;
    if (titleEl) titleEl.textContent = stage.title;
    if (descEl) descEl.textContent = stage.desc;
    if (outputEl) outputEl.textContent = stage.output;

    if (tagsEl) {
      tagsEl.innerHTML = '';
      stage.tags.forEach((tag) => {
        const span = document.createElement('span');
        span.className = 'tech-chip tech-chip--accent';
        span.textContent = tag;
        tagsEl.appendChild(span);
      });
    }

    if (focusTab && stepButtons[index]) {
      stepButtons[index].focus({ preventScroll: true });
    }
  }

  function stopSimulation() {
    if (simRaf) {
      cancelAnimationFrame(simRaf);
      simRaf = null;
    }
    isRunning = false;
    if (runLabel) runLabel.textContent = 'Deployment simulieren';
  }

  function selectManualStage(idx, { focusTab = false } = {}) {
    stopSimulation();
    statusBadge.classList.remove('is-running', 'is-done');
    statusText.textContent = `Phase ${idx + 1} von 5 ausgewählt`;
    timerEl.textContent = formatSeconds(PIPELINE_STAGES[idx].endSeconds);
    renderStage(idx, { markCompletedUpTo: idx - 1, focusTab });
  }

  stepButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => selectManualStage(idx));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        selectManualStage((idx + 1) % stepButtons.length, { focusTab: true });
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        selectManualStage((idx - 1 + stepButtons.length) % stepButtons.length, { focusTab: true });
      } else if (e.key === 'Home') {
        e.preventDefault();
        selectManualStage(0, { focusTab: true });
      } else if (e.key === 'End') {
        e.preventDefault();
        selectManualStage(stepButtons.length - 1, { focusTab: true });
      }
    });
  });

  if (runBtn) {
    runBtn.addEventListener('click', () => {
      if (isRunning) {
        stopSimulation();
        statusBadge.classList.remove('is-running', 'is-done');
        statusText.textContent = 'Simulation pausiert';
        return;
      }

      if (prefersReducedMotion()) {
        renderStage(PIPELINE_STAGES.length - 1, { markCompletedUpTo: PIPELINE_STAGES.length - 1 });
        timerEl.textContent = formatSeconds(145);
        statusBadge.classList.remove('is-running');
        statusBadge.classList.add('is-done');
        statusText.textContent = 'Zero-Touch-Deployment abgeschlossen · Server erreichbar';
        return;
      }

      isRunning = true;
      runLabel.textContent = 'Stoppen';
      statusBadge.classList.remove('is-done');
      statusBadge.classList.add('is-running');
      statusText.textContent = 'Zero-Touch-Deployment läuft (Zeitraffer)...';

      const SIM_DURATION_MS = 5200;
      const TOTAL_VIRTUAL_SEC = 145;
      let startTime = null;
      let lastStageRendered = -1;

      function tick(now) {
        if (startTime === null) startTime = now;
        const progress = Math.min((now - startTime) / SIM_DURATION_MS, 1);
        const virtualSec = progress * TOTAL_VIRTUAL_SEC;

        timerEl.textContent = formatSeconds(virtualSec);
        if (railFill) railFill.style.width = `${(progress * 100).toFixed(1)}%`;

        let stageIdx = PIPELINE_STAGES.findIndex((s) => virtualSec <= s.endSeconds);
        if (stageIdx === -1) stageIdx = PIPELINE_STAGES.length - 1;

        if (stageIdx !== lastStageRendered) {
          lastStageRendered = stageIdx;
          renderStage(stageIdx, { markCompletedUpTo: stageIdx - 1 });
        }

        if (progress < 1) {
          simRaf = requestAnimationFrame(tick);
        } else {
          simRaf = null;
          isRunning = false;
          runLabel.textContent = 'Erneut simulieren';
          statusBadge.classList.remove('is-running');
          statusBadge.classList.add('is-done');
          statusText.textContent = 'Deployment abgeschlossen · Server in 145 s erreichbar';
          renderStage(PIPELINE_STAGES.length - 1, { markCompletedUpTo: PIPELINE_STAGES.length - 1 });
        }
      }

      simRaf = requestAnimationFrame(tick);
    });
  }

  renderStage(0);
}

/* ==========================================================================
   5. Unified Accessible Modal Manager (mit Focus-Trap & Background inert)
   ========================================================================== */
const ModalManager = (function () {
  let activeModal = null;
  let lastTrigger = null;
  const closeTimers = new Map();
  const FOCUSABLE = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

  function setBackgroundInert(isInert) {
    ['#siteHeader', '#main-content', '.site-footer'].forEach((sel) => {
      const el = document.querySelector(sel);
      if (el) el.inert = isInert;
    });
  }

  function handleTabTrap(e) {
    if (e.key !== 'Tab' || !activeModal) return;
    const focusables = Array.from(activeModal.querySelectorAll(FOCUSABLE)).filter(
      (el) => el.offsetParent !== null
    );
    if (!focusables.length) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function open(id, triggerEl) {
    const modal = document.getElementById(id);
    if (!modal) return;

    if (activeModal && activeModal !== modal) {
      close(activeModal.id, { restoreFocus: false });
    }

    clearTimeout(closeTimers.get(id));
    lastTrigger = triggerEl || document.activeElement;
    activeModal = modal;

    modal.querySelectorAll('iframe[data-src]').forEach((frame) => {
      if (!frame.getAttribute('src')) {
        frame.setAttribute('src', frame.dataset.src);
      }
    });

    modal.hidden = false;
    document.body.classList.add('modal-open');
    setBackgroundInert(true);
    void modal.offsetWidth;
    requestAnimationFrame(() => modal.classList.add('open'));

    const closeBtn = modal.querySelector('[data-close-modal]');
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function close(id, { restoreFocus = true } = {}) {
    const modal = id ? document.getElementById(id) : activeModal;
    if (!modal) return;

    modal.classList.remove('open');
    if (activeModal === modal) activeModal = null;

    if (!activeModal) {
      document.body.classList.remove('modal-open');
      setBackgroundInert(false);
    }

    const delay = prefersReducedMotion() ? 0 : 240;
    const timer = setTimeout(() => {
      modal.hidden = true;
    }, delay);
    closeTimers.set(modal.id, timer);

    if (restoreFocus && lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus({ preventScroll: true });
    }
  }

  function init() {
    document.querySelectorAll('[data-open-modal]').forEach((btn) => {
      btn.addEventListener('click', () => open(btn.dataset.openModal, btn));
    });

    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) close(backdrop.id);
      });

      backdrop.querySelectorAll('[data-close-modal]').forEach((btn) => {
        btn.addEventListener('click', () => close(backdrop.id));
      });
    });

    document.addEventListener('keydown', (e) => {
      if (!activeModal) return;
      if (e.key === 'Escape') {
        close(activeModal.id);
      } else if (e.key === 'Tab') {
        handleTabTrap(e);
      }
    });
  }

  return { init, open, close };
})();

/* ==========================================================================
   6. Praxisprojekte — Filter & Dynamic Detail Modal
   ========================================================================== */
function initProjects() {
  const grid = document.getElementById('projectsGrid');
  const filterButtons = document.querySelectorAll('.filter-btn[data-filter]');
  const modalCat = document.getElementById('projectModalCat');
  const modalTitle = document.getElementById('projectModalTitle');
  const modalBody = document.getElementById('projectModalBody');
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll('.project-card'));

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      grid.setAttribute('data-active-filter', filter);
      filterButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

      cards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.hidden = !show;
      });
    });
  });

  function openProjectDetail(projectId, triggerEl) {
    const data = PROJECTS_DATA[projectId];
    if (!data || !modalBody) return;

    if (modalCat) modalCat.textContent = data.category.toUpperCase();
    if (modalTitle) modalTitle.textContent = data.title;
    modalBody.innerHTML = '';

    const img = document.createElement('img');
    img.className = 'pmodal-hero-img';
    img.src = data.image;
    img.alt = data.alt;
    modalBody.appendChild(img);

    const p = document.createElement('p');
    p.className = 'pmodal-summary';
    p.textContent = data.summary;
    modalBody.appendChild(p);

    const hOver = document.createElement('h4');
    hOver.className = 'pmodal-section-title';
    hOver.textContent = 'Umsetzung & Schwerpunkte';
    modalBody.appendChild(hOver);

    const ul = document.createElement('ul');
    ul.className = 'clean-list';
    data.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      ul.appendChild(li);
    });
    modalBody.appendChild(ul);

    const hStack = document.createElement('h4');
    hStack.className = 'pmodal-section-title';
    hStack.textContent = data.stackLabel || 'Tech-Stack';
    modalBody.appendChild(hStack);

    const tags = document.createElement('div');
    tags.className = 'tag-cloud';
    data.stack.forEach((s) => {
      const chip = document.createElement('span');
      chip.className = 'tech-chip tech-chip--accent';
      chip.textContent = s;
      tags.appendChild(chip);
    });
    modalBody.appendChild(tags);

    if (data.action) {
      const actionsWrap = document.createElement('div');
      actionsWrap.className = 'pmodal-actions';

      if (data.action.type === 'modal') {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn btn-primary';
        btn.textContent = data.action.label;
        btn.addEventListener('click', () => {
          ModalManager.open(data.action.target, triggerEl);
        });
        actionsWrap.appendChild(btn);
      } else if (data.action.type === 'external') {
        const a = document.createElement('a');
        a.className = 'btn btn-primary';
        a.href = data.action.href;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = data.action.label;
        actionsWrap.appendChild(a);
      }
      modalBody.appendChild(actionsWrap);
    }

    ModalManager.open('projectDetailModal', triggerEl);
  }

  grid.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectDetail(btn.dataset.openProject, btn);
    });
  });
}

/* ==========================================================================
   7. Kompetenzen — Cluster Accordions & Toggle All
   ========================================================================== */
function initSkills() {
  const items = Array.from(document.querySelectorAll('.skill-item'));
  const toggleAllBtn = document.getElementById('toggleAllSkillsBtn');
  if (!items.length) return;

  function setItemOpen(item, open) {
    item.classList.toggle('open', open);
    const trigger = item.querySelector('.skill-trigger');
    if (trigger) trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function syncToggleAllLabel() {
    if (!toggleAllBtn) return;
    const allOpen = items.every((item) => item.classList.contains('open'));
    toggleAllBtn.textContent = allOpen ? 'Alle Details schließen' : 'Alle Details öffnen';
    toggleAllBtn.setAttribute('aria-expanded', allOpen ? 'true' : 'false');
  }

  items.forEach((item) => {
    const trigger = item.querySelector('.skill-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const next = !item.classList.contains('open');
      // Echtes Akkordeon: beim Öffnen eines Punktes alle anderen automatisch schließen
      items.forEach((other) => {
        if (other !== item) setItemOpen(other, false);
      });
      setItemOpen(item, next);
      syncToggleAllLabel();
    });
  });

  if (toggleAllBtn) {
    toggleAllBtn.addEventListener('click', () => {
      const allOpen = items.every((item) => item.classList.contains('open'));
      items.forEach((item) => setItemOpen(item, !allOpen));
      syncToggleAllLabel();
    });
  }

  syncToggleAllLabel();
}

/* ==========================================================================
   8. Werdegang — View Switch (Komplett / Berufserfahrung / Bildung)
   ========================================================================== */
function initCareerFilter() {
  const grid = document.getElementById('careerGrid');
  const buttons = document.querySelectorAll('.filter-btn[data-career-view]');
  if (!grid || !buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const view = btn.dataset.careerView;
      grid.setAttribute('data-view', view);
      buttons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
    });
  });
}

/* ==========================================================================
   9. One-Click Email Copy & Prefill Contact CTAs
   ========================================================================== */
function initCopyEmail() {
  const copyButtons = document.querySelectorAll('[data-copy-email]');
  if (!copyButtons.length) return;

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(helper);
    return ok;
  }

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.dataset.copyEmail;
      const stateEl = btn.querySelector('.vcard-copy-state') || btn;
      const original = stateEl.textContent;
      try {
        await copyText(email);
        stateEl.textContent = 'Kopiert ✓';
        showToast('E-Mail-Adresse in die Zwischenablage kopiert');
        setTimeout(() => {
          stateEl.textContent = original;
        }, 2000);
      } catch {
        showToast('Bitte direkt per E-Mail-Link kopieren');
      }
    });
  });
}

function initPrefillContact() {
  const messageField = document.getElementById('message');
  const nameField = document.getElementById('name');
  if (!messageField) return;

  document.querySelectorAll('[data-prefill-contact]').forEach((link) => {
    link.addEventListener('click', () => {
      const text = link.dataset.prefillContact;
      if (text && (!messageField.value.trim() || messageField.dataset.prefilled === 'true')) {
        messageField.value = text;
        messageField.dataset.prefilled = 'true';
      }
      if (nameField) {
        setTimeout(() => nameField.focus({ preventScroll: true }), 420);
      }
    });
  });

  messageField.addEventListener('input', () => {
    messageField.dataset.prefilled = 'false';
  });
}

/* ==========================================================================
   10. Contact Form (Formspree)
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const formMsg = document.getElementById('form-msg');
  if (!form || !formMsg) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalHTML = submitBtn.innerHTML;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Wird gesendet...';
    formMsg.textContent = '';
    formMsg.className = 'form-msg';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) {
        throw new Error('Netzwerk-Antwort war nicht ok');
      }

      formMsg.textContent = 'Vielen Dank! Ihre Nachricht wurde erfolgreich gesendet.';
      formMsg.classList.add('is-success');
      form.reset();
    } catch {
      formMsg.textContent = 'Fehler beim Senden. Bitte versuchen Sie es später erneut oder schreiben Sie direkt per E-Mail.';
      formMsg.classList.add('is-error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalHTML;
    }
  });
}

/* ==========================================================================
   11. Scroll Reveal
   ========================================================================== */
function initScrollReveal() {
  const nodes = document.querySelectorAll('.reveal');
  if (!nodes.length) return;

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    nodes.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  nodes.forEach((el) => observer.observe(el));
}

function initPrintButton() {
  document.querySelectorAll('[data-print-page]').forEach((btn) => {
    btn.addEventListener('click', () => window.print());
  });
}

/* ==========================================================================
   Bootstrap
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initBusinessCard();
  initPipelineSimulator();
  ModalManager.init();
  initProjects();
  initSkills();
  initCareerFilter();
  initCopyEmail();
  initPrefillContact();
  initPrintButton();
  initContactForm();
  initScrollReveal();
});
