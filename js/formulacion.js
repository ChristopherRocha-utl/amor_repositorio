const ringBtn = document.getElementById("ringBtn");
const ringCount = document.getElementById("ringCount");
const revealBtn = document.getElementById("revealBtn");
const dedicationText = document.getElementById("dedicationText");
const spinDashBtn = document.getElementById("spinDashBtn");
const speedFill = document.getElementById("speedFill");
const speedText = document.getElementById("speedText");
const themeToggle = document.getElementById("themeToggle");
const toastContainer = document.getElementById("toastContainer");
const loveMeterFill = document.getElementById("loveMeterFill");
const loveMeterText = document.getElementById("loveMeterText");
const loveFinaleBanner = document.getElementById("loveFinaleBanner");
const loveFinaleOverlay = document.getElementById("loveFinaleOverlay");
const closeLoveFinale = document.getElementById("closeLoveFinale");
const finaleLetterBtn = document.getElementById("finaleLetterBtn");
const stageImage = document.getElementById("stageImage");
const stageLabel = document.getElementById("stageLabel");
const stageCaption = document.getElementById("stageCaption");
const surpriseStageBtn = document.getElementById("surpriseStageBtn");
const cycleStageBtn = document.getElementById("cycleStageBtn");
const useSpriteBtn = document.getElementById("useSpriteBtn");
const useShadowBtn = document.getElementById("useShadowBtn");
const audioToggle = document.getElementById("audioToggle");
const audioStatus = document.getElementById("audioStatus");
const galleryPreview = document.getElementById("galleryPreview");
const galleryTitle = document.getElementById("galleryTitle");
const galleryCaption = document.getElementById("galleryCaption");
const bgAudio = document.getElementById("bgAudio");
const backgroundLayerA = document.getElementById("backgroundLayerA");
const backgroundLayerB = document.getElementById("backgroundLayerB");
const videoOne = document.getElementById("videoOne");
const videoTwo = document.getElementById("videoTwo");
const startGameBtn = document.getElementById("startGameBtn");
const gameBoard = document.getElementById("gameBoard");
const gameTarget = document.getElementById("gameTarget");
const gameScoreEl = document.getElementById("gameScore");
const gameTimerEl = document.getElementById("gameTimer");
const popupLetterBtn = document.getElementById("popupLetterBtn");
const loveLetterOverlay = document.getElementById("loveLetterOverlay");
const closeLoveLetter = document.getElementById("closeLoveLetter");
const nextLoveLetter = document.getElementById("nextLoveLetter");
const loveLetterTitle = document.getElementById("loveLetterTitle");
const loveLetterText = document.getElementById("loveLetterText");
const loveLetterImage = document.getElementById("loveLetterImage");
const startHeartGameBtn = document.getElementById("startHeartGameBtn");
const heartGameBoard = document.getElementById("heartGameBoard");
const heartScoreEl = document.getElementById("heartScore");
const heartTimerEl = document.getElementById("heartTimer");
const oracleCountEl = document.getElementById("oracleCount");
const oracleMoodEl = document.getElementById("oracleMood");
const oracleResult = document.getElementById("oracleResult");
const resetOracleBtn = document.getElementById("resetOracleBtn");
const oracleCards = document.querySelectorAll(".oracle-card");
const startSequenceBtn = document.getElementById("startSequenceBtn");
const sequenceLevelEl = document.getElementById("sequenceLevel");
const sequenceScoreEl = document.getElementById("sequenceScore");
const sequenceStatus = document.getElementById("sequenceStatus");
const sequencePads = document.querySelectorAll(".sequence-pad");
const loveActionButtons = document.querySelectorAll(".love-action");
const galleryItems = document.querySelectorAll(".gallery-item");
const memoryCards = document.querySelectorAll(".memory-card");
const carouselPrevBtn = document.getElementById("carouselPrev");
const carouselNextBtn = document.getElementById("carouselNext");

let rings = 0;
let speed = 0;
let love = 0;
let isNight = false;
let isPlaying = false;
let audioAttempted = false;
let currentStage = 0;
let stageMode = "sonic";
let gameActive = false;
let gameScore = 0;
let gameTimer = 20;
let gameInterval = null;
let heartGameActive = false;
let heartScore = 0;
let heartTimer = 25;
let heartGameInterval = null;
let heartSpawnInterval = null;
let sequence = [];
let playerSequenceIndex = 0;
let sequenceLevel = 0;
let sequenceScore = 0;
let sequencePlaying = false;
let sequenceAcceptInput = false;
let oracleSelected = [];
let backgroundIndex = 0;
let backgroundActive = 0;
let audioIndex = 0;
let audioInterval = null;
let backgroundInterval = null;
let carouselIndex = 0;
let carouselInterval = null;
let letterIndex = 0;
let loveFinaleUnlocked = false;

const reveals = [
  "Te hice esta página para recordarte que eres mi lugar favorito en el mundo.",
  "Mi amor, cada detalle aquí lleva tu nombre aunque esté escondido entre anillos y velocidad.",
  "Si Sonic corre rápido, es porque no alcanzaría a decirte todo lo que te amo.",
  "Eres mi aventura más bonita, mi calma y mi impulso al mismo tiempo."
];

