/* ===================================
   TRUTH OR DARE — script.js
   =================================== */

// ============================================================
//  PROMPT DATABASE  (10+ truths & dares per category)
// ============================================================
const prompts = {
  friends: {
    truth: [
      "What's the most embarrassing thing you've done in front of your best friend?",
      "Have you ever told a secret your friend asked you to keep? What happened?",
      "What's one thing you secretly judge your friends for?",
      "Who in this group do you text back the slowest and why?",
      "Have you ever pretended not to see a friend's message? What was it?",
      "What's the pettiest argument you've ever had with a friend?",
      "Who do you think knows you the best in this room, and do you think that's accurate?",
      "What's something you've borrowed from a friend and never returned?",
      "Have you ever talked behind someone's back in this group? What did you say?",
      "What's a compliment you've never told a friend but always thought?",
      "Who in this group would you call first in a real emergency?",
      "What's the most awkward situation you and a friend have been in together?"
    ],
    dare: [
      "Call your best friend right now and tell them you have something important to say — then say 'never mind' and hang up.",
      "Do your best impression of someone else in the room for 30 seconds.",
      "Send the last meme you saved to a friend with no context.",
      "Let the group send one text from your phone to any contact they choose.",
      "Tell everyone in the room one genuine compliment.",
      "Do a trust fall with the person closest to you.",
      "Speak in an accent for the next 3 turns.",
      "Read your most recent text conversation out loud.",
      "Write a 3-word poem about the person to your left.",
      "Let someone else post a caption on your last Instagram photo for 10 minutes.",
      "Give the person next to you a dramatic handshake you make up on the spot.",
      "Do your best walk impression of the person directly across from you."
    ]
  },
  party: {
    truth: [
      "What's the most embarrassing thing that's happened to you at a party?",
      "Have you ever crashed a party you weren't invited to?",
      "What's the weirdest thing you've eaten on a dare or a bet?",
      "Have you ever pretended to know a song to seem cool?",
      "What's the worst gift you've ever received at a party?",
      "Have you ever left a party without saying goodbye to anyone?",
      "What song do you secretly know every word to?",
      "Have you ever lied about your plans to avoid going somewhere social?",
      "What's the most dramatic exit you've ever made from a social event?",
      "Have you ever accidentally worn the same outfit as someone else? What did you do?",
      "What's the weirdest thing you've done when you were bored at a party?",
      "What's something embarrassing you've done to try to impress someone?"
    ],
    dare: [
      "Start a dance move and everyone must copy you for 20 seconds.",
      "Do your best karaoke impression of any song — no music needed.",
      "Make up a party game rule that everyone must follow for the next 5 minutes.",
      "Do 10 jumping jacks while counting in a foreign language.",
      "Pretend to give an acceptance speech for 'Best Party Guest' for 30 seconds.",
      "Spin in a circle 5 times then try to walk in a straight line.",
      "Do a dramatic movie villain laugh for 10 seconds.",
      "Draw a self-portrait in 30 seconds and show the group.",
      "Moonwalk across the room.",
      "Make a sandwich with whatever's available and eat it (no harmful ingredients).",
      "Do your best robot dance for 15 seconds.",
      "Narrate everything you do for the next 2 minutes like a nature documentary."
    ]
  },
  funny: {
    truth: [
      "What's the funniest lie you've ever gotten away with?",
      "What's the weirdest dream you can remember?",
      "What's the most ridiculous thing you've googled in the last week?",
      "Have you ever laughed so hard something came out of your nose?",
      "What animal do you think you'd be and what embarrassing thing would you do as that animal?",
      "What's the most ridiculous excuse you've ever used to get out of something?",
      "What's your most irrational fear that you've never told anyone?",
      "If your life were a sitcom, what would the theme song be?",
      "What's the dumbest injury you've ever gotten?",
      "What's the most embarrassing autocorrect fail you've sent?",
      "If you could only speak in song titles for a day, what song would you say the most?",
      "What's the worst haircut or fashion choice you've ever made?"
    ],
    dare: [
      "Talk in slow motion for the next 2 turns.",
      "Do your best impression of a seal eating a fish.",
      "Say everything you say for the next minute in questions.",
      "Pretend to be a melting ice cream for 30 seconds.",
      "Speak with a different accent for every sentence until your next turn.",
      "Do your best impression of a chicken crossing the road — dramatically.",
      "Narrate your inner thoughts out loud for 60 seconds.",
      "Try to lick your elbow for 10 seconds (almost nobody can).",
      "Make the most ridiculous sneeze sound you can.",
      "Have a full 30-second conversation using only made-up words.",
      "Describe a potato like you're a chef on a cooking show.",
      "Walk like a penguin to the nearest wall and back."
    ]
  },
  school: {
    truth: [
      "What class have you fallen asleep in this semester?",
      "Have you ever forgotten to study for a test and still passed?",
      "What's the most creative excuse you've given a teacher for late work?",
      "Have you ever done homework during another class?",
      "What subject are you secretly terrible at but pretend you're not?",
      "Have you ever peeked at someone's paper on a quiz (not to copy — just curious)?",
      "What teacher have you disagreed with the most and why?",
      "Have you ever raised your hand in class when you had no idea what the answer was?",
      "What class do you think is the most useless and why?",
      "Have you ever re-used an old essay or project with just small changes?",
      "What's the most stressed you've ever been over a school assignment?",
      "Have you ever helped someone cheat on homework? What was it?"
    ],
    dare: [
      "Teach everyone a concept from your hardest class right now — make it fun.",
      "Write your full name using your non-dominant hand and show the group.",
      "Recite the alphabet backwards as fast as you can.",
      "Do your best impression of a teacher you all know (keep it kind!).",
      "Spell a word the group gives you without hesitating.",
      "Make a rhyme about your least favorite subject in 30 seconds.",
      "Count to 20 in a language other than English.",
      "Explain what you want to do after graduation in exactly 5 words.",
      "Do multiplication tables starting at 7 — keep going until you get one wrong.",
      "Write a fake school announcement and read it out loud.",
      "Freestyle rap about your homework for 20 seconds.",
      "Draw a diagram of something you learned in class this week and explain it."
    ]
  },
  spicy: {
    truth: [
      "What's your most controversial hot take that you'd never say out loud normally?",
      "Who in this room do you think has the worst taste in music?",
      "What's the most embarrassing thing that you've accidentally said to someone you like?",
      "What's one habit of yours that would surprise the people who know you?",
      "Who was the last person you complained about to someone else in this room?",
      "What's one opinion you have that you know most people here would disagree with?",
      "What's the biggest mistake you've made in the last year?",
      "If you had to rate your own personality out of 10, what would you give yourself and why?",
      "What's one thing about yourself that you're working on improving?",
      "What's the most attention-seeking thing you've ever done?",
      "When was the last time you were genuinely jealous of someone, and why?",
      "What's one thing you say you don't care about but actually care about a lot?"
    ],
    dare: [
      "Let the group go through your Spotify 'recently played' and react to it.",
      "Text someone in your contacts 'we need to talk' and wait for their response.",
      "Let the group pick your next profile picture and you have to use it for 24 hours.",
      "Share your most embarrassing photo from 3+ years ago.",
      "Do your best impression of someone famous in this group's phone.",
      "Let the group write your next social media bio.",
      "Read your camera roll caption for your 5th-to-last photo out loud.",
      "Show everyone the last voice memo on your phone.",
      "Tell the group the most dramatic opinion you have about a movie, show, or song.",
      "Do a dramatic reading of your most recent email or text thread.",
      "Let the group pick any 3 emojis and you have to use them to tell a story.",
      "Do your most dramatic 'I'm fine' when you are clearly not fine — for 30 full seconds."
    ]
  }
};

