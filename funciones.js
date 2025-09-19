let levelsOrder = ["beginner", "intermediate", "advanced"];
let currentLevelIndex = 0;
let currentLevel = "";
let currentQuestionIndex = 0;
let currentScore = 0;
let scoreboard = [];
let gameStartTime;
let gameTimerInterval;
let elapsedTime = 0;

// ----------------------------
// QUESTIONS WITH IMAGES
// ----------------------------
const questions = {
    beginner: [
        { q: "What is the national bird of Colombia?", options: ["Harpy Eagle", "Andean Condor", "Toco Toucan", "Scarlet Macaw"], answer: "Andean Condor", image: "https://i.imgur.com/gK2nE3O.jpeg" },
        { q: "What is the national flower of Colombia?", options: ["Cattleya Trianae Orchid", "Sunflower", "Rose", "Heliconia"], answer: "Cattleya Trianae Orchid", image: "https://i.imgur.com/g0R5WdE.jpeg" },
        { q: "What is the longest river in Colombia?", options: ["Magdalena River", "Cauca River", "Orinoco River", "Amazon River (Colombian section)"], answer: "Magdalena River", image: "https://i.imgur.com/QfT7w4r.jpeg" },
        { q: "Which traditional dance represents Colombia worldwide?", options: ["Tango", "Cumbia", "Marinera", "Joropo"], answer: "Cumbia", image: "https://i.imgur.com/w2Y3fXQ.jpeg" },
        { q: "What is the typical dish of Huila?", options: ["Ajiaco", "Lechona", "Huilense Tamal", "Chicken Sancocho"], answer: "Huilense Tamal", image: "https://i.imgur.com/V7M3zVb.jpeg" }
    ],
    intermediate: [
        { q: "Which city is known as the 'City of Eternal Spring'?", options: ["Medellín", "Cali", "Bogotá", "Bucaramanga"], answer: "Medellín", image: "https://i.imgur.com/n1x2H4g.jpeg" },
        { q: "In which department is the San Agustín Archaeological Park located?", options: ["Huila", "Caquetá", "Tolima", "Putumayo"], answer: "Huila", image: "https://i.imgur.com/u7qP1uD.jpeg" },
        { q: "What is the traditional drink made from fermented corn?", options: ["Chicha", "Guarapo", "Champús", "Masato"], answer: "Chicha", image: "https://i.imgur.com/Y1g7c8T.jpeg" },
        { q: "Which Colombian writer won the Nobel Prize in Literature in 1982?", options: ["Álvaro Mutis", "Gabriel García Márquez", "Jorge Isaacs", "William Ospina"], answer: "Gabriel García Márquez", image: "https://i.imgur.com/qL5xM7E.jpeg" },
        { q: "What is the highest mountain in Colombia?", options: ["Nevado del Ruiz", "Sierra Nevada del Cocuy", "Cristóbal Colón Peak", "Nevado del Huila"], answer: "Cristóbal Colón Peak", image: "https://i.imgur.com/zK3qM8m.jpeg" }
    ],
    advanced: [
        { q: "In which year were the Havana Peace Accords signed?", options: ["2014", "2016", "2018", "2019"], answer: "2016", image: "https://i.imgur.com/m2pQ7Lz.jpeg" },
        { q: "Which indigenous tribe from the Sierra Nevada calls it the 'heart of the world'?", options: ["Wayuu", "Kogi", "Embera", "Nukak"], answer: "Kogi", image: "https://i.imgur.com/Q2y8K0b.jpeg" },
        { q: "Which famous Colombian painter and sculptor is known for his 'fat figures'?", options: ["Alejandro Obregón", "Fernando Botero", "Enrique Grau", "Doris Salcedo"], answer: "Fernando Botero", image: "https://i.imgur.com/j1v2X9O.jpeg" },
        { q: "What is the name of the folk music festival and beauty pageant held in Neiva?", options: ["Bambuco Festival", "Flower Fair", "Blacks and Whites Carnival", "Vallenato Festival"], answer: "Bambuco Festival", image: "https://i.imgur.com/l7xP6Lp.jpeg" },
        { q: "Which Colombian scientist won the Prince of Asturias Award in 2009 for malaria research?", options: ["Rodolfo Llinás", "Manuel Elkin Patarroyo", "Francisco Lopera", "Jorge Reynolds"], answer: "Manuel Elkin Patarroyo", image: "https://i.imgur.com/n5c8K7a.jpeg" }
    ]
};

// ----------------------------
// START GAME
// ----------------------------
function startGame(level) {
    currentLevelIndex = levelsOrder.indexOf(level);
    currentLevel = levelsOrder[currentLevelIndex];
    currentQuestionIndex = 0;
    currentScore = 0;
    elapsedTime = 0; // Reset timer for new game

    document.getElementById("level-select").classList.add("hidden");
    document.getElementById("scoreboard").classList.add("hidden");
    document.getElementById("loading-screen").classList.add("hidden");
    document.getElementById("quiz").classList.remove("hidden");
    
    updateScoreDisplay();
    startTimer(); // Start the game timer
    showQuestion();
}

// ----------------------------
// TIMER FUNCTIONS
// ----------------------------
function startTimer() {
    gameStartTime = Date.now();
    clearInterval(gameTimerInterval); // Clear any existing interval
    gameTimerInterval = setInterval(updateTimerDisplay, 1000);
}

function stopTimer() {
    clearInterval(gameTimerInterval);
    elapsedTime = Date.now() - gameStartTime; // Store total elapsed time
}

