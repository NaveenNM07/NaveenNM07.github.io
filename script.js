/* ==========================================================================
   NAVEEN S — PORTFOLIO INTERACTIVITY & LOGIC (script.js)
   Includes: Project Filter, Modals, Skill Inspector, Gmail Drawer,
             Client-Side ATS PDF Generator, Blood Moon Theme & Particle Canvas
   ========================================================================== */

// ==========================================
// 1. PORTFOLIO DATA (Verified Resume + Links)
// ==========================================
const PROJECTS_DATA = [
  {
    num: "01",
    title: "AI Document Parser",
    subtitle: "Full-Stack LLM Application",
    category: "genai",
    description: "Scalable document extraction system that parses unstructured PDFs into validated JSON payloads using FastAPI, PyMuPDF, and Groq LLMs.",
    highlights: [
      "Implemented sync and async REST endpoints with OpenAPI/Swagger documentation.",
      "Deployed decoupled architecture across Render (backend) and Streamlit Community Cloud (frontend).",
      "Built responsive UI for real-time PDF uploads, tabular field visualization, and downloadable JSON artifacts."
    ],
    tech: ["Python", "FastAPI", "Groq API", "PyMuPDF", "Streamlit", "Docker", "Render"],
    githubUrl: "https://github.com/NaveenNM07/AI-Document-Parser",
    isLocalN8n: false
  },
  {
    num: "02",
    title: "AI Job Finder",
    subtitle: "Automated Job Discovery & Matching Workflow",
    category: "backend",
    description: "Automated job discovery and filtering workflow using Python, n8n, and LLM-driven relevance scoring to match candidate profiles with targeted roles.",
    highlights: [
      "Automated daily job listing aggregation and structured metadata extraction via REST APIs.",
      "Engineered LLM-driven profile matching and relevance scoring logic.",
      "Automated curated alert delivery to streamline daily job search operations."
    ],
    tech: ["Python", "LLMs", "n8n", "Workflow Automation", "REST APIs"],
    githubUrl: null,
    isLocalN8n: true
  },
  {
    num: "03",
    title: "MetaCraft",
    subtitle: "Culturally Aware Multimodal Generative AI",
    category: "genai",
    description: "AI-powered creative content generation platform focused on generating advertising scripts across Indian languages, industries, tones, and cultural contexts.",
    highlights: [
      "Integrated regional Indian language and festival context adaptation for authentic ad copy.",
      "Implemented few-shot prompting, structured Pydantic outputs, and modular FastAPI backend.",
      "Supported local LLM generation workflows via Ollama and Qwen2.5."
    ],
    tech: ["Python", "FastAPI", "NLP", "LLMs", "Qwen2.5", "Ollama", "Pydantic", "JavaScript"],
    githubUrl: "https://github.com/NaveenNM07/Meta-Craft",
    isLocalN8n: false
  },
  {
    num: "04",
    title: "Personal Expense Tracker",
    subtitle: "Personal Finance Management System",
    category: "backend",
    description: "Python-based personal finance management system utilizing OOP, SQLite database integration, automated categorization, and visual analytics.",
    highlights: [
      "Built full CRUD operations and relational SQLite storage using Django & Python OOP.",
      "Integrated automated expense categorization and financial reporting summaries.",
      "Designed interactive spending analysis dashboards using Chart.js."
    ],
    tech: ["Python", "Django", "SQLite", "OOP", "HTML", "CSS", "JavaScript", "Chart.js"],
    githubUrl: "https://github.com/NaveenNM07/Expense-Tracker",
    isLocalN8n: false
  },
  {
    num: "05",
    title: "Trail-AI",
    subtitle: "AI Virtual Stylist",
    category: "frontend",
    description: "AI-powered virtual styling web application providing interactive fashion recommendations through a modern component-based interface.",
    highlights: [
      "Integrated Gemini API to generate personalized outfit and styling suggestions.",
      "Engineered responsive, modular UI components with React, TypeScript, and Vite.",
      "Focused on fast client-side state transitions and intuitive user experience."
    ],
    tech: ["React", "TypeScript", "Vite", "Gemini API"],
    githubUrl: "https://github.com/NaveenNM07/Trail-AI",
    isLocalN8n: false
  },
  {
    num: "06",
    title: "Digital Learner",
    subtitle: "AI-Powered Visual Learning Application",
    category: "frontend",
    description: "AI-powered educational application focused on helping learners grasp complex topics through simplified visual explanations.",
    highlights: [
      "Leveraged Gemini API for structured, step-by-step visual concept breakdowns.",
      "Built interactive learning views using React, TypeScript, and Vite.",
      "Designed clean, distraction-free study workflows for rapid comprehension."
    ],
    tech: ["React", "TypeScript", "Vite", "Gemini API"],
    githubUrl: "https://github.com/NaveenNM07/Digital-learner",
    isLocalN8n: false
  }
];

