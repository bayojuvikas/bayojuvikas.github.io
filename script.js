const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

const bootScreen = document.querySelector("#bootScreen");
const bootLines = document.querySelector("#bootLines");
const bootProgress = document.querySelector("#bootProgress");
const bootMessages = [
  "loading profile: vikas_bayoju.ai",
  "connecting agents: langchain / langgraph / langsmith",
  "mounting systems: forecasting / voice / nlp",
  "verifying proof: mar-a-thon / 10 lakhs / 50k subscribers",
  "portfolio ready",
];

function runBoot() {
  if (!bootScreen || !bootLines || !bootProgress) {
    return;
  }

  let index = 0;
  const timer = window.setInterval(() => {
    const line = document.createElement("div");
    line.textContent = `> ${bootMessages[index]}`;
    bootLines.appendChild(line);
    bootProgress.style.width = `${((index + 1) / bootMessages.length) * 100}%`;
    index += 1;

    if (index === bootMessages.length) {
      window.clearInterval(timer);
      window.setTimeout(() => {
        bootScreen.classList.add("done");
      }, 520);
    }
  }, 260);
}

runBoot();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((item) => {
  revealObserver.observe(item);
});

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting || entry.target.dataset.counted) {
        return;
      }

      entry.target.dataset.counted = "true";
      const target = Number(entry.target.dataset.count);
      const isDecimal = !Number.isInteger(target);
      const start = performance.now();

      function update(now) {
        const progress = Math.min((now - start) / 1000, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;
        entry.target.textContent = isDecimal ? value.toFixed(2) : Math.round(value);

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          entry.target.textContent = isDecimal ? target.toFixed(2) : target;
        }
      }

      requestAnimationFrame(update);
    });
  },
  { threshold: 0.6 }
);

document.querySelectorAll("[data-count]").forEach((counter) => {
  counterObserver.observe(counter);
});

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    document.querySelectorAll(".filter").forEach((item) => {
      item.classList.remove("active");
    });
    button.classList.add("active");

    document.querySelectorAll("[data-project]").forEach((card, idx) => {
      const categories = card.dataset.project.split(" ");
      const shouldHide = filter !== "all" && !categories.includes(filter);
      card.classList.toggle("hidden", shouldHide);
      card.classList.remove("filter-in");
      if (!shouldHide) {
        void card.offsetWidth;
        card.style.animationDelay = `${idx * 45}ms`;
        card.classList.add("filter-in");
      }
    });
  });
});

const stackConsole = document.querySelector("#stackConsole");
const stackText = `const vikas = {
  role: "Agentic AI Engineer",
  orchestration: ["LangGraph", "LangChain", "CrewAI", "FastMCP", "n8n"],
  interfaces: ["FastAPI", "Streamlit", "Docker", "REST / Webhooks"],
  voice_media: ["ElevenLabs", "Twilio", "Whisper STT", "Wav2Lip", "Indic-Parler-TTS"],
  retrieval_ml: ["FAISS", "Supabase Vector", "XGBoost", "LightGBM", "Scikit-learn"],
  focus: "production-grade agentic systems"
};`;

let consoleStarted = false;
const consoleObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting || consoleStarted || !stackConsole) {
        return;
      }

      consoleStarted = true;
      let i = 0;
      const type = () => {
        stackConsole.textContent = stackText.slice(0, i);
        i += 1;

        if (i <= stackText.length) {
          window.setTimeout(type, 14);
        }
      };

      type();
    });
  },
  { threshold: 0.45 }
);

if (stackConsole) {
  consoleObserver.observe(stackConsole);
}

const cursorLight = document.querySelector("#cursorLight");
const scrollMeter = document.querySelector("#scrollMeter");
const magneticItems = document.querySelectorAll(".magnetic");

window.addEventListener("pointermove", (event) => {
  document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
  document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);

  if (cursorLight) {
    cursorLight.style.transform = `translate(${event.clientX - 180}px, ${event.clientY - 180}px)`;
  }
});

window.addEventListener("scroll", () => {
  if (!scrollMeter) {
    return;
  }

  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = max > 0 ? (window.scrollY / max) * 100 : 0;
  scrollMeter.style.width = `${progress}%`;
});

magneticItems.forEach((item) => {
  item.addEventListener("pointermove", (event) => {
    const rect = item.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const moveX = (x - rect.width / 2) * 0.025;
    const moveY = (y - rect.height / 2) * 0.025;

    item.style.transform = `translate(${moveX}px, ${moveY}px)`;
    item.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
    item.style.setProperty("--my", `${(y / rect.height) * 100}%`);
  });

  item.addEventListener("pointerleave", () => {
    item.style.transform = "";
  });
});

const canvas = document.querySelector("#signalCanvas");
const ctx = canvas?.getContext("2d");
let particles = [];
let pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2, active: false };