// ============================================================
//  GAME STATE
// ============================================================
let players = [];
let currentPlayerIndex = 0;
let turnCount = 0;
let roundCount = 1;
let selectedCategory = 'all';
let usedPrompts = { truth: new Set(), dare: new Set() };
let cardFlipped = false;

// ============================================================
//  PLAYER MANAGEMENT
// ============================================================
function addPlayer() {
  const input = document.getElementById('playerInput');
  if (!input) return;
  const name = input.value.trim();
  if (!name) return;
  if (players.find(p => p.name.toLowerCase() === name.toLowerCase())) {
    alert('That name is already in the game!');
    return;
  }
  players.push({ name, score: 0 });
  input.value = '';
  renderPlayers();
  updateBanner();
}

function removePlayer(index) {
  players.splice(index, 1);
  if (currentPlayerIndex >= players.length) currentPlayerIndex = 0;
  renderPlayers();
  updateBanner();
}

function renderPlayers() {
  const list = document.getElementById('playerList');
  if (!list) return;
  list.innerHTML = '';
  players.forEach((p, i) => {
    const li = document.createElement('li');
    li.className = 'player-item' + (i === currentPlayerIndex && players.length > 0 ? ' active-player' : '');
    li.innerHTML = `
      <span class="player-name">${escapeHtml(p.name)}</span>
      <span class="player-score">⭐ ${p.score}</span>
      <button class="player-remove" onclick="removePlayer(${i})" title="Remove">✕</button>
    `;
    list.appendChild(li);
  });
}