const loveLetters = [
  {
    title: "Mi lugar favorito",
    text: "Si pudiera guardar un momento en un anillo dorado, guardaría cada segundo en el que te veo sonreír."
  },
  {
    title: "Para cuando abras esto",
    text: "Quiero que esta página te abrace tantito y te recuerde que eres amada de una forma enorme, bonita y real."
  },
  {
    title: "Checkpoint contigo",
    text: "No importa qué tan rápido vaya el mundo: contigo siempre encuentro calma, ternura y ganas de quedarme."
  },
  {
    title: "Mi aventura bonita",
    text: "Eres mi escena favorita, mi música de fondo más linda y la razón por la que todo aquí brilla más."
  },
  {
    title: "Mensaje secreto",
    text: "Cada botón, cada color y cada detalle de esta página está intentando decir lo mismo: te amo muchísimo."
  }
];

const floatingMessages = [
  "Eres mi parte favorita",
  "Te amo muchísimo",
  "Quédate en mi aventura",
  "Me encantas",
  "Eres mi final feliz",
  "Contigo todo brilla",
  "Tu sonrisa cambia todo",
  "Eres mi checkpoint favorito",
  "Me haces sentir en casa",
  "Siempre elegiría volver a ti"
];

const secretLoveActions = {
  hug: {
    title: "Abrazo desbloqueado",
    text: "Te mando un abrazo de esos que no aprietan, pero sí acomodan el corazón.",
    image: "images/OIP (13).jpg",
    meter: 5
  },
  promise: {
    title: "Promesa bonita",
    text: "Prometo seguir encontrando formas pequeñas y enormes de recordarte cuánto te amo.",
    image: "images/shared image (36).jpg",
    meter: 6
  },
  star: {
    title: "Estrella para ti",
    text: "Si hoy necesitas una señal, aquí está: eres amada, elegida y profundamente especial.",
    image: "images/OIP (11).jpg",
    meter: 5
  }
};

const visualImages = [
  "images/OIP (1).jpg",
  "images/OIP (2).jpg",
  "images/OIP (10).jpg",
  "images/OIP (11).jpg",
  "images/OIP (13).jpg",
  "images/OIP (14).jpg",
  "images/shared image (31).jpg",
  "images/shared image (32).jpg",
  "images/shared image (33).jpg",
  "images/shared image (34).jpg",
  "images/shared image (35).jpg",
  "images/shared image (36).jpg"
];

const oracleDeck = [
  { image: "images/OIP (1).jpg", name: "Ternura", message: "Tu energía trae calma, cariño y una luz que se queda." },
  { image: "images/OIP (2).jpg", name: "Impulso", message: "Hay una chispa fuerte entre ustedes: velocidad, emoción y ganas de seguir." },
  { image: "images/OIP (10).jpg", name: "Secreto", message: "La página guarda un mensaje simple: eres más importante de lo que imaginas." },
  { image: "images/OIP (11).jpg", name: "Promesa", message: "Lo bonito no está solo en el inicio, también en elegir quedarse." },
  { image: "images/OIP (13).jpg", name: "Calma", message: "Incluso cuando todo corre rápido, contigo se siente hogar." },
  { image: "images/OIP (14).jpg", name: "Destino", message: "La lectura termina en algo brillante: esta historia quiere seguir creciendo." }
];

const stageModes = [
  {
    id: "sonic",
    label: "Sonic",
    image: "images/d9fre0k-e5b007f1-835c-4e63-a82e-1b2111b9bc7c.gif",
    caption: "Sonic abre la historia con energía, cariño y movimiento."
  },
  {
    id: "shadow",
    label: "Shadow",
    image: "images/OIP (8).jpg",
    caption: "Shadow llega con misterio y cariño profundo al escenario."
  },
  {
    id: "romance",
    label: "Sorpresa",
    image: "images/OIP (9).jpg",
    caption: "Un pequeño recordatorio de que esta página existe porque te amo mucho."
  }
];

const backgrounds = [
  "images/bckground.jpg",
  "images/bckground2.jpg",
  "images/bckr3.jpg",
  "images/bckgound 4.jpg",
  "images/bkrgound 5.jpg"
];

const audioTracks = [
  { name: "Marble Zone", src: "images/Sonic The Hedgehog OST - Marble Zone.mp3" },
  { name: "Amor de Siempre", src: "images/CUCO - Amor de Siempre (Official Audio).mp3" },
  { name: "Labios Rotos", src: "images/Labios Rotos - Zoé  Letra..mp3" }
];

