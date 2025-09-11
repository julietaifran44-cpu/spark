function openNav() {
    document.getElementById("navHamg").style.width = "100%";

    const botonAbrir = document.getElementById('botonNavAbrirImg');
    botonAbrir.style.visibility = 'hidden';
  }
  
  /* Close when someone clicks on the "x" symbol inside the overlay */
  function closeNav() {
    document.getElementById("navHamg").style.width = "0%";
    
    setTimeout(() => {
        const botonAbrir = document.getElementById('botonNavAbrirImg');
    botonAbrir.style.visibility = 'visible';
      }, "200");
        
}

function ocultarInicio(){
  const inicio = document.getElementById("inicio");

  setTimeout(() => {
  inicio.style.display = 'none';
  }, "500");
}

const slider = document.querySelector('.contenedorSlider')
const tarjetas = document.querySelector('.tarjetasTodo')

let isPressed = false;
let cursorX;

slider.addEventListener("mousedown", (e) => {
    isPressed = true;
    cursorX = e.offsetX - tarjetas.offsetLeft;
    slider.style.cursor = "grabbing";
});

slider.addEventListener("mousemove", (e) => {
   if (!isPressed) return;
   e.preventDefault();
   tarjetas.style.left = `${e.offsetX - cursorX}px`;
   boundSlides();
});

window.addEventListener("mouseup", () => {
    isPressed = false;
});

function boundSlides() {
  const containerRect = slider.getBoundingClientRect();
  const cardsRect = tarjetas.getBoundingClientRect();

  if (parseInt(tarjetas.style.left) > 0) {
    tarjetas.style.left = 0;
  } else if (cardsRect.right < containerRect.right) {
    tarjetas.style.left = `-${cardsRect.width - containerRect.width}px`;
  }
} 