function updateTimerDisplay() {
    const currentTime = Date.now();
    const timeDiff = currentTime - gameStartTime;
    const minutes = Math.floor(timeDiff / 60000);
    const seconds = Math.floor((timeDiff % 60000) / 1000);
    document.getElementById("game-timer").textContent = 
        `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// ----------------------------
// Shuffle array function (Fisher-Yates shuffle)
// ----------------------------
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// ----------------------------
// SHOW QUESTION
// ----------------------------
function showQuestion() {
    const qObj = questions[currentLevel][currentQuestionIndex];
    
    // Aplicar animación de entrada
    const questionCard = document.querySelector('.question-card');
    questionCard.classList.remove('slide-in');
    void questionCard.offsetWidth; // Forzar reflow para reiniciar la animación
    questionCard.classList.add('slide-in');

    document.getElementById("question").textContent = qObj.q;
    document.getElementById("question-image").src = qObj.image;
    
    // Mezclar las opciones antes de mostrarlas
    const shuffledOptions = [...qObj.options]; // Crear una copia para no modificar el original
    shuffleArray(shuffledOptions);
    
    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";
    shuffledOptions.forEach(opt => {
        const btn = document.createElement("button");
        btn.textContent = opt;
        btn.classList.add("option-btn");
        btn.onclick = () => checkAnswer(opt, btn);
        optionsDiv.appendChild(btn);
    });
    document.getElementById("result").textContent = "";
}

// ----------------------------
// CHECK ANSWER
// ----------------------------
function checkAnswer(selected, button) {
    const qObj = questions[currentLevel][currentQuestionIndex];
    const resultDiv = document.getElementById("result");
    
    // Disable all buttons to prevent multiple clicks
    const allButtons = document.querySelectorAll('.option-btn');
    allButtons.forEach(btn => btn.disabled = true);

    let points = 0;
    if (currentLevel === "beginner") points = 5;
    if (currentLevel === "intermediate") points = 10;
    if (currentLevel === "advanced") points = 15;

    if (selected === qObj.answer) {
        resultDiv.textContent = "Correct! ✅";
        resultDiv.style.color = "var(--color-success)";
        button.classList.add("correct");
        currentScore += points;
    } else {
        resultDiv.textContent = "Wrong! ❌ The answer is: " + qObj.answer;
        resultDiv.style.color = "var(--color-error)";
        button.classList.add("wrong");
        // Highlight the correct answer
        const correctButton = Array.from(allButtons).find(btn => btn.textContent === qObj.answer);
        if (correctButton) {
            correctButton.classList.add("correct");
        }
    }
    
    updateScoreDisplay();

    currentQuestionIndex++;
    if (currentQuestionIndex < questions[currentLevel].length) {
        setTimeout(showQuestion, 2000);
    } else {
        setTimeout(nextLevel, 2000);
    }
}

// ----------------------------
// NEXT LEVEL
// ----------------------------
function nextLevel() {
    if (currentLevelIndex < levelsOrder.length - 1) {
        document.getElementById("quiz").classList.add("hidden");
        document.getElementById("loading-screen").classList.remove("hidden");

        setTimeout(() => {
            document.getElementById("loading-screen").classList.add("hidden");
            currentLevelIndex++;
            currentLevel = levelsOrder[currentLevelIndex];
            currentQuestionIndex = 0;
            document.getElementById("quiz").classList.remove("hidden");
            showQuestion();
        }, 2000);
    } else {
        stopTimer(); // Stop timer when all levels are completed
        endGame();
    }
}

// ----------------------------
// END GAME
// ----------------------------
function endGame() {
    document.getElementById("quiz").classList.add("hidden");
    const scoreboardDiv = document.getElementById("scoreboard");
    document.getElementById("final-score-value").textContent = currentScore;
    document.getElementById("final-time-value").textContent = formatTime(elapsedTime); // Display final time
    scoreboardDiv.classList.remove("hidden");
    
    // Clear input fields for new player
    document.getElementById("player-name").value = "";
    document.getElementById("player-phone").value = "";
    updateScoreboardTable(); // Ensure scoreboard is updated even if not saving
}

// ----------------------------
// SAVE SCORE
// ----------------------------
function saveScore() {
    const name = document.getElementById("player-name").value.trim();
    const phone = document.getElementById("player-phone").value.trim();

    if (!name || !phone) {
        alert("Please enter both your name and phone number to save your score!");
        return;
    }

    scoreboard.push({ name, phone, points: currentScore, time: elapsedTime });
    scoreboard.sort((a, b) => b.points - a.points || a.time - b.time); // Sort by points (desc) then time (asc)
    
    updateScoreboardTable();
    alert("Score successfully saved!");
}

// ----------------------------
// UPDATE SCOREBOARD TABLE
// ----------------------------
function updateScoreboardTable() {
    const tbody = document.getElementById("scoreboard-body");
    tbody.innerHTML = "";
    scoreboard.forEach((player, index) => {
        const row = `<tr>
            <td>${index + 1}</td>
            <td>${player.name}</td>
            <td>${player.phone}</td>
            <td>${player.points}</td>
            <td>${formatTime(player.time)}</td>
        </tr>`;
        tbody.innerHTML += row;
    });
}

// ----------------------------
// BACK TO HOME
// ----------------------------
function goHome() {
    document.getElementById("scoreboard").classList.add("hidden");
    document.getElementById("level-select").classList.remove("hidden");
    currentScore = 0;
    currentLevelIndex = 0;
    elapsedTime = 0;
    updateScoreDisplay();
    document.getElementById("game-timer").textContent = "00:00"; // Reset timer display
}

// ----------------------------
// UPDATE SCORE DISPLAY
// ----------------------------
function updateScoreDisplay() {
    document.getElementById("current-score").textContent = currentScore;
}