function resizeCanvas() {
  if (!canvas || !ctx) {
    return;
  }

  const scale = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * scale);
  canvas.height = Math.floor(window.innerHeight * scale);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);

  const count = Math.min(120, Math.max(48, Math.floor(window.innerWidth / 14)));
  particles = Array.from({ length: count }, (_, index) => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    vx: (Math.random() - 0.5) * 0.34,
    vy: (Math.random() - 0.5) * 0.34,
    r: index % 9 === 0 ? 2.2 : Math.random() * 1.4 + 0.6,
  }));
}

function drawSignal() {
  if (!canvas || !ctx) {
    return;
  }

  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  particles.forEach((particle) => {
    particle.x += particle.vx;
    particle.y += particle.vy;

    if (particle.x < -10 || particle.x > window.innerWidth + 10) {
      particle.vx *= -1;
    }

    if (particle.y < -10 || particle.y > window.innerHeight + 10) {
      particle.vy *= -1;
    }

    if (pointer.active) {
      const dx = pointer.x - particle.x;
      const dy = pointer.y - particle.y;
      const distance = Math.hypot(dx, dy);

      if (distance < 180) {
        particle.x -= dx * 0.0019;
        particle.y -= dy * 0.0019;
      }
    }
  });

  for (let i = 0; i < particles.length; i += 1) {
    for (let j = i + 1; j < particles.length; j += 1) {
      const a = particles[i];
      const b = particles[j];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);

      if (distance < 125) {
        ctx.globalAlpha = (1 - distance / 125) * 0.6;
        ctx.strokeStyle = "#49dcbf";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  }

  ctx.globalAlpha = 1;
  particles.forEach((particle) => {
    const pulse = Math.sin(Date.now() * 0.002 + particle.x) * 0.6;
    ctx.fillStyle = particle.r > 2 ? "#8fb3ff" : "#49dcbf";
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, Math.max(0.4, particle.r + pulse * 0.2), 0, Math.PI * 2);
    ctx.fill();
  });

  requestAnimationFrame(drawSignal);
}

if (canvas && ctx) {
  resizeCanvas();
  drawSignal();

  window.addEventListener("resize", resizeCanvas);
  window.addEventListener("pointermove", (event) => {
    pointer = { x: event.clientX, y: event.clientY, active: true };
  });
  window.addEventListener("pointerleave", () => {
    pointer.active = false;
  });
}


// --- 3D Card Tilt & Project Detail Modal ---
document.querySelectorAll(".tilt-card").forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

