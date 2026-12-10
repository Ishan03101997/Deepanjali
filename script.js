const welcomeScreen = document.getElementById('welcomeScreen');
const questionScreen = document.getElementById('questionScreen');
const videoScreen = document.getElementById('videoScreen');
const nameInput = document.getElementById('nameInput');
const nameError = document.getElementById('nameError');
const continueBtn = document.getElementById('continueBtn');
const uglyBtn = document.getElementById('uglyBtn');
const beautifulBtn = document.getElementById('beautifulBtn');
const funnyMessage = document.getElementById('funnyMessage');
const choiceArea = document.getElementById('choiceArea');
const birthdayVideo = document.getElementById('birthdayVideo');
const replayBtn = document.getElementById('replayBtn');

let visitorName = 'Beautiful';
let noClicks = 0;

continueBtn.addEventListener('click', () => {
  const typedName = nameInput.value.trim();
  if (!typedName) {
    nameError.textContent = 'Please enter your name first, birthday star! 💗';
    nameInput.focus();
    return;
  }
  visitorName = typedName;
  document.getElementById('personalGreeting').textContent = `Hey, ${visitorName}! 💕`;
  welcomeScreen.classList.add('hidden');
  questionScreen.classList.remove('hidden');
});

nameInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') continueBtn.click();
});

function moveUglyButton() {
  const area = choiceArea.getBoundingClientRect();
  const button = uglyBtn.getBoundingClientRect();
  const maxX = Math.max(0, area.width - button.width);
  const maxY = Math.max(0, area.height - button.height);
  uglyBtn.style.position = 'absolute';
  uglyBtn.style.left = `${Math.random() * maxX}px`;
  uglyBtn.style.top = `${Math.random() * maxY}px`;
}

uglyBtn.addEventListener('click', () => {
  noClicks += 1;
  moveUglyButton();

  if (noClicks >= 5) {
    funnyMessage.textContent = "DON'T MESS WITH ME! 😤 You are beautiful. Just click on “I AM BEAUTIFUL”! 😡💕";
  } else if (noClicks >= 2) {
    funnyMessage.textContent = "Nope nope nope! That answer is not allowed! 🙄💗";
  } else {
    funnyMessage.textContent = "Are you sure? I don't think so! Try again... 😌";
  }
});

beautifulBtn.addEventListener('click', () => {
  questionScreen.classList.add('hidden');
  videoScreen.classList.remove('hidden');
  birthdayVideo.pause();
  birthdayVideo.currentTime = 0;
});

replayBtn.addEventListener('click', () => {
  birthdayVideo.currentTime = 0;
  birthdayVideo.play().catch(() => {});
});
