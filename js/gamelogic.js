let midnight = (new Date().setHours(24, 0, 0, 0) - Date.now()) / 1000;

let entities = [];
let correct;

let txtGuess = document.getElementById("txtGuess");
let lblGuess = document.getElementById("lblGuess");
let lblAlert = document.getElementById("lblAlert");

let guessContainer = document.getElementById("gridContainer");

let guessedNames = [];
let guesscounter = 0;

let emojiResults = "";
let resultTable = [];
let won = false;

let wins = Number(getCookie("totalWins")) || 0;
let losses = Number(getCookie("totalLosses")) || 0;
let hasFinished = getCookie("hasFinished") === "true";

initGame();

async function initGame() {
    await loadEntities();

    let len = entities.length - 1;
    let todaysIndex = getRandomInt(0, len);

    if (todaysIndex === getYesterday(0, len)) { //possible??? method of not having the same entity twice in a day?? unfortunately it kinda falls flat as it can have the same entity the day right after so IDK
        let add = 1;
        let newIndex;
        let yesterdayIndex = getYesterday(0, len);

        do {
            newIndex = getNextYears(0, len, add);
            add++;
        } while (newIndex === yesterdayIndex);

        todaysIndex = newIndex;
    }

    correct = entities[todaysIndex];

    setVolumes();
    checkGameCookies();
}

async function loadEntities() {
    const response = await fetch("js/entities.json");
    if (!response.ok) throw new Error("failed to load the JSON file :( | " + response.status);

    entities = await response.json();

    autocomplete(document.getElementById("txtGuess"), entities);
}

function checkGameCookies() {
    let today = new Date().toDateString();
    if (getCookie("gameDay") !== today) {
        ["gameStarted", "guessedNames", "hasFinished"].forEach(n => setCookie(n, "", 0));
        setCookie("gameDay", today, midnight);
    }

    if (getCookie("gameStarted") == "true") {
        startGame();

        let IDK = getCookie("guessedNames");
        if (IDK) {
            let names = IDK.split(',');
            names.forEach(name => makeGuess(name));
        }
    }
}

function startGame() {
    document.getElementById("gameContainer").classList.remove("hidden");
    document.getElementById("mainContainer").classList.add("hidden");

    setCookie("gameStarted", true, midnight);

    if (window.ambienceSound && !window.ambienceSound.playing())
        window.ambienceSound.play();
}


function makeGuess(override) {
    let guess = override ? override : txtGuess.value.trim();
    let match = entities.find(x => x.name.toLowerCase() === guess.toLowerCase());

    if (guesscounter >= 5 || won) {
        lblAlert.textContent = "No more guesses!";
        lblAlert.classList.add("show");
        return;
    }

    if (!match) {
        lblAlert.textContent = "Invalid guess!";
        lblAlert.classList.add("show");
        return;
    }

    if (guessedNames.includes(match.name)) {
        lblAlert.textContent = "Repeated guess!";
        lblAlert.classList.add("show");
        return;
    }

    txtGuess.value = "";

    lblAlert.classList.remove("show");

    guesscounter++;
    acceptGuess(match);

    if (guesscounter == 5 || won) {
        setTimeout(endSequence, hasFinished ? 0 : 2500);
    }
}

function randomGuess() {
    let i = Math.floor(Math.random() * entities.length)

    do {
        i = Math.floor(Math.random() * entities.length);
    } while (guessedNames.find(x => x === entities[i].name))

    makeGuess(entities[i].name);
}

