const inputField = document.getElementById('userInput');
const button = document.getElementById('displayButton');
const resultParagraph = document.getElementById('displayText');

button.addEventListener('click', function() {
    const message = inputField.value;
    if (message.trim() !== "") {
        resultParagraph.textContent = "თქვენ ჩაწერეთ: " + message;
        
        inputField.value = ""; 
    } else {
        alert("გთხოვთ, ჯერ შეიყვანოთ ტექსტი!");
    }
});