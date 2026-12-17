/* ==========================================================================
   CET138 Full Stack Development ePortfolio - Interactive Logic
   Author: Dip Kunwar
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initChallenge();
  initScrollProgress();
  initArchitectureExplorer();
  initCssPlayground();
  initTaskManager();
  initActiveNavHighlight();
});

/* --------------------------------------------------------------------------
   Theme switcher
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const button = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme");
  const initialTheme = savedTheme === "dark" ? "dark" : "light";

  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.dataset.theme = theme;
    document.body.dataset.bsTheme = theme;

    if (!button) return;

    const icon = button.querySelector("[aria-hidden='true']");
    const label = button.querySelector(".theme-toggle-label");
    button.setAttribute("aria-pressed", String(isDark));
    button.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} theme`);
    if (icon) icon.textContent = isDark ? "☀" : "☾";
    if (label) label.textContent = isDark ? "Day mode" : "Night mode";
  }

  applyTheme(initialTheme);
  if (!button) return;

  button.addEventListener("click", () => {
    const nextTheme = document.body.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("portfolio-theme", nextTheme);
    applyTheme(nextTheme);
  });
}

/* --------------------------------------------------------------------------
   Quick knowledge check
   -------------------------------------------------------------------------- */
function initChallenge() {
  const prompt = document.getElementById("challenge-prompt");
  const button = document.getElementById("challenge-button");
  if (!prompt || !button) return;

  const questions = [
    {
      question: "Which layer remembers your data after you close the browser?",
      answer: "The database — it provides persistent storage for application data."
    },
    {
      question: "What does an HTTP 404 status tell you?",
      answer: "The server could not find the resource requested by the client."
    },
    {
      question: "Which CSS layout shines when you need rows and columns together?",
      answer: "CSS Grid is designed for two-dimensional layouts."
    },
    {
      question: "What does JavaScript's async/await help make easier to read?",
      answer: "Asynchronous work, such as waiting for data from an API."
    },
    {
      question: "Which HTML element gives a form control its accessible name?",
      answer: "A <label> associated with the control using its for and id attributes."
    }
  ];

  let currentIndex = 0;
  let showingAnswer = false;

  button.addEventListener("click", () => {
    if (!showingAnswer) {
      prompt.textContent = questions[currentIndex].answer;
      button.innerHTML = 'Another one <span aria-hidden="true">↗</span>';
      showingAnswer = true;
      return;
    }

    let nextIndex = currentIndex;
    while (questions.length > 1 && nextIndex === currentIndex) {
      nextIndex = Math.floor(Math.random() * questions.length);
    }
    currentIndex = nextIndex;
    prompt.textContent = questions[currentIndex].question;
    button.innerHTML = 'Reveal answer <span aria-hidden="true">↗</span>';
    showingAnswer = false;
  });
}

/* --------------------------------------------------------------------------
   Reading progress
   -------------------------------------------------------------------------- */
function initScrollProgress() {
  const progressBar = document.getElementById("scroll-progress-bar");
  if (!progressBar) return;

  let scheduled = false;
  const updateProgress = () => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    scheduled = false;
  };

  window.addEventListener("scroll", () => {
    if (!scheduled) {
      scheduled = true;
      window.requestAnimationFrame(updateProgress);
    }
  }, { passive: true });
  updateProgress();
}

/* --------------------------------------------------------------------------
   Section 1: Full Stack Request Lifecycle Explorer
   -------------------------------------------------------------------------- */
