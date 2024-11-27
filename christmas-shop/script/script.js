const btnBurger = document.querySelector('.header_burger');
const menu = document.querySelector('.header-container_menu');
const closeBurger = document.querySelector('.header_burger');
const firstLineBurgerMenu = document.querySelector('.burger_line_first');
const secondLineBurgerMenu = document.querySelector('.burger_line_second');
const linkInBurgers = document.getElementsByTagName('li');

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