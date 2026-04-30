document.getElementById('actionBtn').addEventListener('click', function() {
    const inputVal = document.getElementById('userInput').value.toLowerCase().trim();
    
    const red = document.getElementById('red-light');
    const yellow = document.getElementById('yellow-light');
    const green = document.getElementById('green-light');
    const msg = document.getElementById('msg');

    console.log("Input received:", inputVal); // Check karne ke liye

    red.classList.remove('active-red');
    yellow.classList.remove('active-yellow');
    green.classList.remove('active-green');
    msg.innerText = "";

    // Logic
    if (inputVal === "red") {
        red.classList.add('active-red');
    } else if (inputVal === "yellow") {
        yellow.classList.add('active-yellow');
    } else if (inputVal === "green") {
        green.classList.add('active-green');
    } else {
        msg.style.color = "orange";
        msg.innerText = "Please type: red, yellow or green";
    }
});