const SKILLS_DATA = [
  {
    category: "Programming Languages",
    icon: "code-2",
    items: [
      { name: "Python", note: "Primary language across AI Document Parser, MetaCraft, AI Job Finder, and Expense Tracker." },
      { name: "SQL", note: "Used for relational schema design, queries, and reporting with MySQL and SQLite." },
      { name: "JavaScript", note: "Applied in full-stack UI interactivity at Marcello Tech and frontend dashboards." },
      { name: "HTML", note: "Semantic web structure built during Marcello Tech internship and Django/FastAPI apps." },
      { name: "CSS", note: "Responsive styling and layout engineering across web applications." }
    ]
  },
  {
    category: "Frameworks & Backend",
    icon: "server",
    items: [
      { name: "FastAPI", note: "Built sync & async REST endpoints with OpenAPI/Swagger docs in AI Document Parser & MetaCraft." },
      { name: "Django", note: "Developed MVC web architecture and ORM models in Personal Expense Tracker." },
      { name: "Streamlit", note: "Deployed interactive frontend UI for AI Document Parser on Streamlit Community Cloud." },
      { name: "REST APIs", note: "Designed and consumed JSON APIs across LLM services and job discovery pipelines." },
      { name: "OpenAPI / Swagger", note: "Auto-documented and tested backend API routes in FastAPI." }
    ]
  },
  {
    category: "AI & Automation",
    icon: "bot",
    items: [
      { name: "Generative AI", note: "Core focus across MetaCraft, Trail-AI, Digital Learner, and AI Document Parser." },
      { name: "Large Language Models (LLMs)", note: "Integrated Groq API, Gemini API, and local Qwen2.5 models via Ollama." },
      { name: "RAG Systems", note: "Certified in RAG Systems Essentials; skilled in retrieval-grounded LLM workflows." },
      { name: "NLP & Prompt Engineering", note: "Few-shot and structured Pydantic prompt design for culturally aware outputs." },
      { name: "n8n Workflow Automation", note: "Built self-hosted automated job discovery and email alert pipelines." }
    ]
  },
  {
    category: "Core CS Concepts",
    icon: "binary",
    items: [
      { name: "Object-Oriented Programming", note: "Applied modular class design and encapsulation in Python applications." },
      { name: "Data Structures", note: "Strong foundation in arrays, hash maps, trees, and algorithmic problem solving." },
      { name: "DBMS", note: "Normalization, indexing, and transactional integrity in MySQL & SQLite." },
      { name: "Software Debugging", note: "Systematic API, schema, and runtime troubleshooting across full-stack builds." }
    ]
  },
  {
    category: "Databases & DevOps",
    icon: "database",
    items: [
      { name: "MySQL", note: "Relational database management and structured querying." },
      { name: "SQLite", note: "Embedded relational storage used in Personal Expense Tracker." },
      { name: "Docker", note: "Containerized backend services for consistent local and cloud deployment." },
      { name: "Git & GitHub", note: "Version control, branching, and open-source project hosting (NaveenNM07)." },
      { name: "Render", note: "Cloud deployment of production FastAPI backend services." }
    ]
  },
  {
    category: "Testing & Developer Tools",
    icon: "wrench",
    items: [
      { name: "Selenium with Python (Basic)", note: "Foundational browser automation and functional UI testing." },
      { name: "VS Code", note: "Primary IDE for Python, FastAPI, Django, and React development." },
      { name: "Jupyter Notebook", note: "Exploratory data analysis, ML prototyping, and prompt testing." },
      { name: "Google Colab", note: "Cloud GPU/Python experimentation environment." }
    ]
  }
];

