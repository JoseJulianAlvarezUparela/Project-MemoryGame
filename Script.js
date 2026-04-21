// =======================
// SELECCIÓN DE ELEMENTOS DEL DOM
// =======================

const moves = document.getElementById("moves-count"); // Muestra los movimientos
const timeValue = document.getElementById("time"); // Muestra el tiempo
const startBtn = document.getElementById("start"); // Botón iniciar
const stopBtn = document.getElementById("stop"); // Botón detener
const gameContainer = document.querySelector(".game-container"); // Contenedor del juego
const result = document.getElementById("result"); // Resultado final (CORREGIDO)
const controls = document.querySelector(".controls-container"); // Controles

// =======================
// VARIABLES GLOBALES
// =======================

let cards; // Lista de cartas
let interval; // Intervalo del temporizador
let firstCard = false; // Primera carta seleccionada
let secondCard = false; // Segunda carta seleccionada
let firstCardValue = ""; // Valor de la primera carta

// =======================
// DATOS DEL JUEGO (IMÁGENES)
// =======================

const items = [
  { name: "bee", image: "./assets/bee.png" },
  { name: "crocodile", image: "./assets/crocodile.png" },
  { name: "macaw", image: "./assets/macaw.png" },
  { name: "gorilla", image: "./assets/gorilla.png" },
  { name: "tiger", image: "./assets/tiger.png" },
  { name: "monkey", image: "./assets/monkey.png" },
  { name: "chameleon", image: "./assets/chameleon.png" },
  { name: "piranha", image: "./assets/piranha.png" },
  { name: "anaconda", image: "./assets/anaconda.png" },
  { name: "sloth", image: "./assets/sloth.png" },
  { name: "cockatoo", image: "./assets/cockatoo.png" },
  { name: "toucan", image: "./assets/toucan.png" },
];

// =======================
// VARIABLES DE ESTADO
// =======================

let seconds = 0;
let minutes = 0;
let movesCount = 0;
let winCount = 0;

// =======================
// TEMPORIZADOR
// =======================

const timeGenerator = () => {
  seconds += 1; // Aumenta segundos

  // Si llega a 60, suma un minuto
  if (seconds >= 60) {
    minutes += 1;
    seconds = 0;
  }

  // Formato de 2 dígitos
  let secondsValue = seconds < 10 ? `0${seconds}` : seconds;
  let minutesValue = minutes < 10 ? `0${minutes}` : minutes;

  // Mostrar en pantalla
  timeValue.innerHTML = `<span>Time:</span>${minutesValue}:${secondsValue}`;
};

// =======================
// CONTADOR DE MOVIMIENTOS
// =======================

const movesCounter = () => {
  movesCount += 1; // Incrementa movimientos
  moves.innerHTML = `<span>Moves:</span>${movesCount}`;
};

// =======================
// GENERAR CARTAS ALEATORIAS
// =======================

const generateRandom = (size = 4) => {
  let tempArray = [...items]; // Copia de items
  let cardValues = []; // Cartas seleccionadas

  size = (size * size) / 2; // Número de parejas

  for (let i = 0; i < size; i++) {
    const randomIndex = Math.floor(Math.random() * tempArray.length);
    cardValues.push(tempArray[randomIndex]); // Agrega carta
    tempArray.splice(randomIndex, 1); // Elimina para no repetir
  }

  return cardValues;
};

// =======================
// CREAR TABLERO
// =======================

const matrixGenerator = (cardValues, size = 4) => {
  gameContainer.innerHTML = ""; // Limpia tablero

  // Duplica cartas para crear parejas
  cardValues = [...cardValues, ...cardValues];

  // Mezcla aleatoriamente
  cardValues.sort(() => Math.random() - 0.5);

  // Genera HTML de cada carta
  for (let i = 0; i < size * size; i++) {
    gameContainer.innerHTML += `
      <div class="card-container" data-card-value="${cardValues[i].name}">
        <div class="card-before">?</div>
        <div class="card-after">
          <img src="${cardValues[i].image}" class="image"/>
        </div>
      </div>
    `;
  }

  // Define el grid
  gameContainer.style.gridTemplateColumns = `repeat(${size}, auto)`;

  // Selecciona cartas (AHORA SÍ existen)
  cards = document.querySelectorAll(".card-container");

  // Evento click para cada carta
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      // Solo si no está emparejada
      if (!card.classList.contains("matched")) {
        card.classList.add("flipped"); // Voltea carta

        // Primera carta
        if (!firstCard) {
          firstCard = card;
          firstCardValue = card.getAttribute("data-card-value");
        } else {
          // Segunda carta
          movesCounter();

          secondCard = card;
          let secondCardValue = card.getAttribute("data-card-value");

          // Si coinciden
          if (firstCardValue === secondCardValue) {
            firstCard.classList.add("matched");
            secondCard.classList.add("matched");

            firstCard = false;
            winCount += 1;

            // Si gana
            if (winCount === cardValues.length / 2) {
              result.innerHTML = `
                <h2>You Won 🎉</h2>
                <h4>Moves: ${movesCount}</h4>
              `;
              stopGame();
            }
          } else {
            // Si no coinciden
            let [tempFirst, tempSecond] = [firstCard, secondCard];

            firstCard = false;
            secondCard = false;

            // Voltea de nuevo después de 1 segundo
            setTimeout(() => {
              tempFirst.classList.remove("flipped");
              tempSecond.classList.remove("flipped");
            }, 1000);
          }
        }
      }
    });
  });
};

// =======================
// INICIAR JUEGO
// =======================

startBtn.addEventListener("click", () => {
  movesCount = 0;
  seconds = 0;
  minutes = 0;

  // Oculta botones
  controls.classList.add("hide");
  stopBtn.classList.remove("hide");
  startBtn.classList.add("hide");

  // Inicia tiempo
  interval = setInterval(timeGenerator, 1000);

  // Reinicia movimientos
  moves.innerHTML = `<span>Moves:</span>${movesCount}`;

  initializer(); // Inicia juego
});

// =======================
// DETENER JUEGO
// =======================

stopBtn.addEventListener(
  "click",
  (stopGame = () => {
    controls.classList.remove("hide");
    stopBtn.classList.add("hide");
    startBtn.classList.remove("hide");

    clearInterval(interval); // Detiene tiempo
  })
);

// =======================
// INICIALIZADOR
// =======================

const initializer = () => {
  result.innerText = ""; // Limpia resultado
  winCount = 0;
  firstCard = false;
  secondCard = false;

  let cardValues = generateRandom(); // Genera cartas
  matrixGenerator(cardValues); // Crea tablero
};