    function play(userChoice){
    var defaulted = ["rock","paper","scissor"]
    var randomIndex = Math.floor(Math.random()*3)
    var computerChoice = defaulted[randomIndex];
    var result = ""
    if(userChoice === computerChoice){
        result = "Draw"
    }else if (
        (userChoice === "scissor" && computerChoice === "paper")||
        (userChoice === "paper" && computerChoice === "rock")||
        (userChoice === "rock" && computerChoice === "scissor")
    ){
      result = "you win"
    }else if (
        (userChoice === "paper" && computerChoice === "scissor")||
        (userChoice === "rock" && computerChoice === "paper")||
        (userChoice === "scissor" && computerChoice === "rock")
    ){
      result = "you Lose"
    }
        document.getElementsByClassName("res")[0].innerHTML = result
        
    }