const CERTIFICATIONS_DATA = [
  {
    title: "Building AI Agents From Scratch",
    issuer: "Analytics Vidhya",
    detail: "Hands-on architecture of autonomous AI agents, tool calling, reasoning loops, and structured task execution."
  },
  {
    title: "RAG Systems Essentials",
    issuer: "Analytics Vidhya",
    detail: "Document chunking, embeddings, vector retrieval, and grounded LLM response generation."
  },
  {
    title: "Digital Application Fundamentals",
    issuer: "NASSCOM",
    detail: "Industry-aligned software engineering fundamentals, application lifecycle, and modern digital technologies."
  },
  {
    title: "Python Foundation",
    issuer: "ByteXL",
    detail: "Core Python syntax, data structures, functions, OOP principles, and algorithmic problem solving."
  }
];

// ==========================================
// 2. RENDER FUNCTIONS
// ==========================================
function renderProjects(filter = 'all') {
  const grid = document.getElementById('projectsGrid');
  const filtered = filter === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(p => p.category === filter);

  grid.innerHTML = filtered.map(p => `
    <article class="glass-card rounded-2xl p-6 flex flex-col justify-between space-y-5">
      <div class="space-y-3">
        <div class="flex items-center justify-between gap-2">
          <span class="font-mono-code text-xs font-bold px-2.5 py-1 rounded-lg accent-soft-bg accent-text border accent-border">
            PROJECT ${p.num}
          </span>
          ${p.isLocalN8n
            ? `<span class="font-mono-code text-[11px] px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">Local n8n Workflow</span>`
            : `<span class="font-mono-code text-[11px] px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">GitHub Verified</span>`
          }
        </div>

        <div>
          <h3 class="font-display text-lg font-bold text-white">${p.title}</h3>
          <p class="text-xs font-medium accent-text mt-0.5">${p.subtitle}</p>
        </div>

        <p class="text-xs sm:text-sm text-gray-300 leading-relaxed">
          ${p.description}
        </p>

        <div class="flex flex-wrap gap-1.5 pt-1">
          ${p.tech.map(t => `<span class="font-mono-code text-[11px] px-2 py-0.5 rounded bg-black/45 border accent-border text-gray-300">${t}</span>`).join('')}
        </div>
      </div>

      <div class="pt-4 border-t accent-border flex items-center justify-between gap-2">
        <button onclick="openProjectModal('${p.num}')" class="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:underline cursor-pointer">
          <i data-lucide="info" class="w-3.5 h-3.5 accent-text"></i> Details
        </button>

        ${p.isLocalN8n
          ? `<button onclick="openN8nPipelineModal()" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg accent-soft-bg border accent-border text-xs font-semibold accent-text hover:bg-white/10 transition cursor-pointer">
               <i data-lucide="workflow" class="w-3.5 h-3.5"></i> View n8n Pipeline
             </button>`
          : `<a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg accent-bg text-white text-xs font-semibold hover:brightness-110 transition">
               <i data-lucide="github" class="w-3.5 h-3.5"></i> GitHub Repo
             </a>`
        }
      </div>
    </article>
  `).join('');

  lucide.createIcons();
}

function filterProjects(category) {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    if (btn.dataset.filter === category) {
      btn.classList.add('accent-bg', 'text-white');
      btn.classList.remove('glass-card');
    } else {
      btn.classList.remove('accent-bg', 'text-white');
      btn.classList.add('glass-card');
    }
  });
  renderProjects(category);
}