function updateBanner() {
  const banner = document.getElementById('currentPlayerBanner');
  if (!banner) return;
  if (players.length === 0) {
    banner.textContent = 'Add players to begin! 👆';
  } else {
    banner.textContent = `🎯 ${players[currentPlayerIndex].name}'s Turn!`;
  }
}

function nextPlayer() {
  if (players.length === 0) return;
  currentPlayerIndex = (currentPlayerIndex + 1) % players.length;
  if (currentPlayerIndex === 0) {
    roundCount++;
    document.getElementById('roundCounter').textContent = roundCount;
  }
  renderPlayers();
  updateBanner();
}

// ============================================================
//  CATEGORY
// ============================================================
function selectCategory(btn, cat) {
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  selectedCategory = cat;
  usedPrompts = { truth: new Set(), dare: new Set() };
}

// ============================================================
//  PROMPT LOGIC
// ============================================================
function getPoolKeys() {
  if (selectedCategory === 'all') return Object.keys(prompts);
  return [selectedCategory];
}

function getRandomPrompt(type) {
  const keys = getPoolKeys();
  const available = [];
  keys.forEach(k => {
    prompts[k][type].forEach((p, idx) => {
      const id = `${k}_${idx}`;
      if (!usedPrompts[type].has(id)) available.push({ text: p, id });
    });
  });
  if (available.length === 0) {
    usedPrompts[type] = new Set(); // reset used if exhausted
    return getRandomPrompt(type);
  }
  const pick = available[Math.floor(Math.random() * available.length)];
  usedPrompts[type].add(pick.id);
  return pick.text;
}

function getPrompt(type) {
  const card = document.getElementById('promptCard');
  if (!card) return;

  // Flip back first if already showing
  if (cardFlipped) {
    card.classList.remove('flipped');
    cardFlipped = false;
    setTimeout(() => showPrompt(type), 300);
  } else {
    showPrompt(type);
  }
}

function showPrompt(type) {
  const promptText = document.getElementById('promptText');
  const badge = document.getElementById('promptTypeBadge');
  const card = document.getElementById('promptCard');

  const text = getRandomPrompt(type);
  promptText.textContent = text;
  badge.textContent = type.charAt(0).toUpperCase() + type.slice(1);
  badge.className = 'prompt-type-badge badge-' + type;

  requestAnimationFrame(() => {
    card.classList.add('flipped');
    cardFlipped = true;
  });
}

function markComplete() {
  if (players.length > 0) {
    players[currentPlayerIndex].score++;
    renderPlayers();
  }
  turnCount++;
  document.getElementById('turnCounter').textContent = turnCount;
  flipBack();
  nextPlayer();
}

function skipPrompt() {
  turnCount++;
  document.getElementById('turnCounter').textContent = turnCount;
  flipBack();
  nextPlayer();
}

function flipBack() {
  const card = document.getElementById('promptCard');
  if (!card) return;
  card.classList.remove('flipped');
  cardFlipped = false;
}

// ============================================================
//  SCOREBOARD MODAL
// ============================================================
function openScoreboard() {
  const modal = document.getElementById('scoreModal');
  const list = document.getElementById('scoreList');
  if (!modal || !list) return;

  const sorted = [...players].sort((a, b) => b.score - a.score);
  list.innerHTML = sorted.length === 0
    ? '<li style="color:var(--text-muted);justify-content:center;">No players yet!</li>'
    : sorted.map((p, i) => `
        <li>
          <span>${['🥇','🥈','🥉'][i] || '🎮'} ${escapeHtml(p.name)}</span>
          <span class="score-pts">${p.score} pts</span>
        </li>`).join('');

  modal.classList.add('open');
}

function closeModal() {
  document.getElementById('scoreModal')?.classList.remove('open');
}

// ============================================================
//  RESET
// ============================================================
function resetGame() {
  if (!confirm('Reset the game? All scores and turns will be cleared.')) return;
  players = [];
  currentPlayerIndex = 0;
  turnCount = 0;
  roundCount = 1;
  usedPrompts = { truth: new Set(), dare: new Set() };
  cardFlipped = false;

  const card = document.getElementById('promptCard');
  if (card) card.classList.remove('flipped');

  const front = document.querySelector('.prompt-card-front p');
  if (front) front.innerHTML = 'Pick <strong>Truth</strong> or <strong>Dare</strong> above to get started!';

  document.getElementById('turnCounter') && (document.getElementById('turnCounter').textContent = '0');
  document.getElementById('roundCounter') && (document.getElementById('roundCounter').textContent = '1');

  renderPlayers();
  updateBanner();
}

// ============================================================
//  NAV TOGGLE (mobile)
// ============================================================
function toggleNav() {
  document.querySelector('.nav-links')?.classList.toggle('open');
}

// ============================================================
//  UTILITY
// ============================================================
function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
