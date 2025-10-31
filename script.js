
const POMODORO_DURATION = 25 * 1; 
const SHORT_BREAK_DURATION = 5 * 60; 
const LONG_BREAK_DURATION = 15 * 60; 

let currentTime = POMODORO_DURATION; 
let isPaused = true;                  
let currentMode = 'pomodoro';        
let timerInterval = null;     
let pomodoroCount = 0;    

const timerDisplay = document.getElementById('TimerDisplay');
const modeLabel = document.getElementById('ModeLabel');

const btnStartPomodoro = document.getElementById('btnStartPomodoro');
const btnPause = document.getElementById('btnPause');
const btnReset = document.getElementById('btnReset');
const btnResetAll = document.getElementById('btnResetAll');

const homePage = document.getElementById('homePage');
const pomodoroPage = document.getElementById('pomodoroPage');
const btnStartHome = document.getElementById('btnStartHome');

// Mettre à jour l'affichage du chrono :
function updateTimerDisplay() {
    const minutes = Math.floor(currentTime / 60).toString().padStart(2, '0');
    const seconds = (currentTime % 60).toString().padStart(2, '0');
    timerDisplay.textContent = `${minutes}:${seconds}`;
    modeLabel.textContent = currentMode.charAt(0).toUpperCase() + currentMode.slice(1).replace('_', ' ');
}

// Décompte qui sera appelé toutes les secondes :
function tick() {
    if (currentTime > 0) { // Si le temps n'est pas écoulé
        currentTime--;
        updateTimerDisplay();
    } else { // Si le temps est écoulé
        clearInterval(timerInterval);
        switchMode(); // prochain mode
    }
}

// Démarrer le chrono :
function startTimer() {
    if(timerInterval == null){ // Si le chrono est pas déjà lancé
        isPaused = false;
        timerInterval = setInterval(tick, 1000);    
    }
}

// Mettre en pause le chrono :
function pauseTimer() {
    if(!isPaused){ // Si le chrono est pas déjà en pause
        isPaused = true;
        clearInterval(timerInterval);
        timerInterval = null;
    }   
}

// Réinitialiser le chrono :   
function resetTimer() {
    pauseTimer();
    switch(currentMode) {
        case 'pomodoro':
            currentTime = POMODORO_DURATION;
            break;
        case 'short_break':
            currentTime = SHORT_BREAK_DURATION;
            break;
        case 'long_break':
            currentTime = LONG_BREAK_DURATION;
            break;
    }
    updateTimerDisplay();
}

// Déterlermine le mode suivant après la fin d'un Pomodoro :
function switchMode() {
    if(currentMode === 'pomodoro') {
        pomodoroCount++;
        if(pomodoroCount === 4) { 
            currentMode = 'long_break';
            pomodoroCount = 0;
        } else { 
            currentMode = 'short_break';
        }
    } else { // Si on est en pause (courte ou longue), on revient au travail
        currentMode = 'pomodoro';
    }
    resetTimer(); 
    startTimer();
}

// Event liseteners : 
btnStartPomodoro.addEventListener('click', () => {startTimer();});
btnPause.addEventListener('click', () => {pauseTimer();});
btnReset.addEventListener('click', () => {resetTimer();});
btnResetAll.addEventListener('click', () => {
    pauseTimer();
    currentMode = 'pomodoro';
    pomodoroCount = 0;
    resetTimer();
});


btnStartHome.addEventListener('click', () => {
    // 1. Transition visuelle
    homePage.classList.remove('active');
    pomodoroPage.classList.add('active');
    
    // 2. Initialisation et lancement du minuteur
    resetTimer(); 
    startTimer();
});

updateTimerDisplay();





