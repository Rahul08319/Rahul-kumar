let isPlaying = false;
const music = document.getElementById('bgMusic');
const musicBtn = document.querySelector('.music-control');
const musicText = document.querySelector('.music-text');

function toggleMusic() {
  if (isPlaying) {
    music.pause();
    musicText.textContent = 'Play Music';
    musicBtn.querySelector('i').className = 'fas fa-music neon-icon';
  } else {
    music.play()
      .then(() => {
        musicText.textContent = 'Pause Music';
        musicBtn.querySelector('i').className = 'fas fa-pause neon-icon';
      })
      .catch(error => {
        console.log('Audio playback failed:', error);
        alert('Please interact with the page first to enable audio');
      });
  }
  isPlaying = !isPlaying;
  
  // Add pulse effect
  musicBtn.style.transform = 'scale(1.1)';
  setTimeout(() => {
    musicBtn.style.transform = '';
  }, 300);
}

function updateContent() {
  // const name = document.getElementById('nameInput').value.trim() || "Amit & Neha";
  // const msg = document.getElementById('msgInput').value.trim() || "Wishing you a lifetime of love and laughter together!";

  // document.getElementById('nameDisplay').innerHTML = `${name}'s Anniversary! <i class="fas fa-heart" style="color: var(--neon-pink);"></i>`;
  // document.getElementById('msgDisplay').innerHTML = `${msg} <i class="fas fa-glass-cheers" style="color: var(--neon-yellow);"></i>`;

  // const shareText = `🎉 Celebrate love with ${name}! 💖\n"${msg}"\nCheck out our anniversary page: ${window.location.href}`;
  // document.getElementById('whatsappShare').href = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
  
  // Add confirmation effect
  const btn = document.querySelector('.update-btn');
  btn.innerHTML = '<i class="fas fa-check neon-icon" style="color: var(--neon-green);"></i> Updated!';
  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-sync-alt neon-icon" style="color: var(--neon-purple);"></i> Update Message';
  }, 2000);
}

// Set initial WhatsApp link
// updateContent();

// Create floating hearts
function createHearts() {
  const colors = ['var(--neon-pink)', 'var(--neon-blue)', 'var(--neon-green)', 'var(--neon-purple)', 'var(--neon-yellow)'];
  
  for (let i = 0; i < 15; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '<i class="fas fa-heart"></i>';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.top = Math.random() * 100 + 'vh';
    heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
    heart.style.color = colors[Math.floor(Math.random() * colors.length)];
    heart.style.animationDuration = (Math.random() * 10 + 5) + 's';
    heart.style.animationDelay = (Math.random() * 5) + 's';
    document.body.appendChild(heart);
  }
}

// GAME DATA AND STATE
let currentRoomId = "entryCave";

const gameData = {
  "entryCave": {
    id: "entryCave",
    title: "🌌 Shimmering Grotto _EMOJI_ 🌌",
    description: "You are in a cave lit by glowing crystals. Strange glyphs pulse on the walls. A path leads north.",
    emojis: ["✨", "💎", "🔮"],
    exits: { "north": "neonJungle" }
  },
  "neonJungle": {
    id: "neonJungle",
    title: "🌿 Fluorescent Jungle _EMOJI_ 🌿",
    description: "Towering plants with glowing leaves surround you. You hear strange digital chirps. A path leads south.",
    emojis: ["🌴", "💡", "🦋"],
    exits: { "south": "entryCave" }
  }
};

// Replace _EMOJI_ placeholders with actual emojis in titles
for (const roomId in gameData) {
  if (gameData[roomId].title) {
    // A simple way to include emojis from the list, e.g., the first one.
    // More complex logic could be used if specific emojis are tied to titles.
    if (gameData[roomId].emojis && gameData[roomId].emojis.length > 0) {
      gameData[roomId].title = gameData[roomId].title.replace("_EMOJI_", gameData[roomId].emojis[0]);
    } else {
      gameData[roomId].title = gameData[roomId].title.replace("_EMOJI_", ""); // Remove placeholder if no emojis
    }
  }
}

// GAME LOGIC FUNCTIONS

function renderCurrentRoom() {
  const room = gameData[currentRoomId];
  if (!room) {
    console.error("Error: Room not found - " + currentRoomId);
    // Potentially display an error to the user in the gameDisplay
    const gameDisplay = document.getElementById('gameDisplay');
    if (gameDisplay) gameDisplay.textContent = "Error: Something went wrong, the current room data is missing!";
    return;
  }

  const gameTitleEl = document.getElementById('gameTitle');
  const gameDisplayEl = document.getElementById('gameDisplay');
  const actionsContainerEl = document.getElementById('actionsContainer');

  if (!gameTitleEl || !gameDisplayEl || !actionsContainerEl) {
    console.error("Error: One or more game HTML elements (gameTitle, gameDisplay, actionsContainer) not found.");
    return;
  }

  // Set title
  gameTitleEl.textContent = room.title;

  // Set description and emojis
  // Let's switch to textContent for description part and append emojis carefully
  gameDisplayEl.textContent = room.description;
  if (room.emojis && room.emojis.length > 0) {
      room.emojis.forEach(emoji => {
          const emojiSpan = document.createElement('span');
          emojiSpan.textContent = " " + emoji; // Add space before emoji
          emojiSpan.style.marginLeft = '5px'; // Add some spacing for emojis if needed
          // Potentially add neon styles to emojis if desired, e.g., emojiSpan.className = 'neon-emoji-text';
          gameDisplayEl.appendChild(emojiSpan);
      });
  }


  // Clear old actions and create new action buttons
  actionsContainerEl.innerHTML = ''; // Clear previous buttons

  if (room.exits) {
    for (const direction in room.exits) {
      const nextRoomId = room.exits[direction];
      const button = document.createElement('button');
      button.textContent = `Go ${direction.charAt(0).toUpperCase() + direction.slice(1)}`; // e.g., "Go North"
      button.className = 'btn'; // Apply base button styling. Add more classes for specific colors if needed.

      // Assign a random neon color border to the button, similar to other buttons
      const neonColors = ['var(--neon-pink)', 'var(--neon-blue)', 'var(--neon-green)', 'var(--neon-purple)', 'var(--neon-yellow)', 'var(--neon-orange)'];
      const randomNeonColor = neonColors[Math.floor(Math.random() * neonColors.length)];
      button.style.borderColor = randomNeonColor;
      button.style.boxShadow = `0 0 10px ${randomNeonColor}`;
      button.style.color = 'white'; // Ensure text is white

      button.addEventListener('click', function() { // Use a function wrapper to correctly scope nextRoomId
        handleAction('direction', nextRoomId);
      });
      actionsContainerEl.appendChild(button);
    }
  }
}