function renderSkillsAndCerts() {
  const container = document.getElementById('skillsContainer');
  container.innerHTML = SKILLS_DATA.map(group => `
    <div class="glass-card rounded-2xl p-5 space-y-3.5">
      <div class="flex items-center gap-2.5">
        <div class="p-2 rounded-lg accent-soft-bg border accent-border">
          <i data-lucide="${group.icon}" class="w-4 h-4 accent-text"></i>
        </div>
        <h3 class="font-semibold text-sm text-white">${group.category}</h3>
      </div>
      <div class="flex flex-wrap gap-2">
        ${group.items.map(skill => `
          <button onclick="inspectSkill('${skill.name.replace(/'/g, "\\'")}', '${group.category.replace(/'/g, "\\'")}', '${skill.note.replace(/'/g, "\\'")}')"
                  class="font-mono-code text-xs px-2.5 py-1.5 rounded-lg bg-black/45 border accent-border text-gray-200 hover:border-red-500 hover:text-white transition cursor-pointer">
            ${skill.name}
          </button>
        `).join('')}
      </div>
    </div>
  `).join('');

  const certGrid = document.getElementById('certificationsGrid');
  certGrid.innerHTML = CERTIFICATIONS_DATA.map((c, idx) => `
    <button onclick="openCertModal(${idx})" class="glass-card rounded-2xl p-5 text-left space-y-2 hover:scale-[1.01] transition cursor-pointer">
      <span class="font-mono-code text-[11px] accent-text uppercase">${c.issuer}</span>
      <h4 class="font-semibold text-sm text-white leading-snug">${c.title}</h4>
      <p class="text-[11px] text-gray-400 flex items-center gap-1 pt-1">
        <span>View credential details</span> <i data-lucide="arrow-up-right" class="w-3 h-3 accent-text"></i>
      </p>
    </button>
  `).join('');

  lucide.createIcons();
}

function inspectSkill(name, category, note) {
  document.getElementById('inspectorTitle').textContent = name;
  document.getElementById('inspectorDesc').textContent = note;
  document.getElementById('inspectorTag').textContent = category;
  const box = document.getElementById('skillInspector');
  box.classList.add('ring-1', 'ring-red-500');
  setTimeout(() => box.classList.remove('ring-1', 'ring-red-500'), 700);
}

// ==========================================
// 3. INTERACTIVE MODALS & DRAWERS
// ==========================================
function toggleSidebar(open) {
  const sidebar = document.getElementById('commandSidebar');
  const overlay = document.getElementById('sidebarOverlay');
  if (open) {
    overlay.classList.remove('hidden');
    setTimeout(() => overlay.classList.remove('opacity-0'), 10);
    sidebar.classList.remove('-translate-x-full');
  } else {
    sidebar.classList.add('-translate-x-full');
    overlay.classList.add('opacity-0');
    setTimeout(() => overlay.classList.add('hidden'), 280);
  }
}

function openEmailDrawer() {
  document.getElementById('emailDrawerOverlay').classList.remove('hidden');
  document.getElementById('emailDrawer').classList.remove('translate-x-full');
}

function closeEmailDrawer() {
  document.getElementById('emailDrawer').classList.add('translate-x-full');
  document.getElementById('emailDrawerOverlay').classList.add('hidden');
}

function setEmailPreset(subject) {
  document.getElementById('emailSubjectInput').value = subject;
}

