const btnBurger = document.querySelector('.header_burger');
const menu = document.querySelector('.header-container_menu');
const closeBurger = document.querySelector('.header_burger');
const firstLineBurgerMenu = document.querySelector('.burger_line_first');
const secondLineBurgerMenu = document.querySelector('.burger_line_second');
const linkInBurgers = document.getElementsByTagName('li');
const daysUntilNewYear = document.querySelector('.days');
const hoursUntilNewYear = document.querySelector('.hours');
const mimutesUntilNewYear = document.querySelector('.minutes');
const secondsUntilNewYear = document.querySelector('.seconds')

//Burger
function burgerOpenClose () {
  if (menu.classList.contains('header-container_menu-active')) {
    menu.classList.remove('header-container_menu-active');
  } else {
    menu.classList.add('header-container_menu-active');
  }
  if (closeBurger.classList.contains('header_burger-close') &&
    firstLineBurgerMenu.classList.contains('burger_line_first-repeat') &&
    secondLineBurgerMenu.classList.contains('burger_line_second-repeat')) {
    closeBurger.classList.remove('header_burger-close');
    firstLineBurgerMenu.classList.remove('burger_line_first-repeat');
    secondLineBurgerMenu.classList.remove('burger_line_second-repeat');
  } else {
    closeBurger.classList.add('header_burger-close');
    firstLineBurgerMenu.classList.add('burger_line_first-repeat');
    secondLineBurgerMenu.classList.add('burger_line_second-repeat');
  }    
}

btnBurger.addEventListener('click', () => {
  burgerOpenClose();
});

Object.values(linkInBurgers).forEach(linkInBurger => {
  linkInBurger.addEventListener('click', () => {
    burgerOpenClose();
  })
});

// Timer
const currentYear = new Date().getFullYear();
const nextYear = new Date(`January 01 ${currentYear + 1} 00:00:00`);
setInterval(() => {
  countdownToNewYear();
}, 1000);

function countdownToNewYear() {
  const currentTime = new Date();
  const leftTime = nextYear - currentTime;

  const leftDays = Math.floor(leftTime / 1000 / 60 / 60 / 24);
  const leftHours = Math.floor(leftTime / 1000 / 60 / 60) % 24;
  const leftMinutes = Math.floor(leftTime / 1000 / 60) % 60;
  const leftSeconds = Math.floor(leftTime / 1000) % 60;
  
  daysUntilNewYear.innerHTML = leftDays;
  hoursUntilNewYear.innerHTML = leftHours;
  mimutesUntilNewYear.innerHTML = leftMinutes;
  secondsUntilNewYear.innerHTML = leftSeconds; 
}
countdownToNewYear();