// Level contents imported from separate JS file

let canvas;
let context;
let xhttp;
let request;

let framerate = 30;
let fpsInterval = 1000 / framerate;
let then = Date.now();

// Bonus points when winning game
let minBonus = 500;
let maxBonus = 1000;
let potionScore = 500;

// Game originally designed with 60fps in mind, but this handle cases where framerate is altered
let deltatime;

// Value for how many frames to wait until animation is updated. Changes based on player speed.
let delayValue;

// Player object
let player = {
    x: 0,
    y: 0,
    size: entitySize,
    frameX: 0,
    frameY: 0,
    frameDelay: 0, // Counter that increments until a set number and it is set back to 0. Used for animation to slow it down.
    xspeed: 0,
    yspeed: 0,
    acceleration: 0.15,
    deceleration: 0.8,
    topSpeed: 0,
    walkingSpeed: 0.8,
    runningSpeed: 1.2,
    minimumSpeed: 0.05,
    score: 0,
    hasPotion: false // true when potion is collected on final floor
}

// Sprite objects
let tileMap = new Image();
let playerImage = new Image();
let humanImage = new Image();
let collectableImage = new Image();

/*
Sound effect implementation adapted from JavaSpring.net
https://www.javaspring.net/blog/sound-effects-in-javascript-html5/
*/

// Coin Pickup SFX [2] by SoundDesignForYou -- https://freesound.org/s/646672/ -- License: Creative Commons 0
let collectSound = new Audio();

// whoosh_short_mid by DJT4NN3R -- https://freesound.org/s/449996/ -- License: Creative Commons 0
let levelTransitionSound = new Audio();

// Potion Bubbles by magnuswaker -- https://freesound.org/s/540074/ -- License: Creative Commons 0
let potionCollect = new Audio();

// Hey! - Retro, Lo-Fi.wav by 8bitmyketison -- https://freesound.org/s/699929/ -- License: Creative Commons 0
let playerSpotted = new Audio();

// Music by BentoMusic from Pixabay (https://pixabay.com/music/crime-scene-evil-sneaky-theft-comical-style-music-391928/)
let music = new Audio();
music.loop = true; // Music loops
music.volume = 0.3; // Music volume lowered


// Controls
let moveUp = false;
let moveDown = false;
let moveLeft = false;
let moveRight = false;
let run = false;
let invincible = false;

// Calculating time taken to beat game for bonus points
let starttime = Date.now() // Set when game begins
let endtime; // Will be set when game ends
let bonusPoints; // Bonus points added to score based on time to beat game

document.addEventListener("DOMContentLoaded", init, false);

function init() {

    canvas = document.querySelector("canvas");
    context = canvas.getContext("2d");

    window.addEventListener("keydown", activate, false);
    window.addEventListener("keyup", deactivate, false);

    // Removes blurring of player and human sprites when they are moving around
    context.imageSmoothingEnabled = false;

    // Sets player position to starting point of the starting floor. +20 aligns it in the middle of the square.
    player.x = floors[floorIndex][3].x + 20;
    player.y = floors[floorIndex][3].y + 20;

    // Appending shared default values to all human and collectable objects
    for (let floor of floors) {
        for (let h of floor[1]) {
            h.size = entitySize;
            h.x = h.patrolPoints[0][0];
            h.y = h.patrolPoints[0][1];
            h.prevX = 0;
            h.prevY = 0;
            h.frameX = 0;
            h.frameY = 0;
            h.frameDelay = 0; // Counter that increments until a set number and it is set back to 0. Used for animation to slow it down.
            h.currentPatrolIndex = 0;
            h.state = 'patrol';
            h.chaseRange = h.patrolRange * (5/4);
            h.directionBuffer = 0;
            h.shoutedHey = false;
        }
        for (let c of floor[2]) {
            c.size = entitySize;
            c.isCollected = false;
        }
    }

    load_assets([
        { "var": tileMap, "url": "static/sprites/tilemap.png" },
        { "var": playerImage, "url": "static/sprites/player.png" },
        { "var": humanImage, "url": "static/sprites/human.png" },
        { "var": collectableImage, "url": "static/sprites/chest.png" },
        { "var": collectSound, "url": "static/sounds/646672__sounddesignforyou__coin-pickup-sfx-2.mp3" },
        { "var": levelTransitionSound, "url": "static/sounds/449996__djt4nn3r__whoosh_short_mid.mp3" },
        { "var": potionCollect, "url": "static/sounds/540074__magnuswaker__potion-bubbles.mp3" },
        { "var": playerSpotted, "url": "static/sounds/699929__8bitmyketison__hey-retro-lo-fi.mp3" },
        { "var": music, "url": "static/sounds/bentomusic-evil-sneaky-theft-comical-style-music-391928.mp3" }], draw);

    music.play();
}

