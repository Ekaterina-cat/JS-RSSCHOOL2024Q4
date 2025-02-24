const btnBurger = document.querySelector('.header_burger');
const menu = document.querySelector('.header-container_menu');
const closeBurger = document.querySelector('.header_burger');
const firstLineBurgerMenu = document.querySelector('.burger_line_first');
const secondLineBurgerMenu = document.querySelector('.burger_line_second');
const linkInBurgers = document.getElementsByTagName('li');
const btnSwitchGifts = document.querySelectorAll('.gift-tab');
const cardGifts = document.querySelectorAll('.block-cards_card');
const modalWindow = document.querySelector('.modal-window');
const modalImg = document.querySelector('.modal-window_conteiner-img');
const categoryGiftModal = document.querySelector('.modal-window_text');
const titleGiftModal = document.querySelector('.modal-window_title');
const descriptionModal = document.querySelector('.modal-window_info');
const modalRatingLive = document.querySelector('.rating-live');
const modalRatingCreate = document.querySelector('.rating-create');
const modalRatingLove = document.querySelector('.rating-love');
const modalRatingDream = document.querySelector('.rating-dream');
const modalSnowLive = document.querySelector('.snow-live');
const modalSnowCreate = document.querySelector('.snow-create');
const modalSnowLove = document.querySelector('.snow-love');
const modalSnowDream = document.querySelector('.snow-dream');
const btnCloseModal = document.querySelector('.modal-window_conteiner-close');
const btnScrollingUp = document.querySelector(".btn-scrolling-up");
const btnSliders = document.querySelectorAll('.section-slider-container_switch-btn');


