
let seconds = 25 * 60;
let timerInterval = null;

function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");
    li.textContent = "○ " + taskText;

    li.onclick = function() {
        li.classList.toggle("done");

        if (li.classList.contains("done")) {
            li.textContent = "✓ " + taskText;
        } else {
            li.textContent = "○ " + taskText;
        }
    };

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}

function updateTimer() {
    let minutes = Math.floor(seconds / 60);
    let remainingSeconds = seconds % 60;

    document.getElementById("timerDisplay").textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(remainingSeconds).padStart(2, "0");

    if (seconds <= 0) {
        clearInterval(timerInterval);
        timerInterval = null;
        alert("Great job! Focus session completed! 🎉");
        return;
    }

    seconds--;
}

function startTimer() {
    if (timerInterval !== null) return;

    timerInterval = setInterval(updateTimer, 1000);
}

function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    seconds = 25 * 60;
    updateTimer();
}

updateTimer();


// SUBJECT PROGRESS

let subjectProgress = {
    daa: 0,
    dsa: 0,
    java: 0
};

// Load saved progress
function loadProgress() {
    let saved = localStorage.getItem("subjectProgress");

    if (saved) {
        subjectProgress = JSON.parse(saved);
    }

    for (let subject in subjectProgress) {
        document.getElementById(subject + "Slider").value =
            subjectProgress[subject];

        updateSubjectDisplay(subject);
    }

    updateOverallProgress();
}

// Update progress when slider moves
function updateSubject(subject) {
    let slider = document.getElementById(subject + "Slider");

    subjectProgress[subject] = Number(slider.value);

    localStorage.setItem(
        "subjectProgress",
        JSON.stringify(subjectProgress)
    );

    updateSubjectDisplay(subject);
    updateOverallProgress();
}

// Update individual progress bar
function updateSubjectDisplay(subject) {
    let value = subjectProgress[subject];

    document.getElementById(subject + "Value").textContent =
        value + "%";

    document.getElementById(subject + "Bar").style.width =
        value + "%";
}

// Calculate overall progress
function updateOverallProgress() {
    let total = 0;

    for (let subject in subjectProgress) {
        total += subjectProgress[subject];
    }

    let average = Math.round(
        total / Object.keys(subjectProgress).length
    );

    document.getElementById("overallProgress").textContent =
        average + "%";

    document.getElementById("overallBar").style.width =
        average + "%";
}

// Start the progress system
loadProgress();
