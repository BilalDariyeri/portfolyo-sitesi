const projectData = {
  "S3M NAC Sistemi": {
    desc: "Serhat Ahmet Özdemir ile birlikte geliştirilen S3M NAC: FreeRADIUS tabanlı ağ erişim kontrolü (AAA), PAP/MAB kimlik doğrulama, rate limiting ve oturum muhasebesi. FastAPI politika motoru, PostgreSQL, Redis ve Docker Compose ile üretime yakın demo mimarisi.",
    mermaid: "graph TB\n U[İstemci PAP/MAB] --> R[FreeRADIUS]\n R --> P[(PostgreSQL)]\n R --> X[(Redis)]\n F[FastAPI Politika] --> R\n R -->|rlm_rest| F\n style R fill:#3279f9,stroke:#fff,stroke-width:2px"
  },
  "Stockcontrol": {
    desc: "Serhat Ahmet Özdemir ile ortak yürütülen stok ve envanter takip projesi. Python ekosisteminde veri tutarlılığı ve raporlama odaklı modüler yapı.",
    mermaid: "graph LR\n UI[Stok Arayüzü] --> API[Python Servis]\n API --> DB[(Veri deposu)]\n API --> RAP[Raporlama]\n style API fill:#34A853,stroke:#fff,stroke-width:2px"
  },
  "MUBA Muhasebe": {
    desc: "Serhat Ahmet Özdemir ile geliştirilen muhasebe ve müşteri takip uygulaması (MUBA). İş kuralları ve kayıt akışları Python tarafında modellenmiştir.",
    mermaid: "graph TD\n M[Müşteri / Fatura UI] --> S[Python İş Katmanı]\n S --> H[(Muhasebe DB)]\n S --> T[Carî Takip]\n style S fill:#FBBC05,stroke:#333,stroke-width:2px"
  },
  "Yves Rocher AI": {
    desc: "Bu projede basit bir REST API yerine, otonom ve gecikmesiz bir sesli müşteri deneyimi için Real-Time mimari kurgulandı. Python tabanlı otonom karar mekanizması, Verimor SIP protokolü ve LiveKit ile entegre edilerek uçtan uca bir haberleşme köprüsü kuruldu.",
    mermaid: "graph TD\n A[LiveKit Ses Akışı] -->|Real-time| B(Python AI Backend)\n B -->|SIP Protokolü| C[Verimor Santral]\n B -->|Log & Analiz| D[(MongoDB)]\n style B fill:#3279f9,stroke:#fff,stroke-width:2px"
  },
  "Okutopia": {
    desc: "Engelli bireyler için geliştirilen bu sistemde, anlık veri senkronizasyonu ve esnek ölçeklenebilirlik için Node.js ve MongoDB tercih edildi. Mobil arayüz Flutter ile geliştirilerek cross-platform performansı maksimize edildi.",
    mermaid: "graph LR\n A[Flutter Mobil UI] <-->|REST/Socket| B{Node.js API}\n B <--> C[(MongoDB Cluster)]\n B <--> D[Firebase Auth]\n style B fill:#ff4b4b,stroke:#fff,stroke-width:2px"
  },
  "EcoNode OSB": {
    desc: "Endüstriyel karbon ayak izini otonom takip eden finansal IoT ağı. Fabrikalardaki sensör verileri ara katmanda işlenerek, güvenilirlik ve şeffaflık için doğrudan Blockchain ağına yazılacak şekilde tasarlandı.",
    mermaid: "graph TD\n A[IoT Sensörleri] -->|MQTT| B(Veri İşleme Katmanı)\n B -->|Akıllı Kontrat| C{Blockchain Ağı}\n C --> D[Karbon Sertifikası]\n style C fill:#00e5ff,stroke:#fff,stroke-width:2px"
  }
};

gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mouse Tracking Blob (Wow Effect)
  const blob = document.getElementById("cursor-blob");

  if (blob) {
    document.body.onpointermove = event => {
      const { clientX, clientY } = event;

      let color = `conic-gradient(from 0deg, var(--c-blue), var(--c-red), var(--c-yellow), var(--c-green), var(--c-blue))`;

      blob.style.background = color;

      blob.animate({
        left: `${clientX}px`,
        top: `${clientY}px`
      }, { duration: 3000, fill: "forwards" });
    };
  }

  // 2. Intersection Observer for Scroll Reveals
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.hidden').forEach((el) => observer.observe(el));

  // 3. GSAP Animations for Hero Section
  gsap.from('.hero-title', {
    opacity: 0,
    y: 100,
    duration: 1.5,
    ease: "power4.out"
  });

  gsap.from('.hero-subtitle', {
    opacity: 0,
    y: 50,
    duration: 1.5,
    delay: 0.3,
    ease: "power4.out"
  });

  gsap.from('.hero-buttons', {
    opacity: 0,
    scale: 0.8,
    duration: 1,
    delay: 0.5,
    ease: "back.out(1.7)"
  });

  // ==========================================
  // 4. GERÇEK YAPAY ZEKA ASİSTANI (VERCEL API BAĞLANTISI)
  // ==========================================
  const chatTrigger = document.getElementById('ai-chat-trigger');
  const chatBox = document.getElementById('ai-chat-box');
  const chatClose = document.getElementById('chat-close');
  const chatInput = document.getElementById('chat-input');
  const chatSend = document.getElementById('chat-send');
  const chatMessages = document.getElementById('chat-messages');

  const projectModal = document.getElementById('project-modal');
  const modalTitle = document.getElementById('modal-project-title');
  const modalDescription = document.getElementById('modal-description');
  const modalGithubBtn = document.getElementById('modal-github-btn');
  const modalCloseBtn = document.getElementById('project-modal-close');
  const projectsSection = document.getElementById('projects');
  const githubDiscoverLink = document.getElementById('github-discover-link');

  if (githubDiscoverLink && projectsSection?.dataset.githubUser) {
    githubDiscoverLink.href = `https://github.com/${projectsSection.dataset.githubUser}?tab=repositories`;
  }

  function openChatPanel() {
    if (chatBox) chatBox.classList.remove('chat-hidden');
    if (chatTrigger) chatTrigger.style.display = 'none';
  }

  function closeChatPanel() {
    if (chatBox) chatBox.classList.add('chat-hidden');
    if (chatTrigger) chatTrigger.style.display = 'flex';
  }

  chatTrigger?.addEventListener('click', () => {
    openChatPanel();
  });

  chatClose?.addEventListener('click', () => {
    closeChatPanel();
  });

  function addMessage(text, part) {
    if (!chatMessages) return null;
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${part}`;
    const p = document.createElement('p');
    p.textContent = text;
    msgDiv.appendChild(p);
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return p;
  }

  function typeMessage(text) {
    const p = addMessage('', 'bot');
    if (!p) return;
    let i = 0;
    const interval = setInterval(() => {
      p.textContent += text[i];
      i++;
      chatMessages.scrollTop = chatMessages.scrollHeight;
      if (i >= text.length) clearInterval(interval);
    }, 15);
  }

  async function sendChatFromText(rawText, { showUserBubble = true } = {}) {
    if (!chatMessages) return;
    const text = (rawText || '').trim();
    if (!text) return;

    if (showUserBubble) {
      addMessage(text, 'user');
    }
    if (chatInput) chatInput.value = '';

    const loadingP = addMessage('Sistem analiz ediliyor...', 'bot');
    if (!loadingP) return;

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message: text })
      });

      const ct = response.headers.get('content-type') || '';
      let data = {};
      if (ct.includes('application/json')) {
        data = await response.json();
      } else {
        const raw = await response.text();
        loadingP.parentElement.remove();
        typeMessage(raw ? raw.slice(0, 200) : `Sunucu yanıtı okunamadı (${response.status}).`);
        return;
      }

      loadingP.parentElement.remove();

      if (!response.ok) {
        const parts = [data.error, data.details].filter(Boolean);
        typeMessage(
          parts.length
            ? parts.join(' — ')
            : `İstek başarısız (${response.status}). Yerelde \`npm run dev\` ile API’yi de çalıştırdığından emin ol.`
        );
        return;
      }

      if (data.reply) {
        typeMessage(data.reply);
      } else if (data.error) {
        typeMessage([data.error, data.details].filter(Boolean).join(' — ') || data.error);
      } else {
        typeMessage('Beklenmeyen yanıt. /api/chat yanıtını kontrol et.');
      }
    } catch (error) {
      loadingP.parentElement.remove();
      typeMessage('Sunucuya ulaşılamıyor. `npm run dev` (Vite + local-api) çalışıyor mu? Ayrıca .env içinde GEMINI_API_KEY olmalı.');
    }
  }

  async function handleSend(event) {
    if (event && typeof event.preventDefault === 'function') {
      event.preventDefault();
    }
    const text = chatInput ? chatInput.value : '';
    await sendChatFromText(text, { showUserBubble: true });
  }

  chatSend?.addEventListener('click', (e) => handleSend(e));
  chatInput?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend(e);
  });

  /**
   * Mermaid + modal; GitHub butonu varsa göster.
   */
  async function openProjectModalWithPayload({ title, desc, mermaid, githubUrl }) {
    const mer = window.mermaid;
    if (!mer || !projectModal) return;

    if (modalTitle) modalTitle.textContent = title;
    if (modalDescription) modalDescription.textContent = desc;

    if (modalGithubBtn) {
      const url = (githubUrl || '').trim();
      if (url.startsWith('http')) {
        modalGithubBtn.href = url;
        modalGithubBtn.style.display = 'inline-flex';
      } else {
        modalGithubBtn.style.display = 'none';
      }
    }

    const mermaidEl = document.getElementById('modal-mermaid');
    if (mermaidEl) {
      mermaidEl.textContent = mermaid;
    }

    document.querySelectorAll('.mermaid').forEach((el) => {
      el.removeAttribute('data-processed');
    });

    mer.initialize({ startOnLoad: false, theme: 'dark' });

    projectModal.classList.remove('project-modal--hidden');
    projectModal.setAttribute('aria-hidden', 'false');
    await new Promise((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(resolve));
    });

    const nodes = document.querySelectorAll('.mermaid');
    if (typeof mer.init === 'function') {
      mer.init(undefined, nodes);
    } else {
      await mer.run({ nodes: [...nodes] });
    }

    requestAnimationFrame(() => {
      requestAnimationFrame(() => projectModal.classList.add('is-open'));
    });
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove('is-open');
    projectModal.setAttribute('aria-hidden', 'true');

    let finished = false;
    const done = () => {
      if (finished) return;
      finished = true;
      projectModal.classList.add('project-modal--hidden');
    };

    const onEnd = (e) => {
      if (e.propertyName === 'opacity') {
        projectModal.removeEventListener('transitionend', onEnd);
        done();
      }
    };
    projectModal.addEventListener('transitionend', onEnd);
    setTimeout(done, 350);
  }

  modalCloseBtn?.addEventListener('click', closeProjectModal);
  projectModal?.querySelectorAll('[data-modal-close]').forEach((el) => {
    el.addEventListener('click', closeProjectModal);
  });

  projectsSection?.addEventListener('click', async (ev) => {
    const card = ev.target.closest('[data-project-card]');
    if (!card || !projectsSection.contains(card)) return;

    const featuredKey = (card.dataset.projectName || '').trim();
    if (!featuredKey || !projectData[featuredKey]) return;

    const p = projectData[featuredKey];
    const gh = (card.dataset.githubLink || '').trim();
    const payload = {
      title: featuredKey,
      desc: p.desc,
      mermaid: p.mermaid,
      githubUrl: gh.startsWith('http') ? gh : '',
    };

    await openProjectModalWithPayload(payload);
  });

  document.querySelectorAll('.bento-item').forEach((el) => {
    el.addEventListener('click', () => {
      const h3 = el.querySelector('h3');
      const baslik = h3 ? h3.textContent.trim() : '';
      if (!baslik || !chatInput) return;

      openChatPanel();
      chatInput.value = `Bilal'in ${baslik} konusundaki uzmanlığından bahseder misin?`;
      handleSend();
    });
  });

  // ==========================================
  // 5. ScrollTrigger & Parallax Devamı
  // ==========================================
  gsap.from('.bento-item', {
    scrollTrigger: {
      trigger: '.bento-grid',
      start: "top 80%"
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: "back.out(1.2)"
  });

  document.querySelectorAll('.project-cards--featured .project-card').forEach((proj, i) => {
    gsap.from(proj, {
      scrollTrigger: {
        trigger: proj,
        start: "top 80%",
      },
      x: i % 2 === 0 ? -100 : 100,
      opacity: 0,
      duration: 1,
      ease: "power3.out"
    });
  });
});
