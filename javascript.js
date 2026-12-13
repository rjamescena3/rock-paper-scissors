console.log("Rock Paper Scissors Game");

// grobal variables that will store human or computer score
let humanScore = 0;
let computerScore = 0;

// Select Buttons Container
const buttonsContainer=document.querySelector("#buttons-container");

//Anarray that will display buttons
const choices=["rock","paper","scissors"];

const renderButtons=()=>{
    buttonsContainer.textContent="";

for(let choice of choices){
    const button=document.createElement("button");
    button.id=choice;
    button.type="button";
    button.textContent=choice;
    button.style.width="65px";
    button.style.height="50px";
    button.style.borderRadius="13px";
    button.style.fontWeight="bold";
    button.style.background="white";
    button.style.cursor="pointer";
    button.style.boxShadow="0 2px 10px black";
    button.style.transition="transform 0.35s ease";
    button.style.margin="1rem";
    button.addEventListener("click",
        ()=>{
            playRound(choice, getComputerChoice());
            shuffleChoices();
            renderButtons();
        }
    );
    button.addEventListener("mouseover",
        ()=>{
            button.style.background="black";
            button.style.color="gold";
            button.style.transform="scale(1.3)";
        }
    );
    button.addEventListener("mouseout",
        ()=>{
            button.style.background="white";
            button.style.color="black";
            button.style.transform="scale(1)";

        });
    buttonsContainer.appendChild(button);
}
}; 

//Create a function that will shuffle the buttons
function shuffleChoices() {
    //prevent function to shuffle when game is over
    if(humanScore===5 || computerScore===5){  
        return;            
    }
    choices.sort(() => Math.random()-0.5);
}

//shuffleChoices();
renderButtons();

//select the Div results container
const resultsDiv=document.querySelector("#results");
resultsDiv.style.color="gold";
resultsDiv.style.width="100%";
resultsDiv.style.maxWidth="387px";
resultsDiv.style.height="48px";
resultsDiv.style.border="1px dashed black";
resultsDiv.style.textAlign="center";
resultsDiv.style.paddingTop="20px";
resultsDiv.style.borderRadius="50px";
resultsDiv.style.fontWeight="bold";
const scoreDiv=document.querySelector("#score");
scoreDiv.style.color="gold";
scoreDiv.style.maxWidth="387px";
scoreDiv.style.height="48px";
scoreDiv.style.width="100%";
scoreDiv.style.border="1px dashed black";
scoreDiv.style.textAlign="center";
scoreDiv.style.paddingTop="20px";
scoreDiv.style.borderRadius="50px";
scoreDiv.style.fontWeight="bold";
const winnerDiv=document.querySelector("#winner");
winnerDiv.style.color="gold";
winnerDiv.style.width="100%";
winnerDiv.style.maxWidth="387px";
winnerDiv.style.height="48px";
winnerDiv.style.border="1px dashed black";
winnerDiv.style.textAlign="center";
winnerDiv.style.paddingTop="20px";
winnerDiv.style.borderRadius="50px";
winnerDiv.style.fontWeight="bold";

// create a getComputerChoice function that returns either rock, paper or scissors randomly
function getComputerChoice(){
    let randomNumber = Math.random();
    if(randomNumber<0.3){
        return "rock";
    }
    else if(randomNumber<0.6){
        return "paper";
    }
    else{
        return "scissors";
    }
}

/*create a playRound function that takes in the human choice and computer choice 
and returns the result of the round*/

function playRound(humanChoice, computerChoice) {
     //Prevent game play go above 5 score
    if(humanScore===5 || computerScore===5){  
        return;            
    }


    if (humanChoice === computerChoice) {
        resultsDiv.textContent="It's a tie!";
        resultsDiv.style.background="gold";
        resultsDiv.style.color="black";
    }
    else if((humanChoice==="rock" && computerChoice=="scissors" )
            || (humanChoice==="scissors" && computerChoice=="paper")
            || (humanChoice==="paper" && computerChoice=="rock")){
        humanScore=humanScore+1;
        resultsDiv.textContent=`You win! ${humanChoice} beats ${computerChoice}`;
        resultsDiv.style.background="green";
        resultsDiv.style.color="gold";
    }
    else {
        computerScore=computerScore+1;
        resultsDiv.textContent=`You lose! ${computerChoice} beats ${humanChoice}`;
        resultsDiv.style.background="red";
        resultsDiv.style.color="gold";
    }

    scoreDiv.textContent=`Player Score: ${humanScore} || Computer Score: ${computerScore}`;//Score Update
    scoreDiv.style.background="black";

    // Game Winner Logic
    if(humanScore===5){
        winnerDiv.textContent="Congratulations! You Win The Game";
        winnerDiv.style.background="green";
    }
    else if(computerScore===5){
        winnerDiv.textContent="Sorry! Next time, Computer wins the Game";
        winnerDiv.style.background="red";
    }
} 

//Styling and munipulate the dom
const body=document.body;
body.style.display="flex";
body.style.flexDirection="column";
body.style.minHeight="100vh";
body.style.padding="1rem 3rem";
body.style.background="linear-gradient(lightgray,black)";
const main=document.querySelector(".main");
main.style.display="flex";
main.style.flexDirection="column";
main.style.flex="1";
main.style.padding="1rem";
main.style.background="none";
main.style.border="1px dashed black";
main.style.alignItems="center";
main.style.gap="2rem";
main.style.borderRadius="20px"
// buttonsContainer.style.display="flex";
// buttonsContainer.style.gap="6rem";
// buttonsContainer.style.background="red";
