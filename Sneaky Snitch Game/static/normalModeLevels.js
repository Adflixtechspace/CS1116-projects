// Levels for normal mode of game

const tileSize = 16;
const entitySize = tileSize / 2;
const mode = 'normal';

// Floor 0

let floor0map = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,1,0,0,0,0,1,0,0,0,1,1,1,1,1],
    [1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,1,0,0,0,0,1,0,0,0,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
];

let floor0humans = [
    {  
        speed: 0.65,
        patrolRange: 56,
        chaseSpeed: 1.2,
        patrolPoints: [
            [210,32],
            [210,192]
        ]
    }
];

let floor0collectables = [
    {
        x: tileSize * 8 + 4, // + 4 centres collectable on grid
        y: tileSize * 7 + 4,
        scoreValue: 150
    },
    {
        x: tileSize * 17 + 4,
        y: tileSize * 12 + 4,
        scoreValue: 300
    },
    {
        x: tileSize * 17 + 4,
        y: tileSize * 2 + 4,
        scoreValue: 300
    }
];

// Floor 0's start tile
let floor0start = {
    x: tileSize * 2,
    y: tileSize * 6,
    size: tileSize * 3
}

// Floor 0's end tile
let floor0end = {
    x: tileSize * 17,
    y: tileSize * 7,
    size: tileSize
}


// Floor 1

let floor1map = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,1,1,1,1,1,0,0,1,1,0,0,1,1,1,1,1],
    [1,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1],
    [1,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1],
    [1,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1],
    [1,0,0,0,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1],
    [1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
];

let floor1humans = [
    {
        speed: 0.58,
        patrolRange: 56,
        chaseSpeed: 1.25,
        patrolPoints: [
            [tileSize * 8,tileSize * 12],
            [tileSize * 16,tileSize * 12]
        ]
    },
    {
        speed: 0.5,
        patrolRange: 64,
        chaseSpeed: 1.35,
        patrolPoints: [
            [36,56],
            [66,32],
            [260,32],
            [160,40],
            [150, 116],
            [36, 146]
        ]
    }
];

let floor1collectables = [
    {
        x: tileSize * 2 + 4,
        y: tileSize * 2 + 4,
        scoreValue: 200
    },
    {
        x: tileSize * 17 + 4,
        y: tileSize * 12 + 4,
        scoreValue: 350
    },
    {
        x: tileSize * 17 + 4,
        y: tileSize * 2 + 4,
        scoreValue: 200
    }
];

// Floor 1's start tile
let floor1start = {
    x: tileSize * 17,
    y: tileSize * 7,
    size: tileSize
}

// Floor 1's end tile
let floor1end = {
    x: tileSize * 2,
    y: tileSize * 12,
    size: tileSize
}


// Floor 2

let floor2map = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,0,0,0,0,1,1,1,1,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
];

let floor2humans = [
    {
        speed: 0.55,
        patrolRange: 64,
        chaseSpeed: 1.4,
        patrolPoints: [
            [tileSize * 16, tileSize * 8],
            [tileSize * 4, tileSize * 8]
        ]
    },
    {
        speed: 0.5,
        patrolRange: 64,
        chaseSpeed: 1.35,
        patrolPoints: [
            [tileSize * 13, tileSize * 2],
            [tileSize * 6, tileSize * 2],
            [tileSize * 6, tileSize * 4],
            [tileSize * 13, tileSize * 4]
        ]
    }
];

let floor2collectables = [
    {
        x: tileSize * 17 + 4,
        y: tileSize * 12 + 4,
        scoreValue: 500
    },
    {
        x: tileSize * 13 + 4,
        y: tileSize * 1 + 4,
        scoreValue: 250
    }
];

// Floor 2's start tile
let floor2start = {
    x: tileSize * 2,
    y: tileSize * 12,
    size: tileSize
}

// Floor 2's end tile
let floor2end = {
    x: tileSize * 17,
    y: tileSize * 2,
    size: tileSize
}

// Floor lists combined into a floor variable
let floor0 = [floor0map, floor0humans, floor0collectables, floor0start, floor0end];
let floor1 = [floor1map, floor1humans, floor1collectables, floor1start, floor1end];
let floor2 = [floor2map, floor2humans, floor2collectables, floor2start, floor2end];
// Variables used to switch out floor content on the fly.
let floors = [floor0, floor1, floor2];
let floorIndex = 0;