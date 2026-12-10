const form = document.querySelector('#timer-form');
const nameInput = document.querySelector('#timer-name');
const secondsInput = document.querySelector('#timer-seconds');
const errorMessage = document.querySelector('#form-error');
const emptyMessage = document.querySelector('#empty-message');
const timerList = document.querySelector('#timer-list');

function twoDigits(number) {
  if (number < 10) {
    return '0' + number;
  }
  return String(number);
}

function formatTime(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor(totalSeconds / 60) % 60;
  const seconds = totalSeconds % 60;

  return twoDigits(hours) + ':' + twoDigits(minutes) + ':' + twoDigits(seconds);
}

function addTimer(name, duration) {
  const card = document.createElement('article');
  card.className = 'timer-card';
  card.innerHTML = `
    <h3 class="timer-name"></h3>
    <p class="timer-time">00:00:00</p>
    <p class="timer-status"></p>
    <progress class="timer-progress" value="0" aria-label="Прогрес таймера"></progress>
    <div class="timer-buttons">
      <button class="pause-button" type="button">Пауза</button>
      <button class="reset-button" type="button">Скинути</button>
      <button class="delete-button" type="button">Видалити</button>
    </div>
  `;

  const time = card.querySelector('.timer-time');
  const status = card.querySelector('.timer-status');
  const progress = card.querySelector('.timer-progress');
  const pauseButton = card.querySelector('.pause-button');
  const resetButton = card.querySelector('.reset-button');
  const deleteButton = card.querySelector('.delete-button');

  card.querySelector('.timer-name').textContent = name;
  progress.max = duration;

  const durationMs = duration * 1000;
  let remainingMs = durationMs;
  let endTime;
  let intervalId = null;

  function showTime() {
    const secondsLeft = Math.ceil(remainingMs / 1000);
    time.textContent = formatTime(secondsLeft);
    progress.value = duration - secondsLeft;
  }

  function stopTimer() {
    clearInterval(intervalId);
    intervalId = null;
  }

  function updateTimer() {
    remainingMs = Math.max(0, endTime - Date.now());
    showTime();

    if (remainingMs === 0) {
      stopTimer();
      status.textContent = 'Завершено';
      pauseButton.disabled = true;
    }
  }

  function startTimer() {
    endTime = Date.now() + remainingMs;
    intervalId = setInterval(updateTimer, 200);
    status.textContent = 'Відлік триває';
    pauseButton.textContent = 'Пауза';
  }

  pauseButton.addEventListener('click', function () {
    if (intervalId === null) {
      startTimer();
      return;
    }

    updateTimer();
    if (remainingMs === 0) {
      return;
    }

    stopTimer();
    status.textContent = 'На паузі';
    pauseButton.textContent = 'Продовжити';
  });

  resetButton.addEventListener('click', function () {
    stopTimer();
    remainingMs = durationMs;
    showTime();
    status.textContent = 'На паузі';
    pauseButton.textContent = 'Продовжити';
    pauseButton.disabled = false;
  });

  deleteButton.addEventListener('click', function () {
    stopTimer();
    card.remove();
    emptyMessage.hidden = timerList.children.length > 0;
  });

  timerList.prepend(card);
  emptyMessage.hidden = true;
  showTime();
  startTimer();
}

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const duration = Number(secondsInput.value);

  if (name === '' || !Number.isSafeInteger(duration) || duration < 1) {
    errorMessage.textContent = 'Введи назву і цілу кількість секунд, більшу за нуль.';
    return;
  }

  addTimer(name, duration);
  errorMessage.textContent = '';
  form.reset();
});
