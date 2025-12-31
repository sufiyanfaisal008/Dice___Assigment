function rollDice() {

    let dice1 = ""
    let dice2 = ""

    dice1 = Math.floor(Math.random() * 6) + 1
    dice2 = Math.floor(Math.random() * 6) + 1

    document.getElementById("result").innerHTML = `Dice 1: ${dice1}`;
    document.getElementById("result1").innerHTML = `Dice 2: ${dice2}`;
}