function launchGmailCompose() {
  const to = "naveennave6867@gmail.com";
  const su = encodeURIComponent(document.getElementById('emailSubjectInput').value);
  const body = encodeURIComponent(document.getElementById('emailBodyInput').value);
  window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${su}&body=${body}`, '_blank', 'noopener,noreferrer');
}

function launchMailto() {
  const to = "naveennave6867@gmail.com";
  const su = encodeURIComponent(document.getElementById('emailSubjectInput').value);
  const body = encodeURIComponent(document.getElementById('emailBodyInput').value);
  window.location.href = `mailto:${to}?subject=${su}&body=${body}`;
}

function copyEmail() {
  navigator.clipboard.writeText("naveennave6867@gmail.com").then(() => {
    showToast("Copied: naveennave6867@gmail.com");
  });
}

function showToast(msg) {
  const toast = document.getElementById('toastBanner');
  toast.textContent = msg;
  toast.classList.remove('opacity-0');
  setTimeout(() => toast.classList.add('opacity-0'), 2400);
}

function openProjectModal(num) {
  const p = PROJECTS_DATA.find(item => item.num === num);
  if (!p) return;
  document.getElementById('modalBadge').textContent = `PROJECT ${p.num} // ${p.subtitle}`;
  document.getElementById('modalTitle').textContent = p.title;
  document.getElementById('modalBody').innerHTML = `
    <p class="leading-relaxed">${p.description}</p>
    <div class="space-y-2">
      <h4 class="font-semibold text-white text-xs uppercase tracking-wider">Key Engineering Highlights</h4>
      <ul class="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-gray-300">
        ${p.highlights.map(h => `<li>${h}</li>`).join('')}
      </ul>
    </div>
    <div class="flex flex-wrap gap-1.5 pt-2">
      ${p.tech.map(t => `<span class="font-mono-code text-xs px-2.5 py-1 rounded bg-black/50 border accent-border">${t}</span>`).join('')}
    </div>
    <div class="pt-4 border-t accent-border flex justify-end gap-3">
      ${p.isLocalN8n
        ? `<button onclick="openN8nPipelineModal()" class="px-4 py-2 rounded-xl accent-bg text-white text-xs font-semibold cursor-pointer">Inspect n8n Architecture</button>`
        : `<a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl accent-bg text-white text-xs font-semibold">
             <i data-lucide="github" class="w-4 h-4"></i> Open GitHub Repository
           </a>`
      }
    </div>
  `;
  showModal();
}

function openN8nPipelineModal() {
  document.getElementById('modalBadge').textContent = "PROJECT 02 // LOCAL WORKFLOW ARCHITECTURE";
  document.getElementById('modalTitle').textContent = "AI Job Finder — n8n Automation Pipeline";
  document.getElementById('modalBody').innerHTML = `
    <p class="text-xs sm:text-sm text-gray-300">
      This workflow runs on a self-hosted local <strong class="text-white">n8n</strong> instance integrated with Python scripts and LLM scoring APIs to automate daily fresher job discovery.
    </p>
    <div class="grid sm:grid-cols-2 gap-3 pt-2">
      <div class="p-3.5 rounded-xl bg-black/45 border accent-border space-y-1">
        <span class="font-mono-code text-[11px] accent-text">NODE 01 // TRIGGER &amp; FETCH</span>
        <h4 class="font-semibold text-white text-sm">Scheduled Job API Fetch</h4>
        <p class="text-xs text-gray-400">Queries job boards via REST APIs for entry-level Python, AI, and SDE openings in India.</p>
      </div>
      <div class="p-3.5 rounded-xl bg-black/45 border accent-border space-y-1">
        <span class="font-mono-code text-[11px] accent-text">NODE 02 // PYTHON PARSER</span>
        <h4 class="font-semibold text-white text-sm">Metadata Normalization</h4>
        <p class="text-xs text-gray-400">Deduplicates listings and extracts role, tech stack, location, and experience tags.</p>
      </div>
      <div class="p-3.5 rounded-xl bg-black/45 border accent-border space-y-1">
        <span class="font-mono-code text-[11px] accent-text">NODE 03 // LLM SCORING</span>
        <h4 class="font-semibold text-white text-sm">Resume Relevance Filter</h4>
        <p class="text-xs text-gray-400">Scores each job description against Naveen's B.Tech AI &amp; Python skill profile.</p>
      </div>
      <div class="p-3.5 rounded-xl bg-black/45 border accent-border space-y-1">
        <span class="font-mono-code text-[11px] accent-text">NODE 04 // ALERT DISPATCH</span>
        <h4 class="font-semibold text-white text-sm">Automated Email Digest</h4>
        <p class="text-xs text-gray-400">Formats top-matched roles and delivers instant email alerts with direct apply links.</p>
      </div>
    </div>
  `;
  showModal();
}

