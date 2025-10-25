const navigationEntries = window.performance.getEntriesByType('navigation');

if (navigationEntries.length > 0) {
  const navigationType = navigationEntries[0].type;
    if (navigationType === 'reload') {
        var dice1val = Math.ceil(Math.random() * 6);
        var dice2val = Math.ceil(Math.random() * 6);
        var dice1img = "./images/dice" + dice1val + ".png"
        var dice2img = "./images/dice" + dice2val + ".png"
        var winnerText = "";

        if (dice1val > dice2val) {
            winnerText = "🚩 Player 1 Wins!";
        } else if (dice2val > dice1val) {
            winnerText = "Player 2 Wins! 🚩";
        } else {
            winnerText = "It's a Draw!";
        }

        document.querySelector("h1").innerHTML = winnerText;
        document.querySelector(".img1").src = dice1img;
        document.querySelector(".img2").src = dice2img;
    }
}
