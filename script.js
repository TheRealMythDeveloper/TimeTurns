/*const toolUpgrade = [  
    hands,  
    hoe,
    leafblower,
    rake,
    mulcher,
    fertalizer,
    leafTrimmer
];*/

const plantingScreen = document.getElementById("plantingScreen");
const plantingButton = document.getElementById("plantButton");
const plantingAnimation = document.getElementById("plantingAnimation");
const seedDrop = document.getElementById("seedDrop");
const soildBurst = document.getElementById("soilBurst");
const plantedSeed = document.getElementById("plantedSeed");
const waterButton = document.getElementById("waterButton");
const encourageButton = document.getElementById("encourageButton");

let treePlanted = localStorage.getItem("treePlantedAt");
const wateringStatus = document.getElementById("wateringStatus");
const wateringCooldown = document.getElementById("wateringCooldown");
const growthTicker = document.getElementById("growthTicker");
const treeArea = document.getElementById("treeArea");
const WATER_COOLDOWN = 24*60*60*1000;


let waterInterval = null;
let lastWateredAt = Number(localStorage.getItem("lastWateredAt")) || 0;
let growthPoints = Number(localStorage.getItem("growthPoints")) || 0;
const wateringCursor = document.getElementById("wateringCursor");
let wateringMode = false;
let lastMouseX = null;
let lastShakeDirection = 0;
let shakeAmount = 0;

function checkTree() {
    if (!treePlanted) {
        plantingScreen.style.display = "flex";
        plantedSeed.style.display = "none";

    } else {
        plantedSeed.style.display = "block";
    }
}
function plantTree() {
    
    treePlanted = Date.now();
    localStorage.setItem("treePlantedAt", treePlanted);
    plantingScreen.style.display = "none";
    plantingAnimation.style.display = "block";

    seedDrop.classList.add("throwing");
    setTimeout(() => {
plantingAnimation.style.display = "none";

seedDrop.classList.remove("throwing");
soilBurst.classList.remove("burst");
plantedSeed.style.display = "block";
setTimeout(() => {
    soildBurst.classList.add("burst");
}, 1050);
    }, 1600);
}
plantingButton.addEventListener("click", plantTree);
checkTree();
function checkTime() {
    
let time = document.getElementById("currentTime"); 
 let now = new Date();
 let currentTime  = now.getHours() + ':' + String(now.getMinutes()).padStart(2,'0');

 time.innerHTML = currentTime; 
 setTimeout(checkTime, 1000);
} 

checkTime();     
 
let hour = new Date().getHours();

if (hour >= 5 && hour < 8) {
    timeOfDay = "Dawn";
} 
else if (hour >= 8 && hour < 17) { 
    timeOfDay = "Day"; 
}
else if (hour >= 17 && hour < 20) {
    timeOfDay = "Dusk";
}
else { 
    timeOfDay = "Night"; 
}


 
 function waterTree() {
    if (!localStorage.getItem("treePlantedAt")) {
    wateringStatus.textContent = "Plant your tree first!";
    return false;
}
    let now = Date.now();

    if (now - lastWateredAt < WATER_COOLDOWN) {
        return false;
    }
lastWateredAt = now;
growthPoints++;

localStorage.setItem("lastWateredAt", lastWateredAt);
localStorage.setItem("growthPoints", growthPoints);
updateWateringUI();
return true;
 }
function createWaterDrops(x, y) {
    for (let i = 0; i < 12; i++) {
        let drop = document.createElement("span");
drop.className = "water-drop";
       drop.style.left = (x + 15) + "px";
      drop.style.top = (y + 15) + "px";
        drop.style.setProperty("--drift", (Math.random() * 100 - 50) + "px");
        drop.style.animationDelay = (Math.random() * 0.2) + "s";
        document.body.appendChild(drop);
        setTimeout(() => {
            drop.remove();
        }, 1000);
    }
}
 function updateWateringUI() {
    if (!localStorage.getItem("treePlantedAt")) {
    waterButton.disabled = true;
    wateringStatus.textContent = "Plant your tree first!";
    wateringCooldown.textContent = "No tree planted";
    growthTicker.textContent = "Growth Points: 0";
    return;
}
    let now = Date.now();

    let timeRemaining = WATER_COOLDOWN - (now - lastWateredAt);
    growthTicker.textContent = "Growth Points:" + growthPoints;

    if (timeRemaining > 0) {
        waterButton.disabled = true;
        wateringStatus.textContent = "Your tree has been watered!"

        let hours = Math.floor(timeRemaining /3600000);
        let minutes = Math.floor((timeRemaining % 3600000)/60000);
        let seconds = Math.floor((timeRemaining % 60000)/1000);
        wateringCooldown.textContent = `Next watering in ${hours}h ${minutes}m ${seconds}s`;
            growTree();  

    } else {
        waterButton.disabled = false;
wateringStatus.textContent = wateringMode
    ? "Watering can equipped!"
    : "Your tree needs some water!";
            wateringCooldown.textContent = "Watering Available!"

    }  

 }

 updateWateringUI();
 setInterval(updateWateringUI, 1000);
function userVisit() {
    let userVisits = 0;

    if (userVisits === 1) {
// Opening dialouge for the user to water or whatever.
    } else if (userVisits === 2) {
        //only after a close open tab is a log counted.
        //For this one.. hmm.. um.. the tree happy?  

    } else if (userVisits === 3) {
        
        // tree leaf or something.. 
    }else if (userVisits === 4) {
// I have no clue, we will see. Time will need to pass.
    }
}

function leafClean() {
    // This is where I want to add the leaf cleaning part.
}

 



