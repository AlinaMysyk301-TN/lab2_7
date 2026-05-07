// ЗАВДАННЯ 1
function displayCurrentTime() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: '2-digit' };
    const time = now.toLocaleTimeString('uk-UA');
    const date = now.toLocaleDateString('uk-UA', options);
    console.log(`${time}, ${date}`);
}

displayCurrentTime(); // Виклик відразу при завантаженні сторінки

// ЗАВДАННЯ 2
function playGuessNumber() {
    let playAgain = true;
    while (playAgain) {
        const targetNumber = Math.floor(Math.random() * 51);
        let attempts = 0;
        let guessed = false;
        alert("Я загадав число від 0 до 50.");

        while (!guessed) {
            const input = prompt("Введіть ваше число:");
            if (input === null) return; 

            let userGuess = parseInt(input);
            attempts++;
            const diff = Math.abs(targetNumber - userGuess);
            let logStatus = "не вірно";

            if (userGuess === targetNumber) {
                guessed = true;
                logStatus = "вірно";
                alert(`За ${attempts} спроб ви вгадали число ${targetNumber}`);
            } else {
                let hint = diff > 20 ? "холодно" : diff > 10 ? "тепло" : "гаряче";
                alert(hint);
            }

            const now = new Date();
            const timestamp = now.toLocaleString('uk-UA').replace(',', '');
            console.log(`${timestamp} Спроба ${attempts}: число ${userGuess} – ${logStatus}`);
        }
        playAgain = confirm("Бажаєте зіграти ще раз?");
    }
}