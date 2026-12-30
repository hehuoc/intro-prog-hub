// State
let docs = JSON.parse(localStorage.getItem("introprog_docs")) || DEFAULT_DOCS;
let exams = JSON.parse(localStorage.getItem("introprog_exams")) || DEFAULT_EXAMS;
let activeChapter = "all";
let searchQuery = "";

let quizIndex = 0;
let quizScore = 0;
let quizAnswered = 0;

// Save helpers
function saveData() {
  localStorage.setItem("introprog_docs", JSON.stringify(docs));
  localStorage.setItem("introprog_exams", JSON.stringify(exams));
}

// Theme toggle
const themeToggle = document.getElementById("themeToggle");
if (localStorage.getItem("introprog_theme") === "light") {
  document.body.classList.add("light");
}
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  localStorage.setItem("introprog_theme", document.body.classList.contains("light") ? "light" : "dark");
});

// Navigation
const navButtons = document.querySelectorAll(".nav-btn");
const tabPanels = document.querySelectorAll(".tab-panel");
const pageTitle = document.getElementById("pageTitle");
const pageSubtitle = document.getElementById("pageSubtitle");

const tabMeta = {
  docs: {
    title: "Tài liệu & Lý thuyết",
    subtitle: "Hệ thống tài liệu 8 chương môn Nhập môn Lập trình (C/C++)"
  },
  exams: {
    title: "Đề thi & Code mẫu",
    subtitle: "Theo dõi tiến độ ôn tập đề thi và các đoạn code C/C++ trọng tâm"
  },
  quiz: {
    title: "Ôn tập Trắc nghiệm",
    subtitle: "Câu hỏi tiếng Anh chuẩn chương trình CLC HCMUTE"
  }
};

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    navButtons.forEach((b) => b.classList.remove("active"));
    tabPanels.forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    const tab = btn.dataset.tab;
    document.getElementById(`tab-${tab}`).classList.add("active");
    pageTitle.textContent = tabMeta[tab].title;
    pageSubtitle.textContent = tabMeta[tab].subtitle;
  });
});

// Search
document.getElementById("searchInput").addEventListener("input", (e) => {
  searchQuery = e.target.value.toLowerCase();
  renderDocs();
  renderExams();
});

// Chapter filters
const filterBar = document.getElementById("chapterFilterBar");
["Ch 1", "Ch 2", "Ch 3", "Ch 4", "Ch 5", "Ch 6", "Ch 7", "Ch 8"].forEach((ch) => {
  const btn = document.createElement("button");
  btn.className = "chip";
  btn.dataset.chapter = ch;
  btn.textContent = ch;
  filterBar.appendChild(btn);
});

filterBar.addEventListener("click", (e) => {
  if (!e.target.classList.contains("chip")) return;
  document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  e.target.classList.add("active");
  activeChapter = e.target.dataset.chapter;
  renderDocs();
});