function growTree() {
    let OGTree = document.getElementById("plantedSeed");
    let sprout = document.getElementById("sprout");
    let SapTree = document.getElementById("treeTwo");
    let bigTree = document.getElementById("treeThree");
    let Oak = document.getElementById("treeFour");

    let stages = [OGTree, sprout, SapTree, bigTree, Oak];

    stages.forEach(tree => {
        if (tree) tree.style.display = "none";
    });

    let currentTree;

    if (growthPoints >= 50) {
        currentTree = Oak;
    } else if (growthPoints >= 27) {
        currentTree = bigTree;
    } else if (growthPoints >= 15) {
        currentTree = SapTree;
    } else if (growthPoints >= 7) {
        currentTree = sprout;
    } else {
        currentTree = OGTree;
    }

    if (currentTree) {
        currentTree.style.display = "block";
    } else {
        console.error("Missing tree growth stage for", growthPoints);
    }
}
growTree();
function toggleWatering() { 
    if (!localStorage.getItem("treePlantedAt")) return;

    if (Date.now() - lastWateredAt < WATER_COOLDOWN) {
        wateringStatus.textContent = "Your tree has already been watered!";
         return; 
    }
        wateringMode = !wateringMode;

 if (wateringMode) {
    console.log("watering");
        document.body.classList.add("watering");
                wateringCursor.style.display = "block";

        wateringStatus.textContent = "Watering can equipped!";
        
    } else {
        document.body.classList.remove("watering");
        console.log("wateringno");
                wateringCursor.style.display = "none";

        wateringStatus.textContent = "Watering can put away.";
    }
} 
waterButton.addEventListener("click", toggleWatering);
 
let lastMouseY = 0;


document.addEventListener("mousemove", function(event) {
    if (!wateringMode) return;

    const rect = treeArea.getBoundingClientRect();
    const treeCenterX = rect.left + rect.width / 2;

    const overTree =
        Math.abs(event.clientX - treeCenterX) < 180 &&
        event.clientY >= rect.top - 100 &&
        event.clientY <= rect.bottom + 50;

    if (!overTree) {
        lastMouseX = null;
        lastShakeDirection = 0;
        shakeAmount = 0;
        wateringStatus.textContent = "Shake over your tree!";
        return;
    }

    if (lastMouseX === null) {
        lastMouseX = event.clientX;
        wateringStatus.textContent = "Shake to water!";
        return;
    }

    let movement = event.clientX - lastMouseX;
    lastMouseX = event.clientX;

    if (Math.abs(movement) < 5) return;

    let direction = Math.sign(movement);
 
    if (lastShakeDirection !== 0 && direction !== lastShakeDirection) {
        shakeAmount += Math.abs(movement);
    }

    lastShakeDirection = direction;

    wateringStatus.textContent =
        "Watering... " + Math.min(Math.floor(shakeAmount), 40) + "/40";

    if (shakeAmount >= 45) {
        if (waterTree()) {
            createWaterDrops(
                rect.left + rect.width / 2,
                rect.top + rect.height / 2
            );

            wateringMode = false;
            shakeAmount = 0;
            lastMouseX = null;

            document.body.classList.remove("watering");
            wateringCursor.style.display = "none";
        }
    }
});
document.addEventListener("mousemove", function(event) {
    if (!wateringMode) return;

    wateringCursor.style.display = "block";
    wateringCursor.style.left = event.clientX + "px";
    wateringCursor.style.top = event.clientY + "px";
});
document.addEventListener("mousedown", function() {
    if (!wateringMode) return;
    wateringCursor.classList.add("pouring");
    waterInterval = setInterval(() => {
       let x = parseFloat(wateringCursor.style.left) + 15;
       let y= parseFloat(wateringCursor.style.top) + 35;
       createWaterDrops(x,y); 
    }, 180);
});

document.addEventListener("mouseup", function() {
    wateringCursor.classList.remove("pouring");
    clearInterval(waterInterval);
});

window.addEventListener("blur", function() {
    wateringCursor.classList.remove("pouring");
    clearInterval(waterInterval);
});
let encouragePanel = document.getElementById("encourageScreen");

let encourageSend = document.getElementById("encourageSend");

function encourageTree() {
let encouragePanel = document.getElementById("encourageScreen");
encouragePanel.style.display = "flex";
let encourageSend = document.getElementById("encourageSend");
}


function hugATree() {
let encouragePanel = document.getElementById("encourageScreen");

let encourageSend = document.getElementById("encourageSend");
encouragePanel.style.display = "none";
document.getElementById('encourageText').value='';
}

encourageSend.addEventListener("click", hugATree);
encourageButton.addEventListener("click", encourageTree);

const backgroundMusic = document.getElementById("backgroundMusic");

backgroundMusic.volume = 0.10;

backgroundMusic.play().catch(() => {
    document.addEventListener("click", function() {
        backgroundMusic.play();
    }, { once: true });
});


const windEffects = document.getElementById("windEffects");

function createWind() {
    const stake = document.createElement("div");
    stake.className = "wind-streak";
stake.style.left = Math.random() * 85 + "%";
stake.style.top = Math.random() * 85 + "%";

    windEffects.appendChild(stake);

    setTimeout(() => stake.remove(), 4500);
}

function createLeaf() {
    const leaf = document.createElement("div");
    leaf.className = "wind-leaf";
    leaf.textContent = ["🍃", "🍂"][Math.floor(Math.random() * 2)];

    leaf.style.top = Math.random() * 75 + "%";
    leaf.style.left = "-30px";

    windEffects.appendChild(leaf);

    setTimeout(() => leaf.remove(), 9000);
}

function windLoop() {
    if (Math.random() < 0.65) createWind();
    if (Math.random() < 0.25) createLeaf();

    setTimeout(windLoop, 1500 + Math.random() * 2500);
}

windLoop();