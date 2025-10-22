const panels = document.querySelectorAll('.panel');

// click to expand
panels.forEach((panel) => {
  panel.addEventListener('click', () => {
    removeActiveClasses();
    panel.classList.add('active');
  });
});

function removeActiveClasses() {
  panels.forEach((panel) => panel.classList.remove('active'));
}

// OPTIONAL: auto-slide every 5 seconds
let current = 0;
const autoSlide = true; // set to false if you don’t want autoplay
const slideDelay = 5000;

if (autoSlide) {
  setInterval(() => {
    current++;
    if (current >= panels.length) current = 0;
    removeActiveClasses();
    panels[current].classList.add('active');
  }, slideDelay);
}
