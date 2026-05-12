let scorep1 = 0;
let scorep2 = 0;
let kukapela = 1;
let gameActive = true; 

const kuka = document.getElementById('kuka');
const scoreDisplay1 = document.getElementById('score');    
const scoreDisplay2 = document.getElementById('score_2'); 
const diceImg1 = document.getElementById('dice-img-1');    
const diceImg2 = document.getElementById('dice-img-2');   

const score1Display = document.getElementById('score1');
const score2Display = document.getElementById('score2');
const nameDisplay1 = document.getElementById('name1');
const nameDisplay2 = document.getElementById('name2');

const winScore = parseInt(localStorage.getItem('win')) || 100;
const p1Name = localStorage.getItem('p1_name') || "Pelaaja 1";
const p2Name = localStorage.getItem('p2_name') || "Pelaaja 2";

if (nameDisplay1) nameDisplay1.textContent = p1Name;
if (nameDisplay2) nameDisplay2.textContent = p2Name;

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min) + min);
}

function play() {
    if (!gameActive) return; 


    let res1 = getRandomInt(1, 7);
    let res2 = getRandomInt(1, 7);


    if (scoreDisplay1) scoreDisplay1.textContent = res1;
    if (scoreDisplay2) scoreDisplay2.textContent = res2;


    if (diceImg1) diceImg1.src = `pictures/${1}.png`;
    if (diceImg2) diceImg2.src = `pictures/${1}.png`;
    

    if (res1 === 1 || res2 === 1) {
        if (kukapela === 1) {
            scorep1 = 0; 
            score1Display.textContent = 0;
        } else {
            scorep2 = 0; 
            score2Display.textContent = 0; 
        }
        nextplay(); 
    } 
    else {

        let totalTurn = res1 + res2;

        if (kukapela === 1) {
            scorep1 += totalTurn;
            score1Display.textContent = scorep1;
            if (scorep1 >= winScore) announceWinner(p1Name);
        } else {
            scorep2 += totalTurn;
            score2Display.textContent = scorep2;
            if (scorep2 >= winScore) announceWinner(p2Name);
        }
    }
}

function announceWinner(winner) {
    gameActive = false; 
    setTimeout(() => {
        alert(winner + " voitti pelin!");
        window.location.href = "index.html"; 
    }, 100);
}

function updateNameOnScreen() {
    const currentName = (kukapela === 1) ? p1Name : p2Name;
    if (kuka) {
        kuka.textContent = `Vuoro: ${currentName}`;
    }
}

function nextplay() {
    kukapela = (kukapela === 1) ? 2 : 1;
    updateNameOnScreen();
}

updateNameOnScreen();