const carouselSlides = [
  { src: "images/shared image (31).jpg", title: "Sonic y tu esencia", caption: "Una imagen para cambiar la energía del escenario." },
  { src: "images/shared image (32).jpg", title: "Recuerdo brillante", caption: "Un detalle visual para llenar la página de cariño." },
  { src: "images/shared image (33).jpg", title: "Momento especial", caption: "Otra escena para que ningún rincón se sienta vacío." },
  { src: "images/shared image (34).jpg", title: "Velocidad y ternura", caption: "Todo corre, pero este amor se queda." },
  { src: "images/shared image (35).jpg", title: "Sonrisa desbloqueada", caption: "Una imagen para recordar que eres mi favorito." },
  { src: "images/shared image (36).jpg", title: "Final feliz", caption: "La historia siempre termina contigo." },
  { src: "images/OIP.jpg", title: "Sonic x Shadow", caption: "Un abrazo que hace brillar la página entera." },
  { src: "images/OIP (12).jpg", title: "Luz nocturna", caption: "Una escena suave para quedarse viendo." },
  { src: "images/OIP (3).jpg", title: "Noche de velocidad", caption: "Sonic y Shadow iluminan la noche." },
  { src: "images/OIP (4).jpg", title: "Sombras brillantes", caption: "Un estilo oscuro y cálido para la carta." },
  { src: "images/OIP (5).jpg", title: "Corazones veloces", caption: "Una escena para recordar que somos más." },
  { src: "images/OIP (6).jpg", title: "Cielo Sonadow", caption: "Una atmósfera suave para soñar." },
  { src: "images/OIP (7).jpg", title: "Mirada compartida", caption: "Un momento íntimo entre Sonic y Shadow." },
  { src: "images/OIP (8).jpg", title: "Brisa Sonadow", caption: "Una escena suave para el corazón." },
  { src: "images/OIP (9).jpg", title: "Destino", caption: "Un recuerdo que se siente eterno." },
  { src: "images/OIP (1).jpg", title: "Mirada suave", caption: "Una imagen nueva para que la historia tenga más rincones bonitos." },
  { src: "images/OIP (2).jpg", title: "Energía azul", caption: "Un destello extra para la página y para tu corazón." },
  { src: "images/OIP (10).jpg", title: "Carta secreta", caption: "Una escena que se siente como un mensaje escondido." },
  { src: "images/OIP (11).jpg", title: "Promesa brillante", caption: "Un recuerdo con brillo para acompañar la dedicatoria." },
  { src: "images/OIP (13).jpg", title: "Momento tierno", caption: "Una imagen extra para que la página se sienta más completa." },
  { src: "images/OIP (14).jpg", title: "Destino brillante", caption: "Otro destello bonito para cerrar la galería." }
];

const surprises = [
  { icon: "💙", text: "Te amo con todo mi corazón" },
  { icon: "⚡", text: "Tu energía me enamora" },
  { icon: "💛", text: "Eres mi anillo dorado favorito" },
  { icon: "🌿", text: "Contigo todo se siente Green Hill" },
  { icon: "✨", text: "Brillas más que todo este universo" },
  { icon: "🎮", text: "Juntos siempre ganamos" },
  { icon: "💕", text: "Eres mi final feliz" }
];

function showToast(text, icon = "", type = "surprise") {
  if (!toastContainer) return;

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = `${icon ? `${icon} ` : ""}${text}`;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(-6px)";
    toast.style.transition = "all 0.25s ease";
    setTimeout(() => toast.remove(), 250);
  }, 2800);
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function updateLoveMeter(delta) {
  const previousLove = love;
  love = clamp(love + delta, 0, 100);
  if (loveMeterFill) loveMeterFill.style.width = `${love}%`;
  if (loveMeterText) loveMeterText.textContent = `${love}%`;
  if (love >= 100 && previousLove < 100 && !loveFinaleUnlocked) {
    triggerLoveFinale();
  }
}

function spawnFinaleHearts() {
  for (let i = 0; i < 28; i += 1) {
    setTimeout(() => {
      const heart = document.createElement("div");
      heart.className = "finale-heart";
      heart.textContent = i % 4 === 0 ? "S" : "♥";
      heart.style.left = `${Math.random() * 86 + 7}%`;
      heart.style.top = `${Math.random() * 58 + 26}%`;
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 3000);
    }, i * 70);
  }
}

function openLoveFinale() {
  if (!loveFinaleOverlay) return;
  loveFinaleOverlay.classList.remove("hidden");
  loveFinaleOverlay.setAttribute("aria-hidden", "false");
}

function closeLoveFinaleOverlay() {
  if (!loveFinaleOverlay) return;
  loveFinaleOverlay.classList.add("hidden");
  loveFinaleOverlay.setAttribute("aria-hidden", "true");
}

function openFinaleLetter() {
  if (loveLetterTitle) loveLetterTitle.textContent = "Mi corazón al 100%";
  if (loveLetterText) {
    loveLetterText.textContent = "Amor, si esta barra llegó al máximo es porque cada parte de esta página quiso decirte lo mismo: eres mi persona favorita, mi calma, mi emoción y mi aventura más bonita.";
  }
  if (loveLetterImage) loveLetterImage.src = "images/OIP (14).jpg";
  loveLetterOverlay?.classList.remove("hidden");
  loveLetterOverlay?.setAttribute("aria-hidden", "false");
  closeLoveFinaleOverlay();
}