// Render Docs
function renderDocs() {
  const grid = document.getElementById("docsGrid");
  const filtered = docs.filter((d) => {
    const matchCh = activeChapter === "all" || d.chapter === activeChapter;
    const matchQ =
      d.title.toLowerCase().includes(searchQuery) ||
      d.desc.toLowerCase().includes(searchQuery) ||
      d.chapter.toLowerCase().includes(searchQuery);
    return matchCh && matchQ;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p class="subtitle">Không tìm thấy tài liệu phù hợp.</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (d) => `
      <div class="card">
        <span class="card-badge">${d.chapter}</span>
        <h3>${d.title}</h3>
        <p>${d.desc}</p>
        <div class="card-actions">
          ${d.link ? `<a href="${d.link}" target="_blank" rel="noopener">Mở tài liệu &rarr;</a>` : `<span class="subtitle">Ghi chú nội bộ</span>`}
          <button class="icon-btn" title="Xóa" onclick="deleteDoc('${d.id}')">&times;</button>
        </div>
      </div>
    `
    )
    .join("");
}

window.deleteDoc = (id) => {
  docs = docs.filter((d) => d.id !== id);
  saveData();
  renderDocs();
};

// Render Exams
function renderExams() {
  const list = document.getElementById("examsList");
  const filtered = exams.filter(
    (e) =>
      e.title.toLowerCase().includes(searchQuery) ||
      e.desc.toLowerCase().includes(searchQuery) ||
      e.chapter.toLowerCase().includes(searchQuery)
  );

  document.getElementById("statTotalExams").textContent = exams.length;
  document.getElementById("statDoneExams").textContent = exams.filter((e) => e.status === "done").length;
  document.getElementById("statReviewExams").textContent = exams.filter((e) => e.status === "reviewing").length;

  list.innerHTML = filtered
    .map(
      (e) => `
      <div class="exam-item">
        <div class="exam-top">
          <div>
            <span class="card-badge">${e.chapter}</span>
            <h3 style="margin-top:6px;">${e.title}</h3>
          </div>
          <select class="status-select" onchange="updateExamStatus('${e.id}', this.value)">
            <option value="todo" ${e.status === "todo" ? "selected" : ""}>Chưa làm</option>
            <option value="reviewing" ${e.status === "reviewing" ? "selected" : ""}>Đang ôn</option>
            <option value="done" ${e.status === "done" ? "selected" : ""}>Đã nắm chắc</option>
          </select>
        </div>
        <p class="subtitle">${e.desc}</p>
        ${e.code ? `<pre class="code-block"><code>${escapeHtml(e.code)}</code></pre>` : ""}
      </div>
    `
    )
    .join("");
}

window.updateExamStatus = (id, status) => {
  const item = exams.find((e) => e.id === id);
  if (item) {
    item.status = status;
    saveData();
    renderExams();
  }
};

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Quiz
function renderQuiz() {
  const container = document.getElementById("quizContainer");
  document.getElementById("quizScore").textContent = quizScore;
  document.getElementById("quizAnswered").textContent = quizAnswered;

  if (quizIndex >= QUIZ_QUESTIONS.length) {
    container.innerHTML = `
      <h3>Hoàn thành lượt ôn tập!</h3>
      <p class="subtitle" style="margin: 10px 0 18px;">Bạn đạt <strong>${quizScore} / ${QUIZ_QUESTIONS.length}</strong> câu đúng.</p>
      <button class="btn-primary" onclick="restartQuiz()">Làm lại từ đầu</button>
    `;
    return;
  }

  const q = QUIZ_QUESTIONS[quizIndex];
  container.innerHTML = `
    <span class="card-badge">${q.chapter} • Câu ${quizIndex + 1}/${QUIZ_QUESTIONS.length}</span>
    <h3 style="margin-top: 12px;">${q.question}</h3>
    <div class="quiz-options">
      ${q.options
        .map(
          (opt, idx) =>
            `<button class="quiz-option" onclick="answerQuiz(${idx})">${opt}</button>`
        )
        .join("")}
    </div>
    <div id="quizFeedback"></div>
  `;
}

window.answerQuiz = (selected) => {
  const q = QUIZ_QUESTIONS[quizIndex];
  const buttons = document.querySelectorAll(".quiz-option");
  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.answer) btn.classList.add("correct");
    else if (idx === selected) btn.classList.add("wrong");
  });

  quizAnswered++;
  if (selected === q.answer) quizScore++;

  document.getElementById("quizScore").textContent = quizScore;
  document.getElementById("quizAnswered").textContent = quizAnswered;

  document.getElementById("quizFeedback").innerHTML = `
    <div class="explanation-box">${q.explanation}</div>
    <button class="btn-primary" onclick="nextQuestion()">Câu tiếp theo &rarr;</button>
  `;
};

window.nextQuestion = () => {
  quizIndex++;
  renderQuiz();
};

window.restartQuiz = () => {
  quizIndex = 0;
  quizScore = 0;
  quizAnswered = 0;
  renderQuiz();
};

// Modal
const modal = document.getElementById("addModal");
document.getElementById("openAddModalBtn").addEventListener("click", () => modal.classList.remove("hidden"));
document.getElementById("closeModalBtn").addEventListener("click", () => modal.classList.add("hidden"));
document.getElementById("cancelModalBtn").addEventListener("click", () => modal.classList.add("hidden"));

document.getElementById("addItemForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const type = document.getElementById("itemType").value;
  const title = document.getElementById("itemTitle").value.trim();
  const chapter = document.getElementById("itemChapter").value;
  const desc = document.getElementById("itemDesc").value.trim();
  const link = document.getElementById("itemLink").value.trim();

  const id = Date.now().toString();
  if (type === "doc") {
    docs.unshift({ id, chapter, title, desc, link });
    renderDocs();
  } else {
    exams.unshift({ id, chapter, title, desc, status: "todo", code: "" });
    renderExams();
  }

  saveData();
  e.target.reset();
  modal.classList.add("hidden");
});

// Init
renderDocs();
renderExams();
renderQuiz();