function acceptGuess(match) {
    guessedNames.push(match.name);
    lblGuess.textContent = `Guess ${guesscounter}/5`;

    setCookie("guessedNames", guessedNames.toString(), midnight);

    let check = []; //0 is floor | 1 dmg | 2 upd | 3 iscrux | 4 intel | 5 danger | 6 colors   

    //floors
    let c = correct.floors.filter(floor => match.floors.includes(floor)).length;
    if (c === correct.floors.length && c === match.floors.length)
        check.push("match");
    else if (c > 0)
        check.push("partial");
    else
        check.push("miss");


    //dmg
    let dmgref = correct.dmg === "Instant Death" ? 999 : correct.dmg;
    let dmg = match.dmg === "Instant Death" ? 999 : match.dmg;

    if (dmg == dmgref)
        check.push("match");
    else if (Math.abs(dmg - dmgref) <= 15)
        check.push("partial");
    else
        check.push("miss");


    //updates
    let updates = "Release, Hotel+ Update, April Fools 2023 (Super Hard Mode), Modifiers Update, The HUNT: First Edition, April Fools 2024 (Retro Mode), The Mines Update, The Content Update, The Great Outdoors, Trick or Treat 2025, Cringle's Workshop, Chaos Mode, April Fools 2026 (Rush Mode), The Archives Update, Access Granted Update, The Candy Vault Update";
    let updSplit = updates.split(", ");
    let updInd = updSplit.findIndex(x => x == match.update);

    if (match.update == correct.update)
        check.push("match");
    else if (updInd !== -1 && (updSplit[updInd + 1] == correct.update || updSplit[updInd - 1] == correct.update))
        check.push("partial");
    else
        check.push("miss");


    //iscrux
    if (match.iscrux == correct.iscrux)
        check.push("match");
    else
        check.push("miss");


    //intel
    let intels = "Unknown, Hazard, Mechanical, Low, Mid, High";
    let intelSplit = updates.split(", ");
    let intelInd = intelSplit.findIndex(x => x == match.intel);

    if (match.intel == correct.intel)
        check.push("match");
    else if (updInd !== -1 && (intelSplit[intelInd + 1] == correct.intel || intelSplit[intelInd - 1] == correct.intel))
        check.push("partial");
    else
        check.push("miss");


    //danger
    let dangers = "Unknown, None, Mid, High";
    let dangerSplit = updates.split(", ");
    let dangerInd = dangerSplit.findIndex(x => x == match.danger);

    if (match.danger == correct.danger)
        check.push("match");
    else if (dangerInd !== -1 && (dangerSplit[dangerInd + 1] == correct.danger || dangerSplit[dangerInd - 1] == correct.danger))
        check.push("partial");
    else
        check.push("miss");


    //colors
    let col = correct.colors.filter(color => match.colors.includes(color)).length;
    if (col === correct.colors.length && col === match.colors.length)
        check.push("match");
    else if (col > 0)
        check.push("partial");
    else
        check.push("miss");

    resultTable.push(check);
    if (check.every(x => x == "match")) {
        won = true;
    }


    let matchfloors = match.floors.map(floor => `<span>${floor}</span>`).join("");
    let matchcolors = match.colors.map(color => `<span>${color}</span>`).join("");

    let template =
        `                
                <div class="guess cell entityCell">
                    <img src="${match.url}" alt="${match.name}">
                    <span>${match.name}</span>
                </div>
                <div class="guess cell ${check[0]} floor">
                    <div class="floorContent">${matchfloors}</div>
                </div>
                <div class="guess cell ${check[1]} dmg">${match.dmg}</div>
                <div class="guess cell ${check[2]} update">${match.update}</div>
                <div class="guess cell ${check[3]} iscrux">${match.iscrux}</div>
                <div class="guess cell ${check[4]} intel">${match.intel}</div>
                <div class="guess cell ${check[5]} danger">${match.danger}</div>

                <div class="guess cell ${check[6]} color">
                    <div class="floorContent">${matchcolors}</div>
                </div>
            `

    let div = document.createElement("div");
    div.classList.add("guessRow");
    div.classList.add("gridRow");

    div.innerHTML = template;

    guessContainer.appendChild(div);
}

function endSequence() {
    document.getElementById("gameContainer").classList.add("hidden");
    document.getElementById("endContainer").classList.remove("hidden");

    let correctCell = `
                <img src="${correct.url}" alt="${correct.name}">
                <span>${correct.name}</span>
            `

    document.getElementById("correctCell").innerHTML = correctCell;

    let lblAnswerCounter = document.getElementById("lblAnswerCounter");
    lblAnswerCounter.textContent = `Your answers: ${(guesscounter == 5 && !won) ? "X" : guesscounter}/5`;

    let resultsGrid = document.getElementById("resultsGrid");

    let results = "";
    emojiResults = "";

    for (let i = 0; i < guesscounter; i++) {
        results += `<span class="resultsGridRow">`

        for (let j = 0; j < 7; j++) {
            switch (resultTable[i][j]) {
                case "miss": emojiResults += "🟥"; break;
                case "partial": emojiResults += "🟨"; break;
                case "match": emojiResults += "🟩"; break;
            }

            results += `<span class="resultsCell ${resultTable[i][j]}"></span>`
        }

        results += `</span>`;
        if (i != guesscounter - 1)
            emojiResults += "\n";
    }

    resultsGrid.innerHTML = results;

    if (!hasFinished) {
        if (won)
            wins++;
        else
            losses++;
    }

    document.getElementById("lblWinResult").textContent = won ? "You won!" : "You lost!";
    document.getElementById("lblTotalWins").textContent = "Total wins: " + wins;
    document.getElementById("lblWinrate").textContent = `Winrate: ${((100 * wins / (wins + losses)).toFixed(2))}` + "%";

    let windialog = [
        "ayyy you did it <br> good job bruh",
        "congrats bruh <br> you got it",
        "good job gang <br> i'd give you a peppy mint, if i had one",
        "waow good work",
        "nice one bruh"
    ]

    let losedialog = [
        "nah bruh you'll get it next time",
        "bruh wat the flip",
        "oh nah boi you messed up",
        "get outta here bruh"
    ]

    let randomdialog = Math.floor(Math.random() * (won ? windialog.length : losedialog.length));
    let dialogue = won ? windialog[randomdialog] : losedialog[randomdialog];
    document.getElementById("lblCringleDialogue").innerHTML = dialogue;

    if (!hasFinished)
        playSfx(sfxWin);

    setCookie("totalWins", wins);
    setCookie("totalLosses", losses);
    setCookie("hasFinished", true, midnight);
}

function copyResults() {
    let blorb =
        `DOORdle ${new Date().toLocaleDateString()}\n\n${(guesscounter == 5 && !won) ? "X" : guesscounter}/5\n\n${emojiResults}\n\nhttps://doordle-game.github.io/doordle/`;

    navigator.clipboard.writeText(blorb);

    document.getElementById("iconShare").src = "assets/images/iconCheck.png";
    document.getElementById("lblShare").textContent = "COPIED";

    setTimeout(resetShareBtn, 3000);
}

function resetShareBtn() {
    document.getElementById("iconShare").src = "assets/images/iconShare.png";
    document.getElementById("lblShare").textContent = "SHARE";
}

function showGuesses() {
    document.getElementById("gameContainer").classList.toggle("hidden");
    document.querySelectorAll(".btnGuess").forEach(btn => btn.disabled = true);
    txtGuess.disabled = true;
}