function triggerLoveFinale() {
  loveFinaleUnlocked = true;
  document.body.classList.add("love-finale-active");
  loveMeterFill?.classList.add("complete");
  loveFinaleBanner?.classList.remove("hidden");
  if (dedicationText) {
    dedicationText.textContent = "Latido máximo desbloqueado: esta página acaba de guardar una sorpresa solo para ti.";
  }
  if (stageImage) stageImage.src = "images/OIP (14).jpg";
  if (stageLabel) stageLabel.textContent = "Latido máximo";
  if (stageCaption) stageCaption.textContent = "Llegaste al 100% y desbloqueaste una sorpresa hecha con todo mi amor.";
  showToast("Latido máximo desbloqueado", "💖", "love");
  spawnFinaleHearts();
  setTimeout(openLoveFinale, 420);
}

function showFloatingLove(text) {
  const note = document.createElement("div");
  note.className = "love-pop-card with-image";
  const message = text || floatingMessages[Math.floor(Math.random() * floatingMessages.length)];
  const img = document.createElement("img");
  const span = document.createElement("span");
  img.src = visualImages[Math.floor(Math.random() * visualImages.length)];
  img.alt = "";
  span.textContent = message;
  note.append(img, span);
  note.style.left = `${Math.random() * 58 + 18}%`;
  note.style.top = `${Math.random() * 48 + 18}%`;
  document.body.appendChild(note);
  setTimeout(() => note.remove(), 2500);
}

function showLoveLetter(index = null) {
  if (!loveLetterOverlay || !loveLetterTitle || !loveLetterText) return;
  const selectedIndex = index === null ? Math.floor(Math.random() * loveLetters.length) : index;
  const letter = loveLetters[selectedIndex] || loveLetters[0];
  letterIndex = selectedIndex;
  loveLetterTitle.textContent = letter.title;
  loveLetterText.textContent = letter.text;
  if (loveLetterImage) {
    loveLetterImage.src = visualImages[selectedIndex % visualImages.length];
  }
  loveLetterOverlay.classList.remove("hidden");
  loveLetterOverlay.setAttribute("aria-hidden", "false");
  showFloatingLove("Carta desbloqueada");
  updateLoveMeter(5);
}

function hideLoveLetter() {
  if (!loveLetterOverlay) return;
  loveLetterOverlay.classList.add("hidden");
  loveLetterOverlay.setAttribute("aria-hidden", "true");
}

function showNextLoveLetter() {
  letterIndex = (letterIndex + 1) % loveLetters.length;
  showLoveLetter(letterIndex);
}

function launchSecretLoveAction(actionName) {
  const action = secretLoveActions[actionName];
  if (!action) return;
  if (loveLetterTitle) loveLetterTitle.textContent = action.title;
  if (loveLetterText) loveLetterText.textContent = action.text;
  if (loveLetterImage) loveLetterImage.src = action.image;
  loveLetterOverlay?.classList.remove("hidden");
  loveLetterOverlay?.setAttribute("aria-hidden", "false");
  showFloatingLove(action.title);
  spawnFinaleHearts();
  updateLoveMeter(action.meter);
}

function setStage(mode) {
  const stage = stageModes.find((item) => item.id === mode) || stageModes[0];
  stageMode = stage.id;

  if (stageImage) stageImage.src = stage.image;
  if (stageLabel) stageLabel.textContent = stage.label;
  if (stageCaption) stageCaption.textContent = stage.caption;

  if (useSpriteBtn) useSpriteBtn.style.opacity = stageMode === "sonic" ? "1" : "0.78";
  if (useShadowBtn) useShadowBtn.style.opacity = stageMode === "shadow" ? "1" : "0.78";

  if (stageMode === "romance") {
    updateLoveMeter(8);
    showToast("Escena sorpresa activada", "💌", "love");
  }
}

function updateAudioStatus(name) {
  if (audioStatus) audioStatus.textContent = `Ahora reproduciendo: ${name}`;
}

function setAudioTrack(index) {
  if (!bgAudio || !audioTracks[index]) return;
  audioIndex = index;
  bgAudio.src = audioTracks[audioIndex].src;
  bgAudio.load();
  updateAudioStatus(audioTracks[audioIndex].name);
  // try to play the new track (may be blocked by autoplay policies until user interacts)
  bgAudio.play().then(() => {
    isPlaying = true;
    if (audioToggle) audioToggle.textContent = "Música: ON";
  }).catch(() => {
    // ignore play errors (will allow user to click to start)
  });
}

function switchAudioTrack() {
  audioIndex = (audioIndex + 1) % audioTracks.length;
  setAudioTrack(audioIndex);
  showToast(`Ahora reproduciendo ${audioTracks[audioIndex].name}`, "🎧", "success");
}

function showBackground(index) {
  if (!backgroundLayerA || !backgroundLayerB) return;
  const next = backgroundActive === 0 ? backgroundLayerB : backgroundLayerA;
  const current = backgroundActive === 0 ? backgroundLayerA : backgroundLayerB;
  next.style.backgroundImage = `url('${backgrounds[index]}')`;
  // apply a subtle motion animation for the incoming layer
  next.classList.add("bg-animate");
  // ensure the animation class is removed after it finishes to allow re-trigger
  setTimeout(() => next.classList.remove("bg-animate"), 16000);
  next.classList.remove("hidden");
  current.classList.add("hidden");
  backgroundActive = 1 - backgroundActive;
  backgroundIndex = index;
}

