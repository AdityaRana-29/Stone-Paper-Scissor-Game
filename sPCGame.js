let userscore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");

const playGame = () =>{
    console.log("userChoice =", userChoice);
}

const genCompChoice = () => {
    const options = ["rock","paper","scissor"];
    const randInd = Math.floor(Math.random() * 3);
    return options[randInd];
}


choices.forEach((choice) => {
    choice.addEventListner("click", () => {
        const userChoice = choice.getAttribute("id");
        console.log("choices was clicked", userChoice);
        playGame(userChoice);
    });
});