const PROJECT_DETAILS = {
  "legal-saas": {
    category: "Generative AI SaaS · Document Intelligence · LegalTech",
    title: "SaaS Legal Assistant & Document Drafting Platform",
    summary:
      "A commercial-grade SaaS legal assistant that guides users through conversational discovery interviews to automatically draft, validate, and export customized legal contracts (NDA, consulting agreements) as formatted PDFs.",
    highlights: [
      "Designed conversational intake forms where the LLM collects business requirements and dynamically validates contract clauses.",
      "Integrated server-side HTML-to-PDF compilation engines generating standard legal formatting, page numbers, and execution signatures.",
      "Built with automated unit tests and error handling to ensure consistent contractual clause rendering."
    ],
    tags: ["Python", "FastAPI", "Anthropic Claude", "Jinja2", "HTML-to-PDF"]
  },
  "telugu-studio": {
    category: "Autonomous Multi-Agent · Multimodal AI",
    title: "Telugu AI Video Studio",
    summary:
      "A 10-agent autonomous pipeline that transforms a single still portrait and Telugu script into a lip-synced talking-head video with sub-millisecond Romanized subtitles (.srt).",
    highlights: [
      "Coordinated 10 specialized agents (Environment Analyzer, Script Processor, TTS Synthesizer, Lip-Sync, Subtitle Generator, QA, Fallback Manager).",
      "Implemented GPU→CPU automatic degradation, dynamic model downscaling, and sentence-chunking to prevent OOM crashes.",
      "Dual TTS backends: Indic-Parler-TTS for native Telugu inflection and Piper-TTS for low-latency CPU fallback."
    ],
    tags: ["Python", "Wav2Lip", "Indic-Parler-TTS", "Piper-TTS", "FFmpeg", "AsyncIO", "Streamlit"]
  },
  "b2b-lead": {
    category: "Agentic Automation · Custom MCP Server",
    title: "Agentic B2B Lead Discovery & Enrichment Platform",
    summary:
      "Automated B2B prospect discovery, scraping, and data-enrichment platform orchestrated via n8n and a custom Model Context Protocol (MCP) server running in Docker.",
    highlights: [
      "Built a custom FastMCP server exposing business discovery, web crawling, and enrichment as standardized tool calls.",
      "Integrated Apify Google Maps and social media Actors to extract business entities and executive contacts.",
      "Implemented LLM-based lead scoring, multi-stage deduplication, and containerized n8n deployment."
    ],
    tags: ["Python", "FastMCP", "n8n", "Docker", "Apify", "LLMs"]
  },
  "mcp-services": {
    category: "Model Context Protocol · Microservices & RAG",
    title: "MCP Backend Services (5-Service Suite)",
    summary:
      "Five production-style MCP-enabled backend services exposing enterprise capabilities—Leave Management, Issue Triage, Policy & Security Sentinel, Market Snapshot, and PDF Doc-QA—to LLM agents.",
    highlights: [
      "Standardized backend interfaces using FastAPI and FastMCP with clean JSON schemas.",
      "Built local document question-answering using RAG over complex PDF policy manuals (PyPDF / PDFPlumber).",
      "Designed modular tool definitions for seamless agent integration."
    ],
    tags: ["Python", "FastAPI", "FastMCP", "RAG", "PyPDF", "SQLite"]
  },
  "telephony-voice": {
    category: "Real-Time Telephony Voice AI · Agentic RAG",
    title: "Conversational Voice Agent (Twilio + ElevenLabs)",
    summary:
      "End-to-end voice automation pipeline connected to real telephony lines that answers inbound calls, processes speech in real time, and resolves queries using Agentic RAG over Supabase.",
    highlights: [
      "Integrated Twilio telephony webhooks with n8n and ElevenLabs ultra low-latency conversational voice.",
      "Built an Agentic RAG retrieval pipeline pulling company policies from a Supabase Vector Store during live calls.",
      "Automated call transcript logging and post-call CRM action items."
    ],
    tags: ["n8n", "Twilio", "ElevenLabs", "Supabase Vector", "OpenAI", "Agentic RAG"]
  },
  "customer-support": {
    category: "Enterprise LLM Workflows · Stateful Agents",
    title: "Multi-Agent Customer Support System",
    summary:
      "Production-grade enterprise customer support assistant coordinating specialized ReAct sub-agents with stateful conversation memory and human-in-the-loop oversight.",
    highlights: [
      "Central LangGraph Supervisor coordinating verify_info, load_memory, and invoice_info sub-agents.",
      "Persistent long-term conversation memory and human-in-the-loop escalation for unresolved inquiries.",
      "Instrumented end-to-end trace tracking, prompt regression testing, and latency evaluation via LangSmith."
    ],
    tags: ["Python", "LangGraph", "LangSmith", "ReAct", "Vector Store"]
  },
  "deep-research": {
    category: "Autonomous Research Teams · Hierarchical Multi-Agent",
    title: "Deep Research Multi-Agent Team",
    summary:
      "An autonomous research pipeline built with CrewAI that accepts high-level research topics, delegates sub-tasks across specialized agents, scrapes and cross-references web findings, and compiles structured analytical dossiers.",
    highlights: [
      "Orchestrated a hierarchical team: Lead Research Director, Web Data Miner, Fact Checker, and Executive Editor.",
      "Configured task dependencies and automated handoffs with hallucination mitigation and fact-checking stages.",
      "Generated publication-ready Markdown dossiers citing live web sources and key statistics."
    ],
    tags: ["Python", "CrewAI", "Serper / Tavily", "LLMs", "Markdown"]
  },
  "voice-finance": {
    category: "Voice AI · Multi-Agent RAG",
    title: "Multi-Agent Voice Finance Assistant",
    summary:
      "Voice-activated financial concierge delivering real-time stock quotes, portfolio summaries, and macroeconomic sentiment analysis through collaborative sub-agents and FAISS vector search.",
    highlights: [
      "Modular workflow: API Agent, Web Scraper Agent, Document Retriever, Financial Analysis, and Synthesis Agent.",
      "Semantic retrieval over financial documents using FAISS vector indexing and Sentence Transformers.",
      "Dual-interface architecture: FastAPI backend + Streamlit dashboard with Whisper STT and pyttsx3 TTS."
    ],
    tags: ["Python", "LangChain", "FastAPI", "FAISS", "Whisper", "Streamlit"]
  }
};

const modal = document.querySelector("#projectModal");
const modalBackdrop = document.querySelector("#modalBackdrop");
const modalClose = document.querySelector("#modalClose");
const modalCategory = document.querySelector("#modalCategory");
const modalTitle = document.querySelector("#modalTitle");
const modalSummary = document.querySelector("#modalSummary");
const modalHighlights = document.querySelector("#modalHighlights");
const modalTags = document.querySelector("#modalTags");

function openProjectModal(id) {
  const data = PROJECT_DETAILS[id];
  if (!data || !modal) return;

  modalCategory.textContent = data.category;
  modalTitle.textContent = data.title;
  modalSummary.textContent = data.summary;
  modalHighlights.innerHTML = data.highlights.map((item) => `<li>${item}</li>`).join("");
  modalTags.innerHTML = data.tags.map((tag) => `<span>${tag}</span>`).join("");
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-modal-id]").forEach((card) => {
  card.addEventListener("click", () => {
    openProjectModal(card.dataset.modalId);
  });
});

if (modalClose) modalClose.addEventListener("click", closeProjectModal);
if (modalBackdrop) modalBackdrop.addEventListener("click", closeProjectModal);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal && !modal.hidden) {
    closeProjectModal();
  }
});
