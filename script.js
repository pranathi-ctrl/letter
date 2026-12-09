// ==============================
// 1) LETTER CONTENT & CONFIG
// ==============================

const dateText = "2026/12/18";
const greetingText = "To My Dearest Aidan,";
const bodyText = `There’s a Spanish saying I learned when I was in school that my teacher taught us. Hoy te quiero más que ayer, pero menos que mañana. When you put it into Google Translate (but since you’re a Duolingo warrior, I doubt you need to), it translates to "Today I love you more than yesterday, but less than tomorrow." Being young and very far from in love, I brushed it off as being a cheesy old saying that was not worth my time to try understanding. But I get it now. Loving you has taught me that love is never static, it grows and changes.

I’ve never been an adventurous person who’s constantly trying to learn new skills. And yet here I am learning to code and finding a way to express even a fraction of the love and admiration I have for you. You have taught me that just as my love grows, so do I. And I am so lucky and blessed to be able to grow beside you.

You make ordinary days feel a little more special, and I hope this little letter reminds you just how much you mean to me.

No matter where life takes us, I hope you always know that I am so grateful for you.`;

const signOffText = "Love Always,";
const nameText = "Prin ♡";

// Typing speed in milliseconds
const baseTypingSpeed = 45;

const punctuationPause = {
  ".": 350,
  ",": 150,
  "!": 260,
  "?": 280,
  "\n": 220
};


// ==============================
// 2) PAGE ELEMENTS
// ==============================

const intro = document.getElementById("intro");
const letterScreen = document.getElementById("letterScreen");
const envelopeButton = document.getElementById("envelopeButton");

const dateLine = document.getElementById("dateLine");
const greetingLine = document.getElementById("greetingLine");
const typedText = document.getElementById("typedText");
const signOffLine = document.getElementById("signOffLine");
const signatureName = document.getElementById("signatureName");

const backgroundMusic = document.getElementById("backgroundMusic");
const typingSound = document.getElementById("typingSound");
const musicButton = document.getElementById("musicButton");
const musicIcon = document.getElementById("musicIcon");

let isTyping = false;


// Play background music on page load if allowed
window.addEventListener("DOMContentLoaded", () => {
  backgroundMusic.volume = 0.15;
  backgroundMusic.play().then(() => {
    musicIcon.textContent = "❚❚";
  }).catch(() => {
    musicIcon.textContent = "▶";
  });
});


// ==============================
// 3) OPEN THE ENVELOPE
// ==============================

envelopeButton.addEventListener("click", async () => {
  if (isTyping) return;
  isTyping = true;

  if (backgroundMusic.paused) {
    try {
      backgroundMusic.volume = 0.15;
      await backgroundMusic.play();
      musicIcon.textContent = "❚❚";
    } catch (e) {
      musicIcon.textContent = "▶";
    }
  }

  intro.classList.remove("visible");

  setTimeout(() => {
    intro.style.display = "none";
    letterScreen.classList.add("visible");
    typeFullSequence();
  }, 400);
});


// ==============================
// 4) TYPEWRITER SEQUENCE
// ==============================

async function typeFullSequence() {
  await typeIntoElement(dateLine, dateText);
  await wait(300);

  await typeIntoElement(greetingLine, greetingText);
  await wait(300);

  await typeIntoElement(typedText, bodyText);
  await wait(300);

  await typeIntoElement(signOffLine, signOffText);
  await wait(150);

  await typeIntoElement(signatureName, nameText);

  pauseTypingAudio();

  setTimeout(() => {
    signatureName.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }, 200);
}

async function typeIntoElement(element, text) {
  element.textContent = "";

  for (let i = 0; i < text.length; i++) {
    const character = text[i];
    element.textContent += character;

    const extraPause = punctuationPause[character] || 0;
    const tinyHumanVariation = Math.floor(Math.random() * 20);

    if (character.trim() !== "" && extraPause === 0) {
      startTypingAudio();
    } else {
      pauseTypingAudio();
    }

    if (i % 16 === 0) {
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth"
      });
    }

    await wait(baseTypingSpeed + tinyHumanVariation + extraPause);
  }
}

function startTypingAudio() {
  if (!typingSound) return;

  typingSound.volume = 0.12;

  if (typingSound.paused) {
    typingSound.play().catch(error => {
      console.error("Typing audio error:", error);
    });
  }
}


function pauseTypingAudio() {
  if (!typingSound) return;

  typingSound.pause();
  typingSound.currentTime = 0;
}


function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}


function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}


// ==============================
// 5) MUSIC PLAYER CONTROL
// ==============================

musicButton.addEventListener("click", async () => {
  if (backgroundMusic.paused) {
    try {
      backgroundMusic.volume = 0.15;
      await backgroundMusic.play();
      musicIcon.textContent = "❚❚";
    } catch (error) {
      musicIcon.textContent = "▶";
    }
  } else {
    backgroundMusic.pause();
    musicIcon.textContent = "▶";
  }
});
