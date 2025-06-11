// Get the game area element
const gameArea = document.getElementById('gameArea');

// Initial array to store our game emojis
let emojis = [
    {
        id: 'player',
        char: '🏃', // Runner emoji
        isPlayer: true,
        x: 50, // Initial X position (pixels or percentage - let's use pixels for now)
        y: 300, // Initial Y position
        color: 'lime', // Neon green
        speed: 10 // Movement speed
    },
    {
        id: 'obstacle1',
        char: '🧱', // Brick wall emoji
        isPlayer: false,
        x: 200,
        y: 300,
        color: 'red' // Neon red
    },
    {
        id: 'obstacle2',
        char: '🚧', // Construction emoji
        isPlayer: false,
        x: 400,
        y: 300,
        color: 'yellow' // Neon yellow
    }
];

// Function to apply neon effect (we can customize this further)
function getNeonStyle(color) {
    // Basic neon effect using text-shadow
    // More complex effects can be achieved by layering multiple shadows
    return `color: ${color}; text-shadow: 0 0 5px #fff, 0 0 10px #fff, 0 0 15px ${color}, 0 0 20px ${color}, 0 0 25px ${color};`;
}

// We will add functions to render these emojis and handle game logic in subsequent steps.

console.log('script.js loaded and initial emojis defined.');

// Function to render emojis onto the game area
function renderEmojis() {
    // Clear previous emoji elements
    gameArea.innerHTML = '';

    emojis.forEach(emoji => {
        const emojiElement = document.createElement('span');
        emojiElement.id = emoji.id;
        emojiElement.classList.add('emoji'); // Add the general .emoji class from style.css
        emojiElement.textContent = emoji.char;

        // Apply individual neon style and position
        emojiElement.style.cssText = getNeonStyle(emoji.color); // Apply neon effect
        emojiElement.style.left = emoji.x + 'px';
        emojiElement.style.top = emoji.y + 'px';

        gameArea.appendChild(emojiElement);
    });
    console.log('Emojis rendered.');
}

// Initial render when the script loads
renderEmojis();

// Player movement handling
document.addEventListener('keydown', (event) => {
    const player = emojis.find(e => e.isPlayer);
    if (!player) return; // Should not happen if player is defined

    let playerMoved = false;

    switch (event.key) {
        case 'ArrowLeft':
            player.x -= player.speed;
            playerMoved = true;
            break;
        case 'ArrowRight':
            player.x += player.speed;
            playerMoved = true;
            break;
        // We can add ArrowUp and ArrowDown later if needed for other games or y-axis movement
    }

    if (playerMoved) {
        // Basic boundary detection for left/right movement
        const gameAreaRect = gameArea.getBoundingClientRect();
        const playerElement = document.getElementById(player.id); // Get the actual element for its width

        // Ensure playerElement exists and has an offsetWidth
        // (it might not immediately after definition if renderEmojis hasn't run for it yet,
        // but in this flow, it should be there)
        const playerWidth = playerElement ? playerElement.offsetWidth : 32; // Estimate if not found

        if (player.x < 0) {
            player.x = 0;
        } else if (player.x + playerWidth > gameAreaRect.width) {
            player.x = gameAreaRect.width - playerWidth;
        }

        renderEmojis(); // Re-render all emojis to show the player's new position
    }
});

console.log('Player movement listeners added.');