function openCertModal(idx) {
  const c = CERTIFICATIONS_DATA[idx];
  document.getElementById('modalBadge').textContent = `VERIFIED CREDENTIAL // ${c.issuer}`;
  document.getElementById('modalTitle').textContent = c.title;
  document.getElementById('modalBody').innerHTML = `
    <p class="leading-relaxed">${c.detail}</p>
    <div class="p-3.5 rounded-xl bg-black/45 border accent-border text-xs font-mono-code text-gray-300">
      Holder: Naveen S • B.Tech AI &amp; Data Science
    </div>
  `;
  showModal();
}

function openResumePreview() {
  document.getElementById('modalBadge').textContent = "ATS-OPTIMIZED SINGLE-PAGE RESUME";
  document.getElementById('modalTitle').textContent = "Naveen S — Resume Summary";
  document.getElementById('modalBody').innerHTML = `
    <div class="p-4 rounded-xl bg-white text-gray-900 space-y-3 text-xs leading-relaxed">
      <div class="border-b border-gray-300 pb-2">
        <h4 class="text-base font-bold text-gray-950">NAVEEN S</h4>
        <p class="font-semibold text-gray-700">Artificial Intelligence &amp; Data Science Graduate | Python Developer | Software Engineer</p>
        <p class="text-gray-600">+91-6383621267 | naveennave6867@gmail.com | linkedin.com/in/s--naveen | github.com/NaveenNM07 | Salem, India</p>
      </div>
      <div>
        <p class="font-bold uppercase text-gray-800">Technical Skills</p>
        <p><strong>Languages:</strong> Python, SQL, JavaScript, HTML, CSS | <strong>Backend:</strong> FastAPI, Django, Streamlit, REST APIs, OpenAPI/Swagger</p>
        <p><strong>AI &amp; Automation:</strong> Generative AI, NLP, LLMs, RAG Systems, n8n Workflow Automation | <strong>Databases &amp; Tools:</strong> MySQL, SQLite, Docker, Git, GitHub, Render</p>
      </div>
      <div>
        <p class="font-bold uppercase text-gray-800">Key Projects</p>
        <ul class="list-disc pl-4 space-y-1">
          <li><strong>AI Document Parser:</strong> Full-stack PDF-to-JSON extraction system using FastAPI, PyMuPDF, Groq LLMs, Streamlit, and Docker.</li>
          <li><strong>AI Job Finder:</strong> Automated job discovery and LLM relevance scoring workflow using Python, n8n, and REST APIs.</li>
          <li><strong>MetaCraft:</strong> Culturally aware multimodal generative AI ad-script platform using Python, NLP, and LLMs.</li>
          <li><strong>Personal Expense Tracker:</strong> Python, Django, and SQLite personal finance tracker with OOP and analytics.</li>
        </ul>
      </div>
      <div>
        <p class="font-bold uppercase text-gray-800">Experience &amp; Education</p>
        <p><strong>Full Stack Development Intern</strong> — Marcello Tech</p>
        <p><strong>B.Tech in Artificial Intelligence and Data Science</strong> — SNS College of Engineering, Coimbatore (2022–2026) | CGPA: 7.99/10</p>
      </div>
    </div>
    <div class="flex justify-end pt-2">
      <button onclick="downloadATSResume()" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl accent-bg text-white text-xs font-semibold cursor-pointer">
        <i data-lucide="download" class="w-4 h-4"></i> Download PDF Resume
      </button>
    </div>
  `;
  showModal();
}

function showModal() {
  const modal = document.getElementById('universalModal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  lucide.createIcons();
}

function closeUniversalModal() {
  const modal = document.getElementById('universalModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

// ==========================================
// 4. CLIENT-SIDE ATS PDF RESUME GENERATOR
// ==========================================
function downloadATSResume() {
  try {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const left = 42;
    const width = 511;
    let y = 44;

    const addLine = () => {
      doc.setDrawColor(180);
      doc.line(left, y, left + width, y);
      y += 12;
    };

    const addSectionTitle = (title) => {
      y += 4;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(20, 20, 20);
      doc.text(title.toUpperCase(), left, y);
      y += 4;
      addLine();
    };

    // Header
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text('NAVEEN S', left, y);
    y += 16;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(60, 60, 60);
    doc.text('Artificial Intelligence & Data Science Graduate | Python Developer | Software Engineer', left, y);
    y += 14;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text('+91-6383621267  |  naveennave6867@gmail.com  |  linkedin.com/in/s--naveen  |  github.com/NaveenNM07  |  Salem, India', left, y);
    y += 10;
    addLine();

    // Professional Summary
    addSectionTitle('Professional Summary');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.2);
    const summary = 'Motivated Artificial Intelligence and Data Science graduate with strong foundations in Python, SQL, object-oriented programming, and database management. Hands-on project experience in Python development, full-stack web applications, and AI automation workflows. Eager to contribute technical skills, analytical problem-solving abilities, and collaborative drive to dynamic software engineering teams.';
    const summaryLines = doc.splitTextToSize(summary, width);
    doc.text(summaryLines, left, y);
    y += summaryLines.length * 12 + 4;

    // Technical Skills
    addSectionTitle('Technical Skills');
    const skillLines = [
      'Programming Languages: Python, SQL, JavaScript, HTML, CSS',
      'Frameworks & Backend: FastAPI, Django, Streamlit, REST APIs, OpenAPI/Swagger',
      'Core Concepts: Object-Oriented Programming (OOP), Data Structures, DBMS, Software Debugging',
      'AI & Automation: Generative AI, Natural Language Processing (NLP), LLMs, RAG Systems, Workflow Automation (n8n)',
      'Databases & DevOps: MySQL, SQLite, Docker, Git, GitHub, Render, VS Code, Jupyter Notebook, Google Colab'
    ];
    doc.setFontSize(9.2);
    skillLines.forEach(line => {
      doc.text(line, left, y);
      y += 13;
    });

    // Projects
    addSectionTitle('Projects');
    const projects = [
      {
        head: 'AI Document Parser (Full-Stack LLM Application)  |  Python, FastAPI, Groq API, Streamlit, Docker',
        bullets: [
          'Built a scalable document extraction system parsing unstructured PDFs into validated JSON payloads using FastAPI, PyMuPDF, and Groq LLMs.',
          'Implemented sync and async REST endpoints with OpenAPI/Swagger docs; deployed across Render and Streamlit Community Cloud.'
        ]
      },
      {
        head: 'AI Job Finder (Automated Job Discovery & Matching Workflow)  |  Python, LLMs, n8n, APIs',
        bullets: [
          'Built an automated job discovery and filtering workflow using Python, n8n, and LLM-driven relevance scoring to match candidate profiles with targeted roles.'
        ]
      },
      {
        head: 'MetaCraft - Culturally Aware Multimodal Generative AI  |  Python, FastAPI, NLP, LLMs',
        bullets: [
          'Engineered an AI-powered application leveraging Python, NLP, and LLMs to generate culturally aware advertising scripts for regional Indian contexts.'
        ]
      },
      {
        head: 'Personal Expense Tracker - Finance Management System  |  Python, Django, SQLite, OOP',
        bullets: [
          'Developed a Python-based personal finance system with OOP, SQLite integration, automated categorization, and interactive visual charts.'
        ]
      }
    ];

    projects.forEach(proj => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.4);
      doc.text(proj.head, left, y);
      y += 12;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      proj.bullets.forEach(b => {
        const wrapped = doc.splitTextToSize('• ' + b, width - 10);
        doc.text(wrapped, left + 6, y);
        y += wrapped.length * 11.5;
      });
      y += 4;
    });

    // Experience
    addSectionTitle('Professional Experience');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.text('Full Stack Development Intern — Marcello Tech', left, y);
    y += 12;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    const expBullets = [
      'Contributed to full-stack web development tasks, building responsive user interfaces with HTML, CSS, and JavaScript.',
      'Assisted in server-side programming, database connectivity, and client-server communication modules.'
    ];
    expBullets.forEach(b => {
      const wrapped = doc.splitTextToSize('• ' + b, width - 10);
      doc.text(wrapped, left + 6, y);
      y += wrapped.length * 11.5;
    });

    // Education
    addSectionTitle('Education');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.3);
    doc.text('B.Tech in Artificial Intelligence and Data Science | SNS College of Engineering, Coimbatore (2022–2026) | CGPA: 7.99/10', left, y);
    y += 13;
    doc.setFont('helvetica', 'normal');
    doc.text('Higher Secondary Certificate (HSC) | Municipal Boys Higher Secondary School, Salem (2021–2022) | Percentage: 72%', left, y);
    y += 14;

    // Certifications
    addSectionTitle('Certifications');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text('• Building AI Agents From Scratch — Analytics Vidhya    • RAG Systems Essentials — Analytics Vidhya', left, y);
    y += 12;
    doc.text('• Digital Application Fundamentals — NASSCOM               • Python Foundation — ByteXL', left, y);

    doc.save('Naveen_S_Resume.pdf');
    showToast('Downloaded Naveen_S_Resume.pdf');
  } catch (err) {
    openResumePreview();
  }
}

