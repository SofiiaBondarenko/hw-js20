//1

const galleryRef = document.querySelector('.gallery');
galleryRef.tabIndex = 0

window.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight') {
    galleryRef.scrollLeft += 320;
    event.preventDefault();
  } else if (event.key === 'ArrowLeft') {
    galleryRef.scrollLeft -= 320;
    event.preventDefault();
  }
});



//2


const inputRef = document.querySelector('#controls input');
const renderRef = document.querySelector('[data-action="render"]');
const destroyRef = document.querySelector('[data-action="destroy"]');
const boxes = document.querySelector('#boxes');

function getRandomRgbColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

function createBoxes(amount) {
  let size = 30;
  for (let i = 0; i < amount; i += 1) {
    const box = document.createElement('div');
    
    box.style.width = `${size}px`;
    box.style.height = `${size}px`;
    box.style.backgroundColor = getRandomRgbColor();
    box.style.margin = '5px';
    box.style.borderRadius = '50%';
    
      
    boxes.appendChild(box);
    
    size += 10; 
  }
}

function destroyBoxes() {
  boxes.innerHTML = ''; 
}


renderRef.addEventListener('click', () => {
  const amount = Number(inputRef.value);
    destroyBoxes();
    createBoxes(amount);
});


destroyRef.addEventListener('click', () => {
  destroyBoxes();
  inputRef.value = '';
});