function switchBackground() {
  const nextIndex = (backgroundIndex + 1) % backgrounds.length;
  showBackground(nextIndex);
}

function updateCarousel(index) {
  if (!carouselSlides[index] || !galleryPreview || !galleryTitle || !galleryCaption) return;
  carouselIndex = index;
  galleryPreview.style.opacity = "0";
  setTimeout(() => {
    galleryPreview.src = carouselSlides[carouselIndex].src;
    galleryTitle.textContent = carouselSlides[carouselIndex].title;
    galleryCaption.textContent = carouselSlides[carouselIndex].caption;
    galleryPreview.style.opacity = "1";
  }, 250);
}

function nextCarousel() {
  updateCarousel((carouselIndex + 1) % carouselSlides.length);
}

function prevCarousel() {
  updateCarousel((carouselIndex - 1 + carouselSlides.length) % carouselSlides.length);
}

function updateGameDisplay() {
  if (gameScoreEl) gameScoreEl.textContent = String(gameScore);
  if (gameTimerEl) gameTimerEl.textContent = String(gameTimer);
}

function randomizeTarget() {
  if (!gameTarget || !gameBoard) return;
  const boardRect = gameBoard.getBoundingClientRect();
  const maxX = boardRect.width - gameTarget.offsetWidth - 20;
  const maxY = boardRect.height - gameTarget.offsetHeight - 20;
  const left = Math.max(12, Math.random() * maxX);
  const top = Math.max(12, Math.random() * maxY);
  gameTarget.style.left = `${left}px`;
  gameTarget.style.top = `${top}px`;
}

function endGame() {
  gameActive = false;
  clearInterval(gameInterval);
  gameInterval = null;
  if (startGameBtn) startGameBtn.textContent = "Jugar otra vez";
  if (gameTimerEl) gameTimerEl.textContent = String(0);
  showToast(`Juego terminado. Puntaje: ${gameScore}`, "🏁", "success");
}

function updateHeartGameDisplay() {
  if (heartScoreEl) heartScoreEl.textContent = String(heartScore);
  if (heartTimerEl) heartTimerEl.textContent = String(heartTimer);
}

function clearHeartTargets() {
  heartGameBoard?.querySelectorAll(".love-target").forEach((target) => target.remove());
}

function spawnHeartTarget() {
  if (!heartGameActive || !heartGameBoard) return;

  const target = document.createElement("button");
  const isBonus = Math.random() > 0.78;
  target.type = "button";
  target.className = `love-target${isBonus ? " bonus" : ""}`;
  target.textContent = isBonus ? "★" : "♥";
  target.setAttribute("aria-label", isBonus ? "Luz bonus" : "Corazón");

  const boardRect = heartGameBoard.getBoundingClientRect();
  const size = 58;
  const left = Math.max(12, Math.random() * (boardRect.width - size - 24));
  const top = Math.max(12, Math.random() * (boardRect.height - size - 42));
  target.style.left = `${left}px`;
  target.style.top = `${top}px`;

  target.addEventListener("click", (event) => {
    event.stopPropagation();
    if (!heartGameActive) return;
    heartScore += isBonus ? 3 : 1;
    updateLoveMeter(isBonus ? 4 : 2);
    updateHeartGameDisplay();
    showFloatingLove(isBonus ? "Luz bonus +3" : "Corazón atrapado");
    target.remove();
  });

  heartGameBoard.appendChild(target);
  setTimeout(() => target.remove(), isBonus ? 1450 : 1250);
}

function endHeartGame() {
  heartGameActive = false;
  clearInterval(heartGameInterval);
  clearInterval(heartSpawnInterval);
  heartGameInterval = null;
  heartSpawnInterval = null;
  clearHeartTargets();
  if (startHeartGameBtn) startHeartGameBtn.textContent = "Jugar otra vez";
  if (heartTimerEl) heartTimerEl.textContent = "0";
  showLoveLetter(heartScore >= 18 ? 3 : 1);
  showToast(`Juego de corazones terminado. Puntaje: ${heartScore}`, "💗", "love");
}

function startHeartGame() {
  if (!heartGameBoard) return;
  heartGameActive = true;
  heartScore = 0;
  heartTimer = 25;
  clearHeartTargets();
  updateHeartGameDisplay();
  if (startHeartGameBtn) startHeartGameBtn.textContent = "Atrapa rápido";

  clearInterval(heartGameInterval);
  clearInterval(heartSpawnInterval);
  heartSpawnInterval = setInterval(spawnHeartTarget, 680);
  heartGameInterval = setInterval(() => {
    heartTimer -= 1;
    updateHeartGameDisplay();
    if (heartTimer <= 0) {
      endHeartGame();
    }
  }, 1000);

  spawnHeartTarget();
  showFloatingLove("Atrapa los corazones");
}