//Burger
function burgerOpenClose () {
  if (menu.classList.contains('header-container_menu-active')) {
    menu.classList.remove('header-container_menu-active');
    document.body.style.overflowY = null;
    document.body.style.height = null;
  } else {
    menu.classList.add('header-container_menu-active');
    document.body.style.overflowY = 'hidden';
    document.body.style.height = '100vh';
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

//Implementation Of Tabs

btnSwitchGifts.forEach(btnSwitchGift => {
  btnSwitchGift.addEventListener('click', () => {
    btnSwitchGift.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'
    btnSwitchGifts.forEach(notActiveBtn => {
      if (notActiveBtn !== btnSwitchGift) {
        notActiveBtn.style.backgroundColor = 'inherit';
      }
    });
    for (let i = 0; i < cardGifts.length; i++) {
      if (cardGifts[i].style.display = 'none') {
        cardGifts[i].style.display = 'block';
      }
      let category = cardGifts[i].childNodes[2].nextElementSibling.firstElementChild.innerHTML;
      if (!(String(btnSwitchGift.innerHTML).toUpperCase() === String(category).toUpperCase())) {
        cardGifts[i].style.display = 'none';
        document.querySelector('.section-gifts').style.height = 'auto';
        document.querySelector('.section-gifts-block').style.height = 'auto';
        document.querySelector('.section-gifts-block_title').style.marginBottom = '1.8%';
        document.querySelector('.section-gifts-block_tabs').style.marginBottom = '1.8%';
      }
      if (btnSwitchGift.innerHTML === 'all'){
        cardGifts[i].style.display = 'block';
      }
    }
  }) 
});

//Modal Window
let url = "https://raw.githubusercontent.com/rolling-scopes-school/tasks/refs/heads/master/tasks/christmas-shop/gifts.json";
let arrJSON = new XMLHttpRequest();
arrJSON.open("GET", url);
arrJSON.responseType = 'json';
arrJSON.send();
arrJSON.onload = function () {
  let infoCard = arrJSON.response;
  modalWindowInfo(infoCard)
  randomInfoCard(infoCard)
}

let numRepeatImgCreate;
let numRepeatImgDream;
let numRepeatImgLive;
let numRepeatImgLove;

function modalWindowInfo(jsonObj) {
  for (let i = 0; i < jsonObj.length; i++) {
    let textJsonObj = jsonObj[i].name;
    for (let j = 0; j < cardGifts.length; j++) {
      cardGifts[j].addEventListener('click', () => {
        let textCards = cardGifts[j].childNodes[2].nextElementSibling.lastElementChild.innerHTML;
        if (String(textJsonObj).toLowerCase() === String(textCards).toLowerCase()) {
          modalWindow.style.display = 'block';
          document.body.style.overflowY = 'hidden';
          document.body.style.height = '100vh';
          categoryGiftModal.innerHTML = jsonObj[i].category;
          modalImg.style.backgroundImage = `url('./img/${cardGifts[j].children[1].children[0].innerHTML.toLowerCase()}.png')`
          titleGiftModal.innerHTML = jsonObj[i].name;
          descriptionModal.innerHTML = jsonObj[i].description;
          modalRatingLive.innerHTML = jsonObj[i].superpowers.live;
          modalRatingCreate.innerHTML = jsonObj[i].superpowers.create;
          modalRatingLove.innerHTML = jsonObj[i].superpowers.love;
          modalRatingDream.innerHTML = jsonObj[i].superpowers.dream;
          numRepeatImgLive = Number((jsonObj[i].superpowers.live).slice(1, 2));
          numRepeatImgCreate = Number((jsonObj[i].superpowers.create).slice(1, 2));
          numRepeatImgLove = Number((jsonObj[i].superpowers.love).slice(1, 2));
          numRepeatImgDream = Number((jsonObj[i].superpowers.dream).slice(1, 2));
          modalSnowLive.append(...createImgSnowModalLive());
          modalSnowCreate.append(...createImgSnowModalCreate());
          modalSnowLove.append(...createImgSnowModalLove());
          modalSnowDream.append(...createImgSnowModalDream());
        }
      })
    }
  }
}

function createImgSnowModalLive() {
  let result =[];
  for (let i = 1; i <= numRepeatImgLive; i++) {
    let imgBall = document.createElement('img');
    imgBall.src = `./img/favicon_home-16x16.png`
    imgBall.append(numRepeatImgLive);
    result.push(imgBall);
  }
  return result;
}

function createImgSnowModalCreate() {
  let result = [];
  for (let i = 1; i <= numRepeatImgCreate; i++) {
    let imgBall = document.createElement('img');
    imgBall.src = `./img/favicon_home-16x16.png`
    imgBall.append(numRepeatImgCreate);
    result.push(imgBall);
  }
  return result;
}

function createImgSnowModalLove() {
  let result = [];
  for (let i = 1; i <= numRepeatImgLove; i++) {
    let imgBall = document.createElement('img');
    imgBall.src = `./img/favicon_home-16x16.png`
    imgBall.append(numRepeatImgLove);
    result.push(imgBall);
  }
  return result;
}

function createImgSnowModalDream() {
  result = [];
  for (let i = 1; i <= numRepeatImgDream; i++) {
    let imgBall = document.createElement('img');
    imgBall.src = `./img/favicon_home-16x16.png`
    imgBall.append(numRepeatImgDream);
    result.push(imgBall);
  }
  return result;
}

function closeModalWindow() {
  modalWindow.style.display = 'none';
  document.body.style.overflowY = null;
  document.body.style.height = null;
  modalSnowLive.innerHTML = '';
  modalSnowCreate.innerHTML = '';
  modalSnowLove.innerHTML = '';
  modalSnowDream.innerHTML = '';
}

window.addEventListener('click', (event) => {
  if (event.target == modalWindow) {
    closeModalWindow();
  }
});

btnCloseModal.addEventListener('click', () => {
  closeModalWindow();
})


document.addEventListener("DOMContentLoaded", function () {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      btnScrollingUp.style.display = "flex";
    } else {
      btnScrollingUp.style.display = "none";
    }
  });
  btnScrollingUp.addEventListener("click", function (event) {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

//Random Cards

function randomInfoCard(jsonObj) {
  const numUsed = new Set();
  cardGifts.forEach(card => {
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * jsonObj.length);
    }
    while (numUsed.has(randomIndex));
    numUsed.add(randomIndex);
    card.querySelector('img').src = `./img/${jsonObj[randomIndex].category.toLowerCase()}.png`
    card.children[1].children[0].innerHTML = jsonObj[randomIndex].category
    card.children[1].children[1].innerHTML = jsonObj[randomIndex].name;
    if (String(jsonObj[randomIndex].category) === 'For Work') {
      card.children[1].querySelector('.card-title-text').style.color = '#4361ff'
    }
    if (jsonObj[randomIndex].category === 'For Health') {
      card.children[1].querySelector('.card-title-text').style.color = '#06a44f'
    }
    if (jsonObj[randomIndex].category === 'For Harmony') {
      card.children[1].querySelector('.card-title-text').style.color = '#ff43f7'
    }
  });
}

//Slider Show
let position = 0;
let sliderToShow = 5;
let sliderToScroll = 1;
let sliderContainer = document.querySelector('.section-slider-container_row');
let sliderTrack = document.querySelector('.section-slider-container_row-slider');
let sliderItems = document.querySelectorAll('.section-slider-container_row-slider-item');
let sliderItemWidth = Math.round(sliderContainer.clientWidth / sliderToShow);
let movePosition = sliderToScroll * sliderItemWidth;

sliderItems.forEach(item => {
  item.style.minWidth = `${sliderItemWidth}px`;
  checkDisabledBtns();
});

btnSliders[1].addEventListener('click', () => {
  const itemsRigth = (Math.abs(position) + sliderToShow * sliderItemWidth) / sliderItemWidth;
  position -= itemsRigth >= sliderToScroll ? movePosition : itemsRigth * sliderItemWidth;
  changesSliderPosition();
})

btnSliders[0].addEventListener('click', () => {
  const itemsLeft = Math.abs(position) / sliderItemWidth;
  position += itemsLeft >= sliderToScroll ? movePosition : itemsLeft * sliderItemWidth;
  changesSliderPosition();
})

function changesSliderPosition () {
  checkDisabledBtns();
  window.addEventListener('resize', () => {
    position = 0;
    sliderTrack.style.transform = `translateX(${position}px)`;
    checkDisabledBtns();
  });
  window.removeEventListener('resize', () => {
    position = 0;
  });
  sliderTrack.style.transform = `translateX(${position}px)`;
}

function checkDisabledBtns() {
  btnSliders[0].disabled = position === 0
  btnSliders[1].disabled = Math.abs(position) === (sliderItemWidth * 3);
  for (let i = 0; i < btnSliders.length; i++) {    
    if (btnSliders[i].hasAttribute('disabled')) {
      btnSliders[i].style.border = '1px solid rgba(255, 255, 255, 0.5)'
      btnSliders[i].children[0].children[0].attributes[1].nodeValue = 'rgba(255, 255, 255, 0.5)'
      btnSliders[i].style.cursor = 'auto'
    } else {
      btnSliders[i].style.border = '1px solid rgba(255, 255, 255)'
      btnSliders[i].children[0].children[0].attributes[1].nodeValue = 'rgba(255, 255, 255)'
      btnSliders[i].style.cursor = 'pointer';
    }
  }
}