function initArchitectureExplorer() {
  const layers = {
    client: {
      title: "1. Presentation Layer (Client / Frontend)",
      description:
        "Runs inside the user's browser using HTML, CSS, Bootstrap, and JavaScript. It renders the interface, validates user inputs, and sends asynchronous HTTP requests (fetch/JSON) to the backend API.",
      code: `// Client sends a POST request to create a resource
const response = await fetch('/api/projects', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ title: 'Portfolio App', stack: 'Full Stack' })
});`
    },
    api: {
      title: "2. API & Transport Layer (HTTP / REST / JSON)",
      description:
        "Acts as the contract between frontend and backend. Standard HTTP verbs (GET, POST, PUT, DELETE) and status codes (200 OK, 201 Created, 400 Bad Request, 401 Unauthorized) govern structured data exchange.",
      code: `POST /api/projects HTTP/1.1
Host: api.example.com
Content-Type: application/json

{ "title": "Portfolio App", "stack": "Full Stack" }`
    },
    server: {
      title: "3. Application Logic Layer (Backend Server)",
      description:
        "Executes on a server runtime (Node.js, Python, Java, PHP). Handles authentication, authorisation, business rules, input sanitisation, and communicates securely with the database.",
      code: `// Express.js route handler validating and saving data
app.post('/api/projects', async (req, res) => {
  const { title, stack } = req.body;
  if (!title) return res.status(400).json({ error: 'Title required' });
  const saved = await db.projects.insert({ title, stack });
  res.status(201).json(saved);
});`
    },
    database: {
      title: "4. Data Persistence Layer (SQL / NoSQL Database)",
      description:
        "Stores structured or document-based records permanently on disk (e.g., PostgreSQL, MySQL, SQLite, MongoDB) using schemas, primary/foreign keys, and indexes for fast querying.",
      code: `CREATE TABLE projects (
  id SERIAL PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  stack VARCHAR(80) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`
    }
  };

  const buttons = document.querySelectorAll(".stack-btn");
  const titleEl = document.getElementById("stack-title");
  const descEl = document.getElementById("stack-desc");
  const codeEl = document.getElementById("stack-code");

  if (!buttons.length || !titleEl) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
        b.tabIndex = -1;
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      btn.tabIndex = 0;

      const key = btn.dataset.layer;
      const data = layers[key];
      if (data) {
        titleEl.textContent = data.title;
        descEl.textContent = data.description;
        codeEl.textContent = data.code;
      }
    });

    btn.addEventListener("keydown", (event) => {
      const currentIndex = Array.from(buttons).indexOf(btn);
      let nextIndex;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        nextIndex = (currentIndex + 1) % buttons.length;
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        nextIndex = (currentIndex - 1 + buttons.length) % buttons.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = buttons.length - 1;
      } else {
        return;
      }

      event.preventDefault();
      buttons[nextIndex].focus();
      buttons[nextIndex].click();
    });
  });
}

/* --------------------------------------------------------------------------
   Section 3: Live CSS Layout & Custom Property Toggle Demo
   -------------------------------------------------------------------------- */
function initCssPlayground() {
  const grid = document.getElementById("css-preview-grid");
  const toggleLayoutBtn = document.getElementById("toggle-layout-btn");
  const toggleThemeBtn = document.getElementById("toggle-theme-btn");
  const statusLabel = document.getElementById("css-state-label");

  if (!grid || !toggleLayoutBtn || !toggleThemeBtn) return;

  toggleLayoutBtn.addEventListener("click", () => {
    grid.classList.toggle("flex-mode");
    const isFlex = grid.classList.contains("flex-mode");
    toggleLayoutBtn.textContent = isFlex
      ? "Switch to 3-Column CSS Grid"
      : "Switch to Flex Column Stack";
    updateStatus();
  });

  toggleThemeBtn.addEventListener("click", () => {
    grid.classList.toggle("accent-theme");
    const isDark = grid.classList.contains("accent-theme");
    toggleThemeBtn.textContent = isDark
      ? "Switch to Light Surface"
      : "Switch to Dark Surface";
    updateStatus();
  });

  function updateStatus() {
    const layoutText = grid.classList.contains("flex-mode")
      ? "display: flex; flex-direction: column"
      : "display: grid; grid-template-columns: repeat(3, 1fr)";
    const themeText = grid.classList.contains("accent-theme")
      ? "Dark Card Tokens"
      : "Light Card Tokens";
    statusLabel.textContent = `Active CSS: ${layoutText} | ${themeText}`;
  }
}

/* --------------------------------------------------------------------------
   Section 5: Interactive JavaScript DOM & State Demo
   -------------------------------------------------------------------------- */