function updateOracleDisplay() {
  if (oracleCountEl) oracleCountEl.textContent = String(oracleSelected.length);
  if (oracleMoodEl) {
    oracleMoodEl.textContent = oracleSelected.length >= 3 ? "Completa" : oracleSelected.length ? "Revelando" : "Esperando";
  }
}

function resetOracle() {
  oracleSelected = [];
  oracleCards.forEach((card) => {
    card.classList.remove("revealed");
    card.disabled = false;
    card.innerHTML = '<span class="oracle-back">?</span>';
  });
  if (oracleResult) oracleResult.textContent = "Escoge tres cartas para descubrir un mensaje secreto.";
  updateOracleDisplay();
}

function finishOracleReading() {
  const names = oracleSelected.map((item) => item.name).join(" + ");
  const message = oracleSelected.map((item) => item.message).join(" ");
  if (oracleResult) {
    oracleResult.textContent = `${names}: ${message}`;
  }
  if (loveLetterTitle) loveLetterTitle.textContent = "Lectura del corazón";
  if (loveLetterText) loveLetterText.textContent = message;
  if (loveLetterImage && oracleSelected[0]) loveLetterImage.src = oracleSelected[0].image;
  if (loveLetterOverlay) {
    loveLetterOverlay.classList.remove("hidden");
    loveLetterOverlay.setAttribute("aria-hidden", "false");
  }
  showFloatingLove("Lectura desbloqueada");
  updateLoveMeter(8);
}

function revealOracleCard(card) {
  if (!card || card.classList.contains("revealed") || oracleSelected.length >= 3) return;
  const index = Number(card.getAttribute("data-oracle"));
  const item = oracleDeck[index % oracleDeck.length];
  oracleSelected.push(item);
  card.classList.add("revealed");
  card.disabled = true;
  card.innerHTML = `<img src="${item.image}" alt="${item.name}" />`;
  updateOracleDisplay();
  showFloatingLove(item.name);

  if (oracleSelected.length === 3) {
    oracleCards.forEach((oracleCard) => {
      if (!oracleCard.classList.contains("revealed")) oracleCard.disabled = true;
    });
    setTimeout(finishOracleReading, 450);
  }
}

function updateSequenceDisplay() {
  if (sequenceLevelEl) sequenceLevelEl.textContent = String(sequenceLevel);
  if (sequenceScoreEl) sequenceScoreEl.textContent = String(sequenceScore);
}

function setSequenceStatus(text) {
  if (sequenceStatus) sequenceStatus.textContent = text;
}

function flashSequencePad(index) {
  const pad = sequencePads[index];
  if (!pad) return;
  pad.classList.add("active");
  setTimeout(() => pad.classList.remove("active"), 360);
}

function playSequence() {
  sequenceAcceptInput = false;
  playerSequenceIndex = 0;
  setSequenceStatus("Mira con atención la secuencia.");

  sequence.forEach((padIndex, order) => {
    setTimeout(() => {
      flashSequencePad(padIndex);
      if (order === sequence.length - 1) {
        setTimeout(() => {
          sequenceAcceptInput = true;
          setSequenceStatus("Tu turno: repite la secuencia.");
        }, 520);
      }
    }, 620 * order);
  });
}

function addSequenceRound() {
  sequenceLevel += 1;
  sequence.push(Math.floor(Math.random() * sequencePads.length));
  updateSequenceDisplay();
  playSequence();
}

function startSequenceGame() {
  if (!sequencePads.length) return;
  sequence = [];
  playerSequenceIndex = 0;
  sequenceLevel = 0;
  sequenceScore = 0;
  sequencePlaying = true;
  updateSequenceDisplay();
  if (startSequenceBtn) startSequenceBtn.textContent = "Reiniciar";
  setSequenceStatus("Preparando la primera secuencia...");
  setTimeout(addSequenceRound, 500);
}

function endSequenceGame() {
  sequencePlaying = false;
  sequenceAcceptInput = false;
  setSequenceStatus(`La secuencia terminó en nivel ${sequenceLevel}.`);
  showToast(`Juego de secuencia terminado. Nivel: ${sequenceLevel}`, "💙", "success");
  showLoveLetter(sequenceLevel >= 5 ? 4 : 2);
}

function handleSequencePad(index) {
  if (!sequencePlaying || !sequenceAcceptInput) return;
  flashSequencePad(index);

  if (sequence[playerSequenceIndex] !== index) {
    endSequenceGame();
    return;
  }

  playerSequenceIndex += 1;
  sequenceScore += 1;
  updateSequenceDisplay();
  updateLoveMeter(2);

  if (playerSequenceIndex >= sequence.length) {
    sequenceAcceptInput = false;
    showFloatingLove("Secuencia perfecta");
    setSequenceStatus("Perfecto. Nueva ronda en camino.");
    setTimeout(addSequenceRound, 900);
  }
}

