
let userName; 
let hour = new Date().getHours(); 
let eventButton = document.getElementById("btn"); 
let greeting = document.getElementById("greet"); 

function greetUser() {
    if (hour <= 4 || hour >= 21){
        greeting.textContent = "Good Night, " + userName + "!"; 
    }
    else if (hour >= 17){
        greeting.textContent = "Good Evening, " + userName + "!"; 
    }
    else if (hour >= 12){
        greeting.textContent = "Good Afternoon, " + userName + "!"; 
    }
    else{
        greeting.textContent = "Good Morning, " + userName + "!"; 
    }
}
eventButton.onclick = function() { 
	eventButton.textContent = "Change your name"; 
    userName = prompt("Please enter your name:") || "my friend"; 
    greetUser(); 
};
