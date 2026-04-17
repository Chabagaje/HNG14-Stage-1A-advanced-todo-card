// --- Initial State ---
let taskState = {
  title: "Complete Stage 1a Task",
  description:
    "Successfully implement the advanced todo card with full state management and responsive design.",
  priority: "High",
  status: "Pending",
  dueDate: new Date(Date.now() + 86400000), // 24 hours from now
};

// --- DOM Elements ---
const card = document.getElementById("todo-card");
const emptyState = document.getElementById("empty-state");
const viewMode = document.getElementById("view-mode");
const editMode = document.getElementById("edit-mode");
const checkbox = document.getElementById("complete-checkbox");
const statusSelect = document.getElementById("status-select");

/**
 * Updates all visual elements based on the current taskState
 */
function updateUI() {
  if (!taskState) return;

  // Text Content
  document.getElementById("todo-title").textContent = taskState.title;
  document.getElementById("display-desc").textContent = taskState.description;

  // Badges & Icons Configuration
  const config = {
    High: { color: "#f85149", icon: "🔥", bg: "rgba(248,81,73,0.1)" },
    Medium: { color: "#d29922", icon: "⚡", bg: "rgba(210,153,34,0.1)" },
    Low: { color: "#58a6ff", icon: "📁", bg: "rgba(88,166,255,0.1)" },
    Pending: { color: "#8b949e", icon: "⏳", bg: "rgba(139,148,158,0.1)" },
    "In Progress": { color: "#d29922", icon: "🚧", bg: "rgba(210,153,34,0.1)" },
    Done: { color: "#3fb950", icon: "✅", bg: "rgba(63,185,80,0.1)" },
  };

  // Update Priority Badge
  const p = config[taskState.priority];
  const pBadge = document.getElementById("priority-badge");
  pBadge.innerHTML = `${p.icon} ${taskState.priority}`;
  pBadge.style.cssText = `color: ${p.color}; background: ${p.bg}; border: 1px solid ${p.color}`;

  // Update Status Badge
  const s = config[taskState.status];
  const sBadge = document.getElementById("status-badge");
  sBadge.innerHTML = `${s.icon} ${taskState.status}`;
  sBadge.style.cssText = `color: ${s.color}; background: ${s.bg}; border: 1px solid ${s.color}`;

  // Sync Controls
  statusSelect.value = taskState.status;
  checkbox.checked = taskState.status === "Done";

  // Dynamic Classes for CSS (Strikethrough, Border color)
  card.className = `todo-card ${taskState.priority.toLowerCase()} ${taskState.status.toLowerCase().replace(" ", "-")}`;

  checkDescriptionLength();
  //
}

// --- Status & Checkbox Sync ---
checkbox.addEventListener("change", (e) => {
  taskState.status = e.target.checked ? "Done" : "Pending";
  updateUI();
});

statusSelect.addEventListener("change", (e) => {
  taskState.status = e.target.value;
  updateUI();
});

// --- Edit/Add Functionality ---
document.querySelector(".btn-edit").addEventListener("click", () => {
  viewMode.classList.add("hidden");
  editMode.classList.remove("hidden");

  // Pre-fill form
  document.getElementById("edit-title").value = taskState.title;
  document.getElementById("edit-desc").value = taskState.description;
  document.getElementById("edit-priority").value = taskState.priority;
  document.getElementById("edit-due").value = new Date(taskState.dueDate)
    .toISOString()
    .slice(0, 16);
});

editMode.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!taskState) taskState = {}; // Handle "Add Task" scenario

  taskState.title = document.getElementById("edit-title").value;
  taskState.description = document.getElementById("edit-desc").value;
  taskState.priority = document.getElementById("edit-priority").value;
  taskState.dueDate = new Date(document.getElementById("edit-due").value);

  viewMode.classList.remove("hidden");
  editMode.classList.add("hidden");
  updateUI();
});

// --- Delete Task & Edit-to-Add Toggle ---
document.querySelector(".btn-delete").addEventListener("click", () => {
  if (confirm("Delete this task?")) {
    taskState = null;
    card.classList.add("hidden");
    emptyState.classList.remove("hidden");
  }
});

document.getElementById("add-task-btn").addEventListener("click", () => {
  emptyState.classList.add("hidden");
  card.classList.remove("hidden");
  viewMode.classList.add("hidden");
  editMode.classList.remove("hidden");
  editMode.reset();
});

// --- Cancel ---
document.querySelector(".btn-cancel").addEventListener("click", () => {
  if (!taskState) {
    card.classList.add("hidden");
    emptyState.classList.remove("hidden");
  }
  viewMode.classList.remove("hidden");
  editMode.classList.add("hidden");
});

// Init on load
updateUI();

// --- Description Expand Logic ---

function checkDescriptionLength() {
  const descContainer = document.getElementById("desc-section");
  const descText = document.getElementById("display-desc");
  const expandBtn = document.querySelector(".expand-btn");

  // Reset styles to calculate true height
  descContainer.classList.remove("expanded");

  // Check if the scroll height is greater than the visible height
  // 60px is roughly the height of 2 lines.
  if (descText.scrollHeight > 60) {
    expandBtn.classList.remove("hidden"); // Show button
  } else {
    expandBtn.classList.add("hidden"); // Hide button
  }
}

// Toggle description expansion
document.querySelector(".expand-btn").addEventListener("click", function () {
  const descSection = document.getElementById("desc-section");
  const isExpanded = descSection.classList.toggle("expanded");

  this.textContent = isExpanded ? "Show Less" : "Show More";
  this.setAttribute("aria-expanded", isExpanded);
});