// ==========================================
// 5. THEME TOGGLE & AMBIENT RAVEN FEATHERS
// ==========================================
let bloodMoonActive = false;
function toggleBloodMoon() {
  bloodMoonActive = !bloodMoonActive;
  document.body.classList.toggle('blood-moon', bloodMoonActive);
  const label = document.getElementById('themeLabel');
  if (label) label.textContent = `Blood Moon Mode: ${bloodMoonActive ? 'ON' : 'OFF'}`;
  showToast(bloodMoonActive ? 'Blood Moon Theme Activated' : 'Obsidian Crimson Theme Restored');
}

let feathersEnabled = true;
function toggleFeathers() {
  feathersEnabled = !feathersEnabled;
  const canvas = document.getElementById('featherCanvas');
  canvas.style.display = feathersEnabled ? 'block' : 'none';
  const label = document.getElementById('featherLabel');
  if (label) label.textContent = `Raven Feathers: ${feathersEnabled ? 'ON' : 'OFF'}`;
}

function initFeatherCanvas() {
  const canvas = document.getElementById('featherCanvas');
  const ctx = canvas.getContext('2d');
  let w = canvas.width = window.innerWidth;
  let h = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  const particles = Array.from({ length: 24 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    size: 6 + Math.random() * 8,
    speedY: 0.35 + Math.random() * 0.65,
    speedX: -0.3 + Math.random() * 0.6,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.025,
    crimson: Math.random() > 0.72
  }));

  function draw() {
    if (feathersEnabled) {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.angle) * 0.25;
        p.angle += p.spin;

        if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
        if (p.x > w + 20) p.x = -20;
        if (p.x < -20) p.x = w + 20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.32, 0, 0, Math.PI * 2);
        ctx.fillStyle = p.crimson ? 'rgba(220, 38, 38, 0.32)' : 'rgba(15, 15, 22, 0.78)';
        ctx.fill();
        ctx.restore();
      });
    }
    requestAnimationFrame(draw);
  }
  draw();
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
  renderProjects('all');
  renderSkillsAndCerts();
  initFeatherCanvas();
  lucide.createIcons();
});
