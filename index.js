const characters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M",
                    "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z",
                    "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m",
                    "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
                    "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
                    "~", "`", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_",
                    "-", "+", "=", "{", "[", "}", "]", "|", ":", ";", "<", ">", ".",
                    "?", "/" ];

let passwordOne = document.getElementById("password-one")
let passwordTwo = document.getElementById("password-two")
let passwordGenerateBtn = document.getElementById("password-generate-btn")
let lengthInput = document.getElementById("length-input");

function randomNum(){
        return Math.floor(Math.random() * characters.length)
}

function passwordGen(length){
    password = ""
    for(let i=0; i<length; i++){
        password+=characters[randomNum()]
    }
    return password
}

passwordGenerateBtn.addEventListener("click", function(){

    let length = Number(lengthInput.value)

    if (Number.isNaN(length) || length < 4) length = 4;
    if (length > 30) length = 30;

    passwordOne.textContent = passwordGen(length)
    passwordTwo.textContent = passwordGen(length)
})


