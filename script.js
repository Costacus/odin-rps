//getComputeChoice() - return choice of robot as a string
//getHumanChoice() - return choice of human as a string (not case sensitive)
//variables - humanScore, computerScore
//1 game -> 5 rounds
//playRound(humanChoice: string, computerChoice: string) - announces round winner, incrementes/decrements score accordingly
//playGame() - play 5 rounds, keeps track of score and declare game winner. Variables must be declared here

function getComputerChoice()
{
    let choice = Math.random();
    if(choice < 1/3) return "rock";
    if(choice >= 1/3 && choice < 2/3) return "paper";
    if(choice >= 2/3) return "scissor";
}

function getHumanChoice()
{
    return prompt("Enter choice: (rock, paper, scissor)").toLowerCase();   
}

function playRound(computerChoice, humanChoice)
{
    if(computerChoice===humanChoice) 
    {
        console.log("Tie! Both picked " + humanChoice);
        return 0;
    }
    if(computerChoice==="rock")
    {
        if(humanChoice==="paper")
        {
            console.log("You won the round! :) - paper beats rock");
            return 1;
        }
        if(humanChoice==="scissor")
        {
            console.log("You lost the round :( - rock beats paper");
            return -1;
        }
    }
    if(computerChoice==="paper")
    {
        if(humanChoice==="rock")
        {
            console.log("You lost the round :( - paper beats rock");
            return -1;
        }
        if(humanChoice==="scissor")
        {
            console.log("You won the round! :) - scissor beats paper");
            return 1;
        }
    }
    if(computerChoice==="scissor")
    {
        if(humanChoice==="rock")
        {
            console.log("You won the round! :) - rock beats scissor");
            return 1;
        }
        if(humanChoice==="paper")
        {
            console.log("You lost the round :( - scissor beats paper");
            return -1;
        }
    }
}

function playGame()
{
    let humanScore = 0;
    let computerScore = 0;
    for(i=1;i<=5;i++)
    {
        scoreChange = playRound(getComputerChoice(), getHumanChoice());
        if(scoreChange == 1)
            humanScore++;
        else if(scoreChange == -1)
            computerScore++;
    }
    console.log(` ----- FINAL SCORE ----- \nYour score: ${humanScore}\nComputer's score: ${computerScore}\n ----- FINAL SCORE ----- `);
    if(humanScore > computerScore) console.log("You won the game!!!");
    else if (computerScore > humanScore) console.log("You lost the game...");
    else console.log("Draw!!! ");
}

playGame();