// Handles drawing logic and updates player movement
function draw() {

    request = window.requestAnimationFrame(draw);

    let now = Date.now();
    let elapsed = now - then;

    if (elapsed < fpsInterval) {
        return;
    }
    then = now - (elapsed % fpsInterval);
    deltatime = elapsed / (1000 / 60);

    // Handles movement in game
    playerMovement();
    humanMovement();

    // Clears canvas before draw functions are called
    context.clearRect(0, 0, canvas.width, canvas.height);

    // Calls draw functions
    drawMap(floors[floorIndex][0]);
    drawStartAndEnd();
    drawLoot();
    drawHumans();
    drawHUD();
    drawPlayer(); // Player's head still viewable over HUD

    // Handles collision events in game
    collisionEvents();
}


// Draw functions

// Draws the level map. Map attribute is the layout loaded. Based on contents of tilemap.png
function drawMap(map) {

    for (let rowIndex = 0; rowIndex < map.length; rowIndex++) { // for each row of the map

        for (let colIndex = 0; colIndex < map[rowIndex].length; colIndex++) { // for each number in the row

            let tileIndex = map[rowIndex][colIndex] // 0 for floor, 1 for wall

            context.drawImage(tileMap, tileIndex * tileSize, 0, tileSize, tileSize, colIndex * tileSize, rowIndex * tileSize, tileSize, tileSize);
        }
    }
}

// Draws both start and end tiles
function drawStartAndEnd() {

    // Draws start tile
    if (floorIndex === 0) { // loads start point tile
        context.drawImage(tileMap, tileSize * 3, tileSize * 1, tileSize, tileSize, floors[floorIndex][3].x, floors[floorIndex][3].y, floors[floorIndex][3].size, floors[floorIndex][3].size);
    } else { // loads top spiral tile
        context.drawImage(tileMap, tileSize * 1, tileSize * 1, tileSize, tileSize, floors[floorIndex][3].x, floors[floorIndex][3].y, floors[floorIndex][3].size, floors[floorIndex][3].size);
    }

    // Draws end tile
    if (floorIndex === floors.length - 1) {
        if (player.hasPotion) {
            context.drawImage(tileMap, tileSize * 3, tileSize * 0, tileSize, tileSize, floors[floorIndex][4].x, floors[floorIndex][4].y, floors[floorIndex][4].size, floors[floorIndex][4].size);
        } else {
            context.drawImage(tileMap, tileSize * 2, tileSize * 0, tileSize, tileSize, floors[floorIndex][4].x, floors[floorIndex][4].y, floors[floorIndex][4].size, floors[floorIndex][4].size);

        }
    } else {
        context.drawImage(tileMap, tileSize * 2, tileSize * 1, tileSize, tileSize, floors[floorIndex][4].x, floors[floorIndex][4].y, floors[floorIndex][4].size, floors[floorIndex][4].size);
    }
}

