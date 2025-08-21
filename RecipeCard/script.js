// DOM elements
let steps = document.querySelectorAll("#steps li");
let progressBar = document.getElementById("progress-bar");
let nextBtn = document.getElementById("next-btn");
let startBtn = document.getElementById("start-btn");

// Track current step from localStorage (or reset to 0)
let currentStep = parseInt(localStorage.getItem("currentStep")) || 0;

// Toggle visibility of sections (Ingredients, Steps)
function toggleSection(sectionId) {
    const section = document.getElementById(sectionId);
    section.classList.toggle("hidden");
}

// Timer variables
const stepDurations = [60, 45, 90, 1800, 300]; // seconds per step (customize)
let timerInterval = null;
let timerSecondsLeft = 0;

const timerDisplay = document.getElementById("timer");
const timerStartBtn = document.getElementById("start-timer-btn");

// Update progress and step highlights with ticks
function updateProgress() {
    let percentage = ((currentStep + 1) / steps.length) * 100;
    progressBar.style.width = percentage + "%";

    const successMsg = document.getElementById("success-message");

    // Add completed class to finished steps
    steps.forEach((step, index) => {
        if (index < currentStep) {
            step.classList.add("completed");
            step.classList.remove("highlight");
        }
    });

    if (percentage === 100) {
        progressBar.style.backgroundColor = "#28a745";  // green
        successMsg.classList.add("show");
        steps[currentStep].classList.add("completed");
        steps[currentStep].classList.remove("highlight");
        stopStepTimer();
        hideTimer();
    } else {
        progressBar.style.backgroundColor = "#6a4c93";  // purple
        successMsg.classList.remove("show");
        steps[currentStep].classList.add("highlight");
        showTimer();
        resetStepTimer();
    }
}

// Show timer container and initialize timer
function showTimer() {
    const timerContainer = document.getElementById("timer-container");
    timerContainer.classList.remove("hidden");
    resetStepTimer();
}

// Hide timer container
function hideTimer() {
    const timerContainer = document.getElementById("timer-container");
    timerContainer.classList.add("hidden");
}

// Reset timer to current step duration
function resetStepTimer() {
    stopStepTimer();
    timerSecondsLeft = stepDurations[currentStep] || 0;
    updateTimerDisplay(timerSecondsLeft);
    timerStartBtn.disabled = false;
}

// Start countdown for the current step
function startStepTimer() {
    if (timerSecondsLeft <= 0) return;

    timerStartBtn.disabled = true;

    timerInterval = setInterval(() => {
        timerSecondsLeft--;
        updateTimerDisplay(timerSecondsLeft);

        if (timerSecondsLeft <= 0) {
            stopStepTimer();
            alert("⏰ Time's up for this step!");
            timerStartBtn.disabled = false;
        }
    }, 1000);
}

// Stop the timer if running
function stopStepTimer() {
    if (timerInterval != null) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

// Update timer display in MM:SS
function updateTimerDisplay(seconds) {
    let min = Math.floor(seconds / 60);
    let sec = seconds % 60;
    timerDisplay.textContent = `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

// Cooking controls
function startCooking() {
    currentStep = 0;
    steps.forEach(step => step.classList.remove("highlight", "completed"));
    steps[currentStep].classList.add("highlight");

    startBtn.disabled = true;
    nextBtn.disabled = false;

    updateProgress();
    saveProgress();
}

function nextStep() {
    if (currentStep < steps.length - 1) {
        steps[currentStep].classList.remove("highlight");
        currentStep++;
        steps[currentStep].classList.add("highlight");
        updateProgress();
        saveProgress();
    } else {
        alert("🎉 You’ve finished cooking!");
        nextBtn.disabled = true;
        localStorage.removeItem("currentStep");
        stopStepTimer();
        hideTimer();
    }
}

function resetProgress() {
    localStorage.removeItem("currentStep");
    currentStep = 0;

    steps.forEach(step => {
        step.classList.remove("highlight", "completed");
    });
    progressBar.style.width = "0%";

    startBtn.disabled = false;
    nextBtn.disabled = true;

    const successMsg = document.getElementById("success-message");
    successMsg.classList.remove("show");

    stopStepTimer();
    hideTimer();

    alert("🔄 Progress has been reset! You can start again.");
}

// On page load, resume progress
window.onload = function () {
    if (currentStep > 0 && currentStep < steps.length) {
        steps.forEach(step => step.classList.remove("highlight", "completed"));
        for (let i = 0; i < currentStep; i++) {
            steps[i].classList.add("completed");
        }
        steps[currentStep].classList.add("highlight");

        startBtn.disabled = true;
        nextBtn.disabled = false;
        updateProgress();
        showTimer();
    }
    if (currentStep >= steps.length) {
        document.getElementById("success-message").classList.add("show");
        hideTimer();
    }
}

// Save progress in localStorage
function saveProgress() {
    localStorage.setItem("currentStep", currentStep);
}

// Lightbox image viewer code
function openLightbox(img) {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");

    lightbox.style.display = "block";
    lightboxImg.src = img.src;
}

function closeLightbox(event) {
    // Prevent event bubbling from close button to container
    if (event.target.id === "lightbox" || event.target.className === "close-btn") {
        document.getElementById("lightbox").style.display = "none";
    }
}
function startCooking() {
    currentStep = 0;
    steps.forEach(step => step.classList.remove("highlight", "completed"));
    steps[currentStep].classList.add("highlight");

    startBtn.disabled = true;
    nextBtn.disabled = false;

    updateProgress();
    saveProgress();

    // Start timer automatically at the beginning
    startStepTimer();
}

function nextStep() {
    if (currentStep < steps.length - 1) {
        steps[currentStep].classList.remove("highlight");
        currentStep++;
        steps[currentStep].classList.add("highlight");
        updateProgress();
        saveProgress();

        // Start timer automatically for the next step
        startStepTimer();
    } else {
        alert("🎉 You’ve finished cooking!");
        nextBtn.disabled = true;
        localStorage.removeItem("currentStep");
        stopStepTimer();
        hideTimer();
    }
}
