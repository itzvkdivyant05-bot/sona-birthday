const pages = document.querySelectorAll('.page');
const nextBtns = document.querySelectorAll('.next-btn');

let currentPage = 0;

nextBtns.forEach(btn => {
  btn.addEventListener('click', () => {

    if(currentPage < pages.length - 1){
      pages[currentPage].classList.remove('active');
      currentPage++;
      pages[currentPage].classList.add('active');
    }
  });
});


// Falling roses
const roseContainer = document.querySelector('.rose-container');

function createRose(){

  const rose = document.createElement('div');
  rose.classList.add('rose');

  rose.innerHTML = '🌹';

  rose.style.left = Math.random() * 100 + 'vw';
  rose.style.fontSize = (Math.random() * 25 + 20) + 'px';
  rose.style.animationDuration = (Math.random() * 5 + 5) + 's';

  roseContainer.appendChild(rose);

  setTimeout(() => {
    rose.remove();
  },10000);
}

setInterval(createRose,250);