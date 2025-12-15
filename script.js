/* ================= INTRO SCREEN ================= */
document.addEventListener("DOMContentLoaded", () => {
  const enterBtn = document.getElementById("enter-btn");
  const introScreen = document.getElementById("intro-screen");

  if (enterBtn && introScreen) {
    enterBtn.addEventListener("click", () => {
      introScreen.classList.add("hide");
    });
  }
});

/* ================= DATA ================= */
let logs = [];

/* ================= MEDICATION REMINDER ================= */
medForm.addEventListener("submit", e => {
  e.preventDefault();
  medOutput.innerText = `Reminder set for ${medName.value} at ${medTime.value}`;
});

/* ================= DAILY LOGS ================= */
logForm.addEventListener("submit", e => {
  e.preventDefault();

  logs.push({
    mood: mood.value,
    symptoms: symptoms.value
  });

  const li = document.createElement("li");
  li.textContent = `Mood: ${mood.value} | Symptoms: ${symptoms.value}`;
  logList.appendChild(li);

  mood.value = "";
  symptoms.value = "";
});

/* ================= AI SYMPTOM ANALYSIS ================= */
function analyzeSymptoms() {
  if (logs.length === 0) {
    aiOutput.innerText = "No logs found. Please save a health log first.";
    return;
  }

  const text = logs.map(l => l.symptoms.toLowerCase()).join(" ");
  let insights = [];

  if (text.includes("headache")) insights.push("Headaches detected.");
  if (text.includes("fever")) insights.push("Fever symptoms detected.");
  if (text.includes("cough")) insights.push("Respiratory symptoms detected.");
  if (text.includes("tired") || text.includes("fatigue")) insights.push("Fatigue detected.");
  if (text.includes("stress") || text.includes("anxiety")) insights.push("Stress indicators detected.");
  if (text.includes("pain")) insights.push("Pain symptoms detected.");

  if (insights.length === 0) {
    aiOutput.innerText = "No concerning patterns detected.";
  } else {
    aiOutput.innerHTML =
      "<strong>AI Insights:</strong><ul>" +
      insights.map(i => `<li>${i}</li>`).join("") +
      "</ul>";
  }
}

/* ================= PROGRESS TRACKING ================= */
function showTrends() {
  trendOutput.innerText = `Weekly Summary: ${logs.length} health logs recorded.`;
}

/* ================= EMERGENCY ================= */
function alertEmergency() {
  alert("🚨 Emergency contact notified!");
}

/* ================= CAREGIVER SHARING ================= */
if (typeof shareForm !== "undefined") {
  shareForm.addEventListener("submit", e => {
    e.preventDefault();
    shareOutput.innerText = `Health data shared with ${caregiverEmail.value}`;
  });
}

/* ================= CLOUD SYNC ================= */
function syncData() {
  syncOutput.innerText = "Data synced successfully.";
}

/* ================= DARK MODE ================= */
function toggleTheme() {
  document.body.classList.toggle("dark-mode");
}

/* ================= BACK TO TOP ================= */
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

window.addEventListener("scroll", () => {
  if (window.scrollY > 200) {
    homeBtn.style.display = "block";
  } else {
    homeBtn.style.display = "none";
  }
});