function handleAction(type, targetId) {
  if (type === 'direction') {
    if (gameData[targetId]) {
      currentRoomId = targetId;
      renderCurrentRoom();
    } else {
      console.error("Error: Target room '" + targetId + "' not found for action.");
      const gameDisplayEl = document.getElementById('gameDisplay');
      // Append a message or change it, careful not to overwrite description fully
      const errorMsgSpan = document.createElement('p');
      errorMsgSpan.textContent = "You can't go that way. That path is shrouded in mystery!";
      errorMsgSpan.style.color = 'var(--neon-yellow)'; // Style error message
      gameDisplayEl.appendChild(document.createElement('br')); // Add a line break
      gameDisplayEl.appendChild(errorMsgSpan);
      // Optionally, re-render after a delay or allow user to dismiss
    }
  }
  // Future: else if (type === 'look') { /* ... */ }
  // Future: else if (type === 'take') { /* ... */ }
}

createHearts();

// Enhanced Fireworks JS
const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const fireworks = [];
const colors = [
  '#ff00ff', '#00ffff', '#00ff00', 
  '#9d00ff', '#fff700', '#ff8c00',
  '#ff1493', '#00bfff', '#7fff00'
];

function randomColor() {
  return colors[Math.floor(Math.random() * colors.length)];
}

class Firework {
  constructor() {
    this.reset();
  }
  
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height;
    this.targetY = Math.random() * canvas.height / 2;
    this.speed = 2 + Math.random() * 3;
    this.radius = 3;
    this.color = randomColor();
    this.particles = [];
    this.exploded = false;
  }
  
  explode() {
    const particleCount = 100 + Math.floor(Math.random() * 50);
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * 2 * Math.PI;
      const speed = Math.random() * 5 + 1;
      const size = Math.random() * 4 + 1;
      
      this.particles.push({
        x: this.x,
        y: this.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: size,
        color: this.color,
        life: 100 + Math.random() * 50,
        friction: 0.95 + Math.random() * 0.03,
        gravity: 0.1 + Math.random() * 0.1
      });
    }
    this.exploded = true;
  }
  
  update() {
    if (!this.exploded) {
      this.y -= this.speed;
      
      if (this.y <= this.targetY) {
        this.explode();
      }
      
      return true;
    } else {
      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        
        p.vx *= p.friction;
        p.vy *= p.friction;
        p.vy += p.gravity;
        
        p.x += p.vx;
        p.y += p.vy;
        
        p.life--;
      }
      
      this.particles = this.particles.filter(p => p.life > 0);
      
      if (this.particles.length === 0) {
        this.reset();
        return false;
      }
      
      return true;
    }
  }
  
  draw() {
    if (!this.exploded) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, 2 * Math.PI);
      ctx.fillStyle = this.color;
      ctx.fill();
      
      // Trail
      ctx.beginPath();
      ctx.moveTo(this.x, this.y);
      ctx.lineTo(this.x, this.y + 10);
      ctx.strokeStyle = this.color;
      ctx.lineWidth = 1;
      ctx.stroke();
    } else {
      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, 2 * Math.PI);
        ctx.fillStyle = p.color;
        ctx.fill();
        
        // Glow effect
        const gradient = ctx.createRadialGradient(
          p.x, p.y, 0,
          p.x, p.y, p.radius * 3
        );
        gradient.addColorStop(0, p.color);
        gradient.addColorStop(1, 'rgba(0,0,0,0)');
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 3, 0, 2 * Math.PI);
        ctx.fillStyle = gradient;
        ctx.fill();
      }
    }
  }
}

function animate() {
  requestAnimationFrame(animate);
  
  // Clear with semi-transparent for trail effect
  ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Add new fireworks randomly
  if (Math.random() < 0.05) {
    fireworks.push(new Firework());
  }
  
  // Update and draw fireworks
  for (let i = 0; i < fireworks.length; i++) {
    if (fireworks[i].update()) {
      fireworks[i].draw();
    } else {
      fireworks.splice(i, 1);
      i--;
    }
  }
}

animate();

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// Initial fireworks
for (let i = 0; i < 5; i++) {
  setTimeout(() => {
    fireworks.push(new Firework());
  }, i * 300);
}

// Initial render of the game
renderCurrentRoom();