function initTaskManager() {
  const form = document.getElementById("js-task-form");
  const input = document.getElementById("js-task-input");
  const categorySelect = document.getElementById("js-task-category");
  const categoryFilter = document.getElementById("js-task-filter");
  const clearButton = document.getElementById("js-task-clear");
  const list = document.getElementById("js-task-list");
  const counterEl = document.getElementById("js-task-counter");
  const progressBar = document.getElementById("task-progress-bar");
  const progressTrack = document.querySelector(".task-progress");
  const feedbackEl = document.getElementById("task-feedback");

  if (!form || !input || !list) return;

  let tasks = [
    { id: 1, text: "Build semantic HTML5 landmark structure", category: "HTML", done: true },
    { id: 2, text: "Configure responsive CSS Grid & variables", category: "CSS", done: true },
    { id: 3, text: "Test Bootstrap 5 modal & grid breakpoints", category: "Bootstrap", done: false }
  ];

  let nextTaskId = Math.max(...tasks.map((task) => task.id)) + 1;

  function renderTasks(statusMessage = "") {
    list.replaceChildren();
    const selectedCategory = categoryFilter ? categoryFilter.value : "ALL";
    const visibleTasks = tasks.filter((task) =>
      selectedCategory === "ALL" || task.category === selectedCategory
    );

    visibleTasks.forEach((task) => {
      const li = document.createElement("li");
      li.className = `task-item ${task.done ? "done" : ""}`;

      const leftDiv = document.createElement("div");
      leftDiv.className = "task-controls";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "task-checkbox";
      checkbox.checked = task.done;
      checkbox.setAttribute("aria-label", `Mark "${task.text}" as complete`);
      checkbox.addEventListener("change", () => {
        tasks = tasks.map((currentTask) =>
          currentTask.id === task.id ? { ...currentTask, done: checkbox.checked } : currentTask
        );
        renderTasks();
      });

      const label = document.createElement("span");
      label.className = "task-title";
      label.textContent = task.text;

      const badge = document.createElement("span");
      badge.className = "badge-pill";
      badge.textContent = task.category;

      leftDiv.append(checkbox, label, badge);

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn btn-secondary task-remove";
      delBtn.textContent = "Remove";
      delBtn.setAttribute("aria-label", `Remove "${task.text}"`);
      delBtn.addEventListener("click", () => {
        tasks = tasks.filter((t) => t.id !== task.id);
        renderTasks("Milestone removed.");
      });

      li.append(leftDiv, delBtn);
      list.appendChild(li);
    });

    if (visibleTasks.length === 0) {
      const emptyItem = document.createElement("li");
      emptyItem.className = "task-empty";
      emptyItem.textContent = tasks.length
        ? "No milestones match this category."
        : "No milestones yet. Add one above to get started.";
      list.appendChild(emptyItem);
    }

    const remaining = tasks.filter((t) => !t.done).length;
    counterEl.textContent = `${tasks.length} total tasks • ${remaining} remaining`;
    const completed = tasks.length - remaining;
    const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
    if (progressBar) progressBar.style.width = `${progress}%`;
    if (progressTrack) progressTrack.setAttribute("aria-valuenow", String(progress));
    if (clearButton) clearButton.disabled = completed === 0;
    if (feedbackEl) {
      feedbackEl.textContent = tasks.length > 0 && remaining === 0
        ? "🎉 All milestones complete — look at you go!"
        : statusMessage;
    }
  }

  if (categoryFilter) {
    categoryFilter.addEventListener("change", () => renderTasks());
  }

  if (clearButton) {
    clearButton.addEventListener("click", () => {
      const completed = tasks.filter((task) => task.done).length;
      if (completed === 0) return;
      tasks = tasks.filter((task) => !task.done);
      renderTasks("Completed milestones cleared.");
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    tasks = [...tasks, {
      id: nextTaskId++,
      text,
      category: categorySelect ? categorySelect.value : "Full Stack",
      done: false
    }];

    input.value = "";
    renderTasks("Milestone added — one step closer!");
    input.focus();
  });

  renderTasks();
}

/* --------------------------------------------------------------------------
   Navigation Active Section Highlight on Scroll
   -------------------------------------------------------------------------- */
function initActiveNavHighlight() {
  const sections = document.querySelectorAll(".topic-section");
  const navLinks = document.querySelectorAll(".nav-links a[href^='#']");

  if (!sections.length || !navLinks.length) return;

  window.addEventListener("scroll", () => {
    let currentId = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (window.scrollY >= top) {
        currentId = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentId}`) {
        link.classList.add("active");
      }
    });
  });
}
