const statusEl = document.getElementById("status");
const statusText = document.getElementById("status-text");
const form = document.getElementById("greet-form");
const nameInput = document.getElementById("name");
const result = document.getElementById("result");

async function checkHealth() {
  try {
    const res = await fetch("/api/health");
    const data = await res.json();
    if (data.status === "ok") {
      statusEl.classList.add("ok");
      statusText.textContent = "API healthy";
      return;
    }
    throw new Error("unhealthy");
  } catch {
    statusText.textContent = "API unreachable";
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const query = name ? `?name=${encodeURIComponent(name)}` : "";
  try {
    const res = await fetch(`/api/greeting${query}`);
    const data = await res.json();
    result.textContent = data.message;
  } catch {
    result.textContent = "Something went wrong reaching the API.";
  }
});

checkHealth();
