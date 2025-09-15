//generates the integer from 0-100
const randomnum=Math.floor(Math.random()*101) +1;


function checkguess(){
    const guess =Number(document.getElementById("guessinput").value);
    const result =document.getElementById("result");

    if(guess>randomnum){
        result.textContent="Too high!";
    }
    else if (guess<randomnum){

        result.textContent="Too low";
    }
    else {
        result.textContent="Congratulations,You won!!";
    }
}