function startGame() {
  gameActive = true;
  gameScore = 0;
  gameTimer = 20;
  if (startGameBtn) startGameBtn.textContent = "Jugando...";
  updateGameDisplay();
  randomizeTarget();

  clearInterval(gameInterval);
  gameInterval = setInterval(() => {
    gameTimer -= 1;
    updateGameDisplay();
    if (gameTimer <= 0) {
      endGame();
    }
  }, 1000);
}

function cycleStage() {
  currentStage = (currentStage + 1) % stageModes.length;
  setStage(stageModes[currentStage].id);
  showToast("Cambio de escena", "🎬", "success");
}

function spawnRing(originX, originY) {
  const ring = document.createElement("div");
  ring.className = "ring";
  const offsetX = (Math.random() - 0.5) * 280;
  const offsetY = (Math.random() - 1.2) * 240;
  ring.style.left = `${originX}px`;
  ring.style.top = `${originY}px`;
  document.body.appendChild(ring);

  requestAnimationFrame(() => {
    ring.style.opacity = "1";
    ring.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(1.15)`;
    ring.style.transition = "all 0.6s ease";
  });

  setTimeout(() => {
    ring.style.opacity = "0";
    ring.style.transform = `translate(${offsetX}px, ${offsetY - 30}px) scale(0.7)`;
  }, 280);

  setTimeout(() => ring.remove(), 900);
}

function applyGallerySelection(src, title, caption, toastLabel) {
  if (stageImage && src) stageImage.src = src;
  if (galleryPreview && src) galleryPreview.src = src;
  if (stageLabel && title) stageLabel.textContent = title;
  if (galleryTitle && title) galleryTitle.textContent = title;
  if (stageCaption && caption) stageCaption.textContent = caption;
  if (galleryCaption && caption) galleryCaption.textContent = caption;

  showToast(toastLabel || title || "Galería", "🖼️", "success");
  updateLoveMeter(2);
}

ringBtn?.addEventListener("click", (event) => {
  rings += 1;
  if (ringCount) ringCount.textContent = String(rings);

  const rect = event.currentTarget.getBoundingClientRect();
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;

  for (let i = 0; i < 4; i += 1) {
    setTimeout(() => spawnRing(originX, originY), i * 80);
  }

  updateLoveMeter(2);
  showFloatingLove();

  if (rings % 5 === 0) {
    const surprise = surprises[Math.floor(Math.random() * surprises.length)];
    showToast(surprise.text, surprise.icon, "surprise");
    showLoveLetter();
    updateLoveMeter(4);
  }
});

revealBtn?.addEventListener("click", () => {
  const msg = reveals[Math.floor(Math.random() * reveals.length)];
  if (dedicationText) dedicationText.textContent = msg;
  revealBtn.textContent = "Otra frase";
  showToast("Carta revelada", "💌", "love");
  showLoveLetter();
  updateLoveMeter(6);
});

spinDashBtn?.addEventListener("click", () => {
  speed = clamp(speed + 25, 0, 100);
  if (speedFill) speedFill.style.width = `${speed}%`;
  if (speedText) speedText.textContent = `${speed}%`;

  document.body.classList.add("boost");
  setTimeout(() => document.body.classList.remove("boost"), 450);

  showToast("¡Aceleración Sonic!", "⚡", "surprise");
  showFloatingLove("Mi corazón va rapidísimo");
  updateLoveMeter(3);

  if (speed >= 100 && spinDashBtn) {
    spinDashBtn.textContent = "Sonic Speed";
    spinDashBtn.disabled = true;
    showToast("Velocidad máxima alcanzada", "🔥", "surprise");
  }
});

themeToggle?.addEventListener("click", () => {
  isNight = !isNight;
  document.body.classList.toggle("dark", isNight);
  themeToggle.textContent = isNight ? "Modo diurno" : "Modo nocturno";
  showToast(isNight ? "Modo nocturno activado" : "Modo diurno activado", isNight ? "🌙" : "☀️", "success");
  showFloatingLove(isNight ? "La noche se volvió más suave" : "El día volvió a brillar");
  updateLoveMeter(2);
});

function tryAutoPlay() {
  if (!bgAudio || audioAttempted || isPlaying) return;

  audioAttempted = true;
  bgAudio.volume = 0.5;
  const playPromise = bgAudio.play();

  if (playPromise !== undefined) {
    playPromise
      .then(() => {
        isPlaying = true;
        if (audioToggle) audioToggle.textContent = "Música: ON";
        showToast("Música de fondo activada", "🎵", "success");
      })
      .catch(() => {
        bgAudio.muted = false;
      });
  }
}

useSpriteBtn?.addEventListener("click", () => {
  setStage("sonic");
  updateLoveMeter(1);
});
useShadowBtn?.addEventListener("click", () => {
  setStage("shadow");
  showToast("Shadow activado", "🖤", "success");
  updateLoveMeter(1);
});

audioToggle?.addEventListener("click", () => {
  if (!bgAudio) return;
  if (bgAudio.paused) {
    bgAudio.play().catch(() => {});
    audioToggle.textContent = "Música: ON";
    showToast("Música activada", "🎶", "success");
  } else {
    bgAudio.pause();
    audioToggle.textContent = "Música: OFF";
    showToast("Música en pausa", "🔇", "success");
  }
});

carouselNextBtn?.addEventListener("click", nextCarousel);
carouselPrevBtn?.addEventListener("click", prevCarousel);
popupLetterBtn?.addEventListener("click", () => showLoveLetter());
closeLoveLetter?.addEventListener("click", hideLoveLetter);
nextLoveLetter?.addEventListener("click", showNextLoveLetter);
loveLetterOverlay?.addEventListener("click", (event) => {
  if (event.target === loveLetterOverlay) hideLoveLetter();
});
closeLoveFinale?.addEventListener("click", closeLoveFinaleOverlay);
finaleLetterBtn?.addEventListener("click", openFinaleLetter);
loveFinaleBanner?.addEventListener("click", openLoveFinale);
loveFinaleOverlay?.addEventListener("click", (event) => {
  if (event.target === loveFinaleOverlay) closeLoveFinaleOverlay();
});

  videoOne?.addEventListener("play", () => {
    showToast("Video en reproducción", "🎥", "success");
  });

  videoTwo?.addEventListener("play", () => {
    showToast("Video en reproducción", "🎥", "success");
  });

surpriseStageBtn?.addEventListener("click", () => {
  cycleStage();
});

cycleStageBtn?.addEventListener("click", () => {
  cycleStage();
});

videoOne?.addEventListener("play", () => {
  showToast("Video en reproducción", "🎥", "success");
});

videoTwo?.addEventListener("play", () => {
  showToast("Video en reproducción", "🎥", "success");
});

startGameBtn?.addEventListener("click", () => {
  startGame();
});

startHeartGameBtn?.addEventListener("click", () => {
  startHeartGame();
});

resetOracleBtn?.addEventListener("click", resetOracle);

oracleCards.forEach((card) => {
  card.addEventListener("click", () => revealOracleCard(card));
});

loveActionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    launchSecretLoveAction(button.getAttribute("data-love-action"));
  });
});

startSequenceBtn?.addEventListener("click", () => {
  startSequenceGame();
});

sequencePads.forEach((pad) => {
  pad.addEventListener("click", () => {
    handleSequencePad(Number(pad.getAttribute("data-pad")));
  });
});

gameTarget?.addEventListener("click", (event) => {
  if (!gameActive) return;
  event.stopPropagation();
  gameScore += 1;
  updateLoveMeter(2);
  updateGameDisplay();
  randomizeTarget();
  showToast("¡Anillo atrapado!", "💛", "success");
});

galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    const src = item.getAttribute("data-src");
    const title = item.getAttribute("data-title") || "Galería";
    const caption = item.getAttribute("data-caption") || "Un recuerdo bonito para la historia.";
    applyGallerySelection(src, title, caption, title);
  });
});

memoryCards.forEach((card) => {
  card.addEventListener("click", () => {
    const src = card.getAttribute("data-src");
    const title = card.getAttribute("data-title") || "Recuerdo";
    const caption = card.getAttribute("data-caption") || "Un detalle para sonreír.";
    applyGallerySelection(src, title, caption, title);
  });
});

window.addEventListener("load", () => {
  setStage("sonic");
  if (dedicationText) {
    dedicationText.textContent = "Pulsa “Revelar carta” para descubrir una dedicatoria especial.";
  }
  if (speedFill) speedFill.style.width = "0%";
  if (speedText) speedText.textContent = "0%";
  if (loveMeterFill) loveMeterFill.style.width = "0%";
  loveMeterFill?.classList.remove("complete");
  loveFinaleBanner?.classList.add("hidden");
  if (loveMeterText) loveMeterText.textContent = "0%";
  if (galleryPreview && galleryTitle && galleryCaption) {
    galleryPreview.src = "images/shared image (31).jpg";
    galleryTitle.textContent = "Sonic y tu esencia";
    galleryCaption.textContent = "Una imagen para cambiar la energía del escenario.";
  }
  if (audioToggle) audioToggle.textContent = "Música: OFF";
  updateGameDisplay();
  updateHeartGameDisplay();
  updateOracleDisplay();
  updateSequenceDisplay();
  randomizeTarget();
  tryAutoPlay();
  showBackground(0);
  setAudioTrack(0);
  // switch audio only when the track ends
  if (bgAudio) {
    bgAudio.addEventListener("ended", switchAudioTrack);
  }
  // enable smooth automatic background rotation every 15s
  if (backgroundInterval) clearInterval(backgroundInterval);
  backgroundInterval = setInterval(switchBackground, 15000);
  carouselInterval = setInterval(nextCarousel, 9000);
  updateCarousel(0);
  showToast("Bienvenida mi amor", "❤️", "love");
  setTimeout(() => showFloatingLove("Hay cartitas escondidas para ti"), 1200);
});

document.addEventListener(
  "click",
  () => {
    if (!bgAudio || audioAttempted || isPlaying) return;
    bgAudio.volume = 0.5;
    bgAudio.play().catch(() => {});
  },
  { once: true }
);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    hideLoveLetter();
    closeLoveFinaleOverlay();
  }
});
