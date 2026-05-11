// Levels for hard mode of game

const tileSize = 16;
const entitySize = tileSize / 2;
const mode = 'hard';

// Floor 0

let floor0map = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,0,0,0,1,1,1,0,0,1,1,1,0,0,0,1,1,1,1,1],
    [1,0,0,0,1,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1],
    [1,0,0,0,1,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1],
    [1,0,0,0,1,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1],
    [1,0,0,0,1,1,1,1,1,1,1,1,0,0,0,1,0,0,0,1],
    [1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
];

let floor0humans = [
    {
        speed: 0.65,
        patrolRange: 64,
        chaseSpeed: 1.35,
        patrolPoints: [
            [35,35],
            [210,35],
            [210,135],
            [210,35]
        ]
    },
    {
        speed: 0.6,
        patrolRange: 64,
        chaseSpeed: 1.3,
        patrolPoints: [
            [220,160],
            [220,200],
            [120,200],
            [120,160]
        ]
    }
];

let floor0collectables = [
    {
        x: tileSize * 6 + 4, // + 4 centres collectable on grid
        y: tileSize * 6 + 4,
        scoreValue: 200
    },
    {
        x: tileSize * 17 + 4,
        y: tileSize * 2 + 4,
        scoreValue: 300
    },
    {
        x: tileSize * 2 + 4,
        y: tileSize * 12 + 4,
        scoreValue: 500
    }
];

// Floor 0's start tile
let floor0start = {
    x: tileSize * 1,
    y: tileSize * 7,
    size: tileSize * 3
}

// Floor 0's end tile
let floor0end = {
    x: tileSize * 17,
    y: tileSize * 6,
    size: tileSize
}


// Floor 1

let floor1map = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,1,1,1,0,0,0,1,1,1,0,0,0,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
];

let floor1humans = [
    {
        speed: 0.65,
        patrolRange: 56,
        chaseSpeed: 1.3,
        patrolPoints: [
            [48,32],
            [224,32]
        ]
    },
    {
        speed: 0.65,
        patrolRange: 64,
        chaseSpeed: 1.35,
        patrolPoints: [
            [80,180],
            [230,180],
            [60,180],
            [180,180],
            [180,96],
            [80,96]
        ]
    }
];

let floor1collectables = [
    {
        x: tileSize * 2 + 4, // + 4 centres collectable on grid
        y: tileSize * 2 + 4,
        scoreValue: 400
    },
    {
        x: tileSize * 17 + 4,
        y: tileSize * 2 + 4,
        scoreValue: 200
    },
    {
        x: tileSize * 13 + 4,
        y: tileSize * 6 + 4,
        scoreValue: 400
    }
];

// Floor 1's start tile
let floor1start = {
    x: tileSize * 17,
    y: tileSize * 6,
    size: tileSize
}

// Floor 1's end tile
let floor1end = {
    x: tileSize * 17,
    y: tileSize * 11,
    size: tileSize
}


// Floor 2

let floor2map = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1],
    [1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1],
    [1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
];

let floor2humans = [
    {
        speed: 0.68,
        patrolRange: 64,
        chaseSpeed: 1.3,
        patrolPoints: [
            [224, 98],
            [84, 98]
        ]
    },
    {
        speed: 0.7,
        patrolRange: 64,
        chaseSpeed: 1.4,
        patrolPoints: [
            [206, 192],
            [36,192],
            [36, 48],
            [36,192]
        ]
    }
];

let floor2collectables = [
    {
        x: tileSize * 2 + 4,
        y: tileSize * 2 + 4,
        scoreValue: 250
    },
    {
        x: tileSize * 17 + 4,
        y: tileSize * 2 + 4,
        scoreValue: 250
    },
    {
        x: tileSize * 9 + 4,
        y: tileSize * 11 + 4,
        scoreValue: 500
    }
];

let floor2start = {
    x: tileSize * 17,
    y: tileSize * 11,
    size: tileSize
};

let floor2end = {
    x: tileSize * 10,
    y: tileSize * 2,
    size: tileSize
};


// Floor 3

let floor3map = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1],
    [1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,0,0,0,1,0,0,1,1,0,0,1,1,0,0,1,0,0,0,1],
    [1,0,0,0,1,0,0,1,0,0,0,0,1,0,0,1,0,0,0,1],
    [1,0,0,0,1,0,0,1,0,0,0,0,1,0,0,1,0,0,0,1],
    [1,0,0,0,1,0,0,1,1,1,1,1,1,0,0,1,0,0,0,1],
    [1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],
    [1,0,0,0,1,1,1,1,1,0,0,1,1,1,1,1,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
];

let floor3humans = [
    {
        speed: 0.7,
        patrolRange: 72,
        chaseSpeed: 1.4,
        patrolPoints: [
            [36, 48],
            [36, 200],
            [276,200],
            [276, 48],
            [276,200],
            [36, 200]
        ]
    },
    {
        speed: 0.5,
        patrolRange: 64,
        chaseSpeed: 1.4,
        patrolPoints: [
            [92,82],
            [220,82],
            [220, 162],
            [92,162]
        ]
    }
];

let floor3collectables = [
    {
        x: tileSize * 18 + 4,
        y: tileSize * 1 + 4,
        scoreValue: 250
    },
    {
        x: tileSize * 18 + 4,
        y: tileSize * 13 + 4,
        scoreValue: 250
    },
    {
        x: tileSize * 1 + 4,
        y: tileSize * 13 + 4,
        scoreValue: 250
    },
    {
        x: tileSize * 1 + 4,
        y: tileSize * 1 + 4,
        scoreValue: 250
    }
];

let floor3start = {
    x: tileSize * 10,
    y: tileSize * 2,
    size: tileSize
};

let floor3end = {
    x: tileSize * 9 + 8,
    y: tileSize * 7 + 8,
    size: tileSize * 1
};

// Floor lists combined into a floor variable
let floor0 = [floor0map, floor0humans, floor0collectables, floor0start, floor0end];
let floor1 = [floor1map, floor1humans, floor1collectables, floor1start, floor1end];
let floor2 = [floor2map, floor2humans, floor2collectables, floor2start, floor2end];
let floor3 = [floor3map, floor3humans, floor3collectables, floor3start, floor3end];

// Variables used to switch out floor content on the fly.
let floors = [floor0,floor1,floor2,floor3];
let floorIndex = 0;