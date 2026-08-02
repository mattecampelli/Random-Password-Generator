let firstPassEl = document.getElementById("first-password");
let secondPassEl = document.getElementById("second-password");
let characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];
let correctCharacters = characters

function generate() {
    let passwordOne = ""
    let passwordTwo = ""
    for (let i = 0; i < 15; i++) {
        let randomIndexOne = Math.floor(Math.random() * correctCharacters.length)
        let randomIndexTwo = Math.floor(Math.random() * correctCharacters.length);
        passwordOne += correctCharacters[randomIndexOne];
        passwordTwo += correctCharacters[randomIndexTwo];
    }
    firstPassEl.textContent = passwordOne;
    secondPassEl.textContent = passwordTwo;
}

function noSymbols() {
    correctCharacters = [];
    for (let i = 0; i < characters.length; i++) {
        let c = characters[i];
        if (c >= "A" && c <= "Z" || c >= "a" && c <= "z" || c >= "0" && c <= "9") {
            correctCharacters.push(c);
        }
    }
}

function noNumbers() {
    correctCharacters = [];
    for (let i = 0; i < characters.length; i++) {
        let c = characters[i];
        if (c < "0" || c > "9") {
        correctCharacters.push(c);
        }
    }
}

function copyFirstPass() {
    let passwordOne = firstPassEl.textContent;
    navigator.clipboard.writeText(passwordOne);
    firstPassEl.textContent = "Copied!";
    setTimeout(function() {
        firstPassEl.textContent = passwordOne;
    }, 2000);
}

function copySecondPass() {
    let passwordTwo = secondPassEl.textContent;
    navigator.clipboard.writeText(passwordTwo);
    secondPassEl.textContent = "Copied!";
    setTimeout(function() {
        secondPassEl.textContent = passwordTwo;
    }, 2000);
}