// Draws the player. Handles player sprites and animations
function drawPlayer() {

    context.fillStyle = "red";

    context.fillRect(player.x + 3, player.y + 1, 2, 2);

    // Texture and animation for player. Sprite offset aligns image over the red square, which marks the player's centre and is there in the case the sprite fails to load
    context.drawImage(playerImage, player.frameX * 14, (player.frameY * 14) + 1, 14, 13, player.x - 3, player.y - 5, 14, 13);

    // Increments the player's frame delay only if the player is moving and is reset to 0 if the player stops moving.
    if (player.xspeed !== 0 || player.yspeed !== 0) {
        player.frameDelay += 1;
    } else {
        player.frameX = 0;
    }

    // Player's animation increases in speed when speed is high
    if (player.xspeed >= 1 || player.yspeed >= 1) {
        delayValue = 4;
    } else {
        delayValue = 6;
    }

    // Player's animation updates once it's frameDelay value reaches or surpasses the value of the delay value
    if (player.frameDelay >= delayValue * (framerate / 60)) {
        player.frameX = (player.frameX + 1) % 4;
        player.frameDelay = 0;
    }

    // Calculating direction
    if (player.yspeed < 0) { player.frameY = 2; }
    else if (player.yspeed > 0) { player.frameY = 0; }
    if (player.xspeed < 0) { player.frameY = 3; }
    else if (player.xspeed > 0) { player.frameY = 1; }

}

// Draws the humans. Handle sprites, animations, and patrol vision cone
function drawHumans() {

    context.fillStyle = "yellow";

    for (let h of floors[floorIndex][1]) {

        context.fillRect(h.x + 3, h.y + 3, 2, 2);

        // Sprite offset aligns image over the yellow square, which marks the human's centre and is there in the case the sprite fails to load
        context.drawImage(humanImage, h.frameX * 14, (h.frameY * 14) + 1, 14, 13, h.x - 3, h.y, 14, 13);

        // Handles movement animation
        h.frameDelay += 1;
        if (h.frameDelay >= 6 * (framerate / 60)) {
            h.frameX = (h.frameX + 1) % 4;
            h.frameDelay = 0;
        }

        // Calculating direction
        let dx = h.x - h.prevX;
        let dy = h.y - h.prevY;

        if (dx !== 0 || dy !== 0) {

            // Vertical movement
            if (Math.abs(dy) > Math.abs(dx)) {
                if (dy > 0) { h.frameY = 0 }
                else { h.frameY = 2 };
            }

            // Horizontal movement
            else {
                if (dx > 0) { h.frameY = 1 }
                else { h.frameY = 3 };
            }
        }

        // Draw vision cone for humans
        if (h.state === 'patrol') {
            let target = h.patrolPoints[h.currentPatrolIndex];
            let facingAngle = Math.atan2(target[1] - h.y, target[0] - h.x);
            let viewRange = Math.PI / 4;

            // Calculates centre of human
            let humanCentreX = h.x + h.size / 2;
            let humanCentreY = h.y + h.size / 2;

            // Draws human's vision cone
            context.beginPath();
            context.moveTo(humanCentreX, humanCentreY);
            context.arc(humanCentreX, humanCentreY, h.patrolRange, facingAngle - viewRange, facingAngle + viewRange);
            context.lineTo(humanCentreX, humanCentreY);
            context.fillStyle = "rgba(255,255,0,0.4)";
            context.fill();
        }
    }
}

// Draws the chests
function drawLoot() {
    context.fillStyle = "green";
    for (let c of floors[floorIndex][2]) {
        if (c.isCollected === false) {
            context.fillRect(c.x, c.y, c.size, c.size);
            context.drawImage(collectableImage, c.x - 2, c.y - 4, 12, 12);
        }
    }
}

// Draws the HUD in the game to display the floor number and the player's score
function drawHUD() {
    context.fillStyle = "#181818";
    context.fillRect(0, 0, canvas.width, tileSize);
    context.fillStyle = "#eaeaea";
    context.font = "12px Arial";
    context.fillText("Floor: " + String(floorIndex) + " Score: " + String(player.score), 2, 12);
}


// Collision functions

// Handles all collision events in the game
function collisionEvents() {

    // Game ends if player and humans collide
    for (let h of floors[floorIndex][1]) {
        if (isColliding(player, h) && !invincible) {
            stop("Caught!");
            return;
        }
    }

    // Collectable is cleared from screen and player's points increases when they collide.
    for (let c of floors[floorIndex][2]) {
        if (isColliding(player, c) && c.isCollected === false) {
            c.isCollected = true;
            player.score += c.scoreValue;
            collectSound.currentTime = 0;
            collectSound.play();
        }
    }

    // Next level loads
    if (player.hasPotion === false) {
        if (isColliding(player, floors[floorIndex][4]) && floorIndex != floors.length - 1) {

            floorIndex += 1;
            levelTransitionSound.play();

        } // Player collects potion
        else if (isColliding(player, floors[floorIndex][4]) && floorIndex === floors.length - 1) {

            player.hasPotion = true;
            player.score += potionScore;
            potionCollect.play();

        };
    } // Previous level loads
    else {
        if (isColliding(player, floors[floorIndex][3]) && floorIndex > 0) {

            floorIndex -= 1;
            resetPositions(floors[floorIndex]); // Resets enemy positions
            levelTransitionSound.play();

        } // Player has potion and reaches the starting point of the game, player wins the game
        else if (isColliding(player, floors[floorIndex][3]) && floorIndex === 0) {
            stop("You Win!");
        }
    }
}

// Checks if entity has collided with a wall
function collidesWithWall(obj, map) {
    let top = Math.floor(obj.y / tileSize);
    let bottom = Math.floor((obj.y + obj.size) / tileSize);
    let left = Math.floor(obj.x / tileSize);
    let right = Math.floor((obj.x + obj.size) / tileSize);

    return map[top][left] === 1 || map[top][right] === 1 ||
        map[bottom][left] === 1 || map[bottom][right] === 1;
}

// Checks if two objects are colliding with one another
function isColliding(obj1, obj2) {
    if (obj1.x + obj1.size < obj2.x ||
        obj2.x + obj2.size < obj1.x ||
        obj1.y > obj2.y + obj2.size ||
        obj2.y > obj1.y + obj1.size) {
        return false;
    } else {
        return true;
    }
}

// Creates a cone shaped viewing area in front of human to track down player from
function canSeePlayer(h, dx, dy, target) {

    // Human's facing angle
    let facingX = target[0] - (h.x + h.size / 2);
    let facingY = target[1] - (h.y + h.size / 2);
    let facingAngle = Math.atan2(facingY, facingX);

    // Player's facing angle
    let playerAngle = Math.atan2(dy, dx);

    // Subtracting both angles to find difference in angle
    let angleDifference = facingAngle - playerAngle;

    // Wrap to -pi and +pi when over 360 degrees
    while (angleDifference > Math.PI) {
        angleDifference -= 2 * Math.PI;
    }
    while (angleDifference < -Math.PI) {
        angleDifference += 2 * Math.PI;
    }

    // View angle of 90 degrees
    let viewLimit = Math.PI / 4; // 45 left and 45 right

    // If player in cone, return true, else return false
    if (Math.abs(angleDifference) < viewLimit) {
        return true;
    }

    return false;
}

// Checks if line of sight between human and player has a wall in between it
function hasLineOfSight(h, dx, dy, distance, map) {

    let stepSize = 8; // Pixels per raycast step.
    let unitX = dx / distance;
    let unitY = dy / distance;

    // For each step, check if that coordinate is a wall on the map
    for (let i = stepSize; i < distance; i += stepSize) {
        let checkX = Math.floor((h.x + unitX * i) / tileSize);
        let checkY = Math.floor((h.y + unitY * i) / tileSize);

        if (map[checkY][checkX] === 1) {
            return false;
        }
    }
    return true;
}


// Other functions

function activate(event) {
    let key = event.key;
    let usedKeys = ["ArrowUp", "w", "W", "ArrowDown", "s", "S", "ArrowLeft", "a", "A", "ArrowDown", "d", "D", " ", "i", "I", "o", "O"]

    // Checks if the key pressed is in the usedKeys list and prevents default behavior of key i.e. moving up/down the page
    if (usedKeys.includes(event.key)) { event.preventDefault(); }

    if (key === "ArrowUp" || key === "w" || key === "W") { moveUp = true; }
    if (key === "ArrowDown" || key === "s" || key === "S") { moveDown = true; }
    if (key === "ArrowLeft" || key === "a" || key === "A") { moveLeft = true; }
    if (key === "ArrowRight" || key === "d" || key === "D") { moveRight = true; }
    if (key === " ") { run = true; } // Space bar
    if (key === "i" || key === "I") { invincible = true; }
    if (key === "o" || key === "O") { invincible = false; }
}

function deactivate(event) {
    let key = event.key;
    if (key === "ArrowUp" || key === "w" || key === "W") { moveUp = false; }
    if (key === "ArrowDown" || key === "s" || key === "S") { moveDown = false; }
    if (key === "ArrowLeft" || key === "a" || key === "A") { moveLeft = false; }
    if (key === "ArrowRight" || key === "d" || key === "D") { moveRight = false; }
    if (key === " ") { run = false; }
}

function load_assets(assets, callback) {
    let num_assets = assets.length;
    let loaded = function () {
        console.log("loaded");
        num_assets = num_assets - 1;
        if (num_assets === 0) {
            callback();
        }
    }
    for (let asset of assets) {
        let element = asset.var;
        if (element instanceof HTMLImageElement) {
            console.log("img")
            element.addEventListener("load", loaded, false);
        }
        else if (element instanceof HTMLAudioElement) {
            console.log("audio");
            element.addEventListener("canplaythrough", loaded, false);
        }
        element.src = asset.url;
    }
}

// Player movement function
function playerMovement() {

    // Vertical Movement

    // Moving Up
    if (moveUp && player.yspeed > player.topSpeed * -1) {
        player.yspeed -= player.acceleration * deltatime;
    } // Moving Down
    else if (moveDown && player.yspeed < player.topSpeed) {
        player.yspeed += player.acceleration * deltatime;
    } // Not Moving Vertically
    else {
        player.yspeed *= Math.pow(player.deceleration, deltatime);
    }

    // Sets player's vertical speed to 0 if it gets too small.
    if (Math.abs(player.yspeed) < player.minimumSpeed) {
        player.yspeed = 0;
    }

    // Update's player's vertical speed assuming it is not colliding with any wall.
    if (!collidesWithWall({ x: player.x, y: player.y + player.yspeed * deltatime, size: player.size }, floors[floorIndex][0])) {
        player.y += player.yspeed * deltatime;
    }

    // Horizontal Movement

    // Moving left
    if (moveLeft && player.xspeed > player.topSpeed * -1) {
        player.xspeed -= player.acceleration * deltatime;
    } // Moving Right
    else if (moveRight && player.xspeed < player.topSpeed) {
        player.xspeed += player.acceleration * deltatime;
    } // Not Moving Horizontally
    else {
        player.xspeed *= Math.pow(player.deceleration, deltatime);
    }

    // Sets player's horizontal speed to 0 if it gets too small.
    if (Math.abs(player.xspeed) < player.minimumSpeed) {
        player.xspeed = 0;
    }

    // Update's player's horizontal speed assuming it is not colliding with any wall.
    if (!collidesWithWall({ x: player.x + player.xspeed * deltatime, y: player.y, size: player.size }, floors[floorIndex][0])) {
        player.x += player.xspeed * deltatime;
    }

    // Variable is used to reduce player top speed when they move diagonally. 1 is no change. Less than 1 reduces top speed
    let diagonalCost;

    // When player moves diagonally, top speed is capped to root2 / 2, otherwise, it is reset.
    if ((moveUp || moveDown) && (moveLeft || moveRight)) {
        diagonalCost = Math.sqrt(2) / 2;
    } else {
        diagonalCost = 1;
    }

    // Increases player's top speed when run key is pressed
    if (run) {
        player.topSpeed = player.runningSpeed * diagonalCost;
    } else {
        player.topSpeed = player.walkingSpeed * diagonalCost;
    }
}

// Human movement function
function humanMovement() {
    for (let h of floors[floorIndex][1]) {

        // Captures current position before updating later to get direction for animation
        h.prevX = h.x;
        h.prevY = h.y;

        // Target is where human is travelling to, step is the amount of movement made in one frame, chaseMultiplier increases human's movement speed when chasing the player.
        let target = h.patrolPoints[h.currentPatrolIndex];
        let step = h.speed * deltatime;
        let chaseMultiplier;

        // Calculates distance between human and the player
        let differenceX = (player.x + player.size / 2) - (h.x + h.size / 2);
        let differenceY = (player.y + player.size / 2 - 5) - (h.y + h.size / 2); // -5 corrects for player sprite vertical offset
        let distance = Math.sqrt(differenceX * differenceX + differenceY * differenceY);

        // Chase mode
        if ((hasLineOfSight(h, differenceX, differenceY, distance, floors[floorIndex][0])) && ((h.directionBuffer <= 0 && h.state === 'patrol' && distance <= h.patrolRange && canSeePlayer(h, differenceX, differenceY, target)) || (h.state === 'chase' && distance <= h.chaseRange))) {
            h.state = 'chase';
            chaseMultiplier = h.chaseSpeed;
            h.x += (differenceX / distance) * step * chaseMultiplier;
            h.y += (differenceY / distance) * step * chaseMultiplier;

            // Human shouts 'Hey' once when they spot the player
            if (h.shoutedHey === false) {
                playerSpotted.play();
                h.shoutedHey = true;
            }
        }

        // Patrol mode
        else {
            h.state = 'patrol';
            h.shoutedHey = false; // Reset to allow human to shout 'hey' if they spot human again later
            chaseMultiplier = 1;

            // Recalculates distance but for the distance between the human and the next patrol point
            differenceX = target[0] - h.x;
            differenceY = target[1] - h.y;
            distance = Math.sqrt(differenceX * differenceX + differenceY * differenceY);

            // Snaps human to patrol coordinate if it will otherwise overshoot the coordinate
            if (distance <= step) {
                h.x = target[0];
                h.y = target[1];

                // Human's direction buffer is set to avoid being able to chase right after changing direction.
                h.directionBuffer = framerate / 3;

                // Human will now target the next patrol point
                h.currentPatrolIndex = (h.currentPatrolIndex + 1) % h.patrolPoints.length;
            }

            // Default behaviour, approaches currently targeted coordinate
            else {
                h.x += (differenceX / distance) * step;
                h.y += (differenceY / distance) * step;

                // Human's direction buffer is decremented each frame
                if (h.directionBuffer > 0) {
                    h.directionBuffer -= 1;
                }
            }
        }
    }
}

// Resets enemy positions to first patrol point when loading a floor
function resetPositions(floor) {
    for (let h of floor[1]) {
        h.state = 'patrol';
        h.x = h.patrolPoints[0][0];
        h.y = h.patrolPoints[0][1];
        h.currentPatrolIndex = 0;
    }
}

// Stops game running, displays a screen for the game ending and uploads score to server
function stop(text = "Game Over!") {

    window.cancelAnimationFrame(request);
    window.removeEventListener("keydown", activate);
    window.removeEventListener("keyup", deactivate);
    music.pause(); // Music stops when game ends

    // Bonus points are calculated
    endtime = Date.now();
    if (text === "You Win!") {
        bonusPoints = maxBonus - Math.floor((endtime - starttime) / 1000);
        if (bonusPoints < minBonus) {
            bonusPoints = minBonus;
        }
        player.score += bonusPoints;
    }

    // Uploads score server. If signed in, will be stored in database
    let data = new FormData();
    data.append("mode", mode);
    data.append("score", player.score);

    xhttp = new XMLHttpRequest();
    xhttp.addEventListener("readystatechange", handle_response, false);
    xhttp.open("POST", "store_game_data", true);
    xhttp.send(data);

    // Adds a restart button to play again
    let element = document.querySelector("body");
    let new_element = document.createElement("a");
    element.appendChild(new_element);
    new_element.href = "";
    new_element.innerHTML = "Restart";

    // Game over screen
    context.fillStyle = "black";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "white";
    context.font = "20px Arial";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(text + " Score: " + String(player.score), canvas.width / 2, canvas.height / 2);
}

function handle_response() {
    if (xhttp.readyState === 4) {
        if (xhttp.status === 200) {
            if (xhttp.responseText === "success") {
                console.log("Yes");
            }
            else {
                console.log("No");
            }
        }
    }
}