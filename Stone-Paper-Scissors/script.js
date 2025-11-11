let userScore = 0;
let compScore = 0;


const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const CompScorePara = document.querySelector("#computer-score");


const genComputerChoice = () => {
    const options = ["rock" , "paper" ,"scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
}

const drawGame = () => {
    msg.innerText = "Game Drawn !"
    msg.style.backgroundColor = "black";
}

const showWinner = (userWin, userChoice ,compChoice) => {
    if(userWin){
        msg.innerText = `You win ! ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
        userScore++ ;
        userScorePara.innerText = userScore;
    } else {
        compScore++;
        msg.innerText = `You Lose ! ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "red";
        CompScorePara.innerText = compScore ;
    }
}

const playGame = (userChoice) => {
    const compChoice = genComputerChoice();

    if(userChoice === compChoice){
        drawGame();
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = compChoice ==="paper" ? false : true ;
        } else if (userChoice ==="paper") {
            userWin = compChoice === "scissors" ? false : true ;
        } else {
            userwin = compChoice === "rock" ?  false : true ;
        }
        showWinner(userWin ,userChoice ,compChoice);
    }
};


choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});

