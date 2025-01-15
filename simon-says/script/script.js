const headerElem = document.createElement('header');
headerElem.classList.add('header');
document.body.append(headerElem);

const titleGame = document.createElement('h1');
titleGame.classList.add('header-title');
headerElem.prepend(titleGame);
titleGame.innerHTML = 'SIMON SAYS'

const mainElem = document.createElement('main');
mainElem.classList.add('main');
headerElem.after(mainElem);

const footerElem = document.createElement('footer');
footerElem.classList.add('footer');
mainElem.after(footerElem);

const sectionElem = document.createElement('section');
sectionElem.classList.add('section');
mainElem.prepend(sectionElem);

const globalBlockElem = document.createElement('div');
globalBlockElem.classList.add('section-block');
sectionElem.prepend(globalBlockElem);

const settingsBlockElem = document.createElement('div');
settingsBlockElem.classList.add('section-block-settings');
globalBlockElem.prepend(settingsBlockElem);

const settingsLevel = document.createElement('div');
settingsLevel.classList.add('section-block-settings_level');
settingsBlockElem.prepend(settingsLevel);

const settingsLevelTitle = document.createElement('h2');
settingsLevel.prepend(settingsLevelTitle);
settingsLevelTitle.innerHTML = 'LEVEL';

const levelBlockChoice = document.createElement('div');
levelBlockChoice.classList.add('settings_level-choice');
settingsLevel.append(levelBlockChoice);

const blockBtns = document.createElement('div');
blockBtns.classList.add('section-block-settings_btns');
settingsLevel.after(blockBtns);

const settingsRound = document.createElement('div');
settingsRound.classList.add('section-block-settings_round');
settingsBlockElem.append(settingsRound);

const settingsRoundTitle = document.createElement('h2');
settingsRound.prepend(settingsRoundTitle)
settingsRoundTitle.innerHTML = "ROUND";

const roundBlockDisplay = document.createElement('div');
roundBlockDisplay.classList.add('settings_round-display');
settingsRound.append(roundBlockDisplay);


const keyboadBlockElem = document.createElement('div');
keyboadBlockElem.classList.add('section-block-keyboard');
globalBlockElem.append(keyboadBlockElem);

const listNumKey = document.createElement('div');
listNumKey.classList.add('section-block-keyboardNum_list');
keyboadBlockElem.prepend(listNumKey);

const listKeys = document.createElement('div');
listKeys.classList.add('section-block-keyboard_list');
keyboadBlockElem.append(listKeys);

const gameBlock = document.createElement('div');
gameBlock.classList.add('section-block-game');
settingsBlockElem.after(gameBlock)

const modalBlock = document.createElement('section');
modalBlock.classList.add('section-modal');
sectionElem.after(modalBlock);

const modalWindBlock = document.createElement('div');
modalWindBlock.classList.add('section-modal-block');
modalBlock.prepend(modalWindBlock);

const modalWind = document.createElement('div');
modalWind.classList.add('section-modal-block-window');
modalWindBlock.prepend(modalWind);

const modalContent = document.createElement('h3');
modalContent.classList.add('section-modal-window_content');
modalWind.prepend(modalContent);
modalContent.innerHTML = "You made TWO mistakes. Game over!"

const modalBtn = document.createElement('button');
modalBtn.classList.add('section-modal-window_btn');
modalContent.after(modalBtn);
modalBtn.innerHTML = "CLOSE"

const arrNumKeys = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
const firstArrKeys = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"];
const secondArrKeys = ["A", "S", "D", "F", "G", "H", "J", "K", "L"];
const thirdArrKeys = ["Z", "X", "C", "V", "B", "N", "M"];
const arrKeys = [...firstArrKeys, ...secondArrKeys, ...thirdArrKeys];
const arrAllKeys = [...arrNumKeys, ...arrKeys];

let countIndex = 0;
let countRepeat;
let user = [];
let mistakesCount = 0;
let currentActiveRound = 0;
let countClick = 0;
let simon = [];
let selectedLevel;
let clickRepeat = 0;
let disabledScreen = false;
let btnNEXT;
let btnREPEAT;

let itemNumKeys;
function addElemNumKeyboard() {
  itemNumKeys = result = [];
  for(let i = 0; i < arrNumKeys.length; i++) {
    liNum = document.createElement('button');
    liNum.append(arrNumKeys[i]);
    liNum.classList.add("keyboardNum_list-item");
    result.push(liNum);
  }
  return result;
}
listNumKey.append(...addElemNumKeyboard());

let itemKeys;
function addElemKeyboard () {
  itemKeys = result = [];
  for(let i = 0; i < arrKeys.length; i++){
    li = document.createElement("button");
    li.append(arrKeys[i]);
    li.classList.add("keyboard_list-item");
    result.push(li);
  };
  return result;
};
listKeys.append(...addElemKeyboard());

const arrLevel = ['EASY', 'MEDIUM', 'DIFFICULT'];
let itemLevel;
function addElemLevel() {
  itemLevel = result = [];
  for (let i = 0; i < arrLevel.length; i++){
    btnLevel = document.createElement('button');
    btnLevel.append(arrLevel[i]);
    btnLevel.classList.add('btn-level');
    result.push(btnLevel);
  }
  return result;
}
levelBlockChoice.append(...addElemLevel());

const arrRound = ['I', 'II', 'III', 'IV', 'V'];
let itemRound;
function addElemRound() {
  itemRound = result = [];
  for (let i = 0; i < arrRound.length; i++) {
    btnRound = document.createElement('button');
    btnRound.append(arrRound[i]);
    btnRound.classList.add("btn-round");
    result.push(btnRound)
  }
  return result;
}
roundBlockDisplay.append(...addElemRound());

const arrBasicBtn = ['NEW GAME', 'REPEAT', 'START', 'NEXT'];
let itemBasicBtn;
function addElemBasicBtn() {
  itemBasicBtn = result = [];
  for (let i = 0; i < arrBasicBtn.length; i++) {
    basicBtn = document.createElement('button');
    basicBtn.append(arrBasicBtn[i]);
    basicBtn.classList.add('btn-basic');
    result.push(basicBtn);
    if (basicBtn.textContent === 'NEXT') {
      btnNEXT = basicBtn;
      btnNEXT.style.display = 'none';
    }
    if (basicBtn.textContent === 'REPEAT') {
      btnREPEAT = basicBtn;
    }
    if(arrBasicBtn[i] === 'NEW GAME' || arrBasicBtn[i] === 'REPEAT') {
      basicBtn.style.display = 'none';
    }
  }
  return result;
}
blockBtns.append(...addElemBasicBtn());



function keyboardActivation(activLevel) {
  for(let i = 0; i < itemNumKeys.length; i++) {
    for(let j = 0; j < itemKeys.length; j++) {
      if(activLevel.textContent === "EASY") {
        itemKeys[j].disabled = true;
        itemKeys[j].style.pointerEvents = "none";
        itemKeys[j].classList.add('disabled-color')
        itemNumKeys[i].disabled = false;
        itemNumKeys[i].style.pointerEvents = "inherit";
        itemNumKeys[i].classList.remove('disabled-color')
      }
      if(activLevel.textContent === "MEDIUM") {
        itemNumKeys[i].disabled = true;
        itemNumKeys[i].style.pointerEvents = "none";
        itemNumKeys[i].classList.add('disabled-color')
        itemKeys[j].disabled = false;
        itemKeys[j].style.pointerEvents = "inherit";
        itemKeys[j].classList.remove('disabled-color')
      }
      if(activLevel.textContent === "DIFFICULT") {
        itemNumKeys[i].disabled = false;
        itemNumKeys[i].style.pointerEvents = "inherit";
        itemNumKeys[i].classList.remove('disabled-color')
        itemKeys[j].disabled = false;
        itemKeys[j].style.pointerEvents = "inherit";
        itemKeys[j].classList.remove('disabled-color')
      }
    }
  }
}

itemLevel.forEach(level => {
  level.addEventListener('click', () => {
    keyboardActivation(level);
    selectedLevel = level;
  });
});

itemBasicBtn.forEach(elem => {
  elem.addEventListener('click', () => {
    if(elem.textContent === 'START') {
      for(let i = 0; i < itemLevel.length; i++) {
        elem.style.display = "none";
        itemLevel[i].disabled = true;
        itemLevel[i].style.pointerEvents = "inherit";
        itemRound[currentActiveRound].classList.add('active-round')
        settingsRound.style.display = 'block';
      }
      numSymbolsOnField()
      setTimeout(() => {appearanceOfHints()
      }, 1000);
    }
    itemBasicBtn.forEach(element => {
      if(element.textContent === 'NEW GAME' || element.textContent === 'REPEAT') {
        element.style.display = 'block';
      }    
    });
    if(elem.textContent === 'NEW GAME') {
      itemGameField.forEach(element => {
        element.style.display = 'none'
      });
      removeEventListeners
      startTheGameOver()
    }
  });
});

btnNEXT.addEventListener('click', () => {
  countIndex = 0;
  clickRepeat = 0;
  removeEventListeners()
  btnNEXT.style.display = "none";
  continueTheGame()
  btnREPEAT.disabled = false;
  btnREPEAT.classList.remove('disabled-color')
  btnREPEAT.style.display = 'block';
  btnNEXT.style.display = 'none'
})

btnREPEAT.addEventListener("click", () => {
  simon = [];
  user = [];
  countIndex = 0;
  clickRepeat++
  removeEventListeners()
  setTimeout(() => {appearanceOfHints()
  }, 500);
  if (clickRepeat != 0) {
    btnREPEAT.classList.add('disabled-color')
    btnREPEAT.disabled = true;
  }
})

function styleActivLevel() {
  itemLevel.forEach(elem => {
    elem.addEventListener('click', (e) => {
      e.preventDefault(); 
      itemLevel.forEach(otherItem => {
        otherItem.classList.remove('active');
      });
      elem.classList.add('active');
      getFillRandomSymbol();
    })
  });
}
styleActivLevel();

let itemGameField;
function createElemGameField() {
  itemGameField = result = [];
  for(let i = 0; i < 10; i++) {
    cellField = document.createElement('p');
    cellField.append();
    cellField.classList.add('cell-field');
    cellField.style.display = 'none'
    result.push(cellField);
  }
  return result;
}
gameBlock.append(...createElemGameField());

function getFillRandomSymbol() {
  itemLevel.forEach(e => {
    if(e.classList.contains('active')) {
      for (let i = 0; i < itemGameField.length; i++) {
        if (e.textContent === "EASY") {
          itemGameField[i].innerHTML = arrNumKeys[Math.floor(Math.random() * arrNumKeys.length)];
        }
        if (e.textContent === "MEDIUM") {
          itemGameField[i].innerHTML = arrKeys[Math.floor(Math.random() * arrKeys.length)]
        }
        if (e.textContent === "DIFFICULT") {
          itemGameField[i].innerHTML = arrAllKeys[Math.floor(Math.random() * arrAllKeys.length)]
        }
      }
    }
  });
};

function levelDefault() {
  itemLevel.forEach(levelDef => {
    if(levelDef.textContent === "EASY") {
      selectedLevel = levelDef;
      levelDef.classList.add('active');
      getFillRandomSymbol();
      for(let i = 0; i < itemNumKeys.length; i++) {
        for(let j = 0; j < itemKeys.length; j++) {
            itemKeys[j].disabled = true;
            itemKeys[j].style.pointerEvents = "none";
            itemKeys[j].classList.add('disabled-color')
            itemNumKeys[i].disabled = false;
            itemNumKeys[i].style.pointerEvents = "inherit";
            itemNumKeys[i].classList.remove('disabled-color')
        }
      }
    };
  });
};
levelDefault();

function appearanceOfHints() {
  if (countIndex === countRepeat){
    console.log('Correct Aswer', simon);
    disabledScreen = false;
    itemGameField[countIndex - 1].style.display = 'none'
    cancelClickBan()
    logicGames()
  }
  if (countIndex < countRepeat) {
    disabledKeyboard()
    disabledScreen = true;
    setTimeout(() => {
      requestAnimationFrame(() => {
        if(countIndex > 0) {
          itemGameField[countIndex - 1].style.display = 'none';
        }
        keyHintNum(itemGameField[countIndex]);
        keyHintWord(itemGameField[countIndex])
        itemGameField[countIndex].style.display = 'block';
        itemGameField[countIndex].classList.add('active');
        simon.push(itemGameField[countIndex].textContent)
        countIndex++;
        setTimeout(appearanceOfHints, 3000);
      });
    });
  }
};


function keyHintNum(x) {
  for (let i = 0; i < itemNumKeys.length; i++) {
    if (x.textContent === itemNumKeys[i].textContent) {
      changeColorOfVirtualKeys(itemNumKeys[i])
    }
  }
}
function keyHintWord(y) {
  for (let i = 0; i < itemKeys.length; i++) {
    if (y.textContent === itemKeys[i].textContent) {
      changeColorOfVirtualKeys(itemKeys[i])
    }
  }
};

function numSymbolsOnField() {
  itemRound.forEach(elem => {
      if (elem.classList.contains('active-round')) {
        countRepeat = (currentActiveRound + 1) * 2;
    }
  });
};


function disabledKeyboard() {
  keyboadBlockElem.classList.add('disabled');
  itemBasicBtn.forEach(element => {
    if(element.textContent === 'NEW GAME' || element.textContent === 'REPEAT') {
      element.classList.add('disabled-color')
      element.disabled = true;
    }    
  });
}

function cancelClickBan() {
  keyboadBlockElem.classList.remove('disabled')
  itemLevel.forEach(level => {
    if (level.classList.contains('active')) {
      keyboardActivation(level)
    }
  });
  itemBasicBtn.forEach(element => {
    if(element.textContent === 'NEW GAME' || (element.textContent === 'REPEAT' && clickRepeat === 0)) {
      element.classList.remove('disabled-color')
      element.disabled = false;
    } 
  });
}

function handleWordKeyClick(event) {
  sortingThroughHints(event.target.innerHTML);
  countClick++;
}

function handleNumKeyClick(event) {
  sortingThroughHints(event.target.innerHTML);
  countClick++;
}

function handleKeyboard(e) {
  if (!disabledScreen) {
    sortingThroughHints(e.key.toUpperCase())
    responseOfVirtualToPhysical(e)
    countClick++
  }
}

function logicGames() {
  itemKeys.forEach(wordKey => {
    wordKey.addEventListener('click', handleWordKeyClick);
  });

  itemNumKeys.forEach(numKey => {
    numKey.addEventListener('click', handleNumKeyClick);
  });

  document.addEventListener('keydown', handleKeyboard);
}

function removeEventListeners() {
  itemKeys.forEach(wordKey => {
    wordKey.removeEventListener('click', handleWordKeyClick);
  });

  itemNumKeys.forEach(numKey => {
    numKey.removeEventListener('click', handleNumKeyClick);
  });

  document.removeEventListener('keydown', handleKeyboard);
}

function sortingThroughHints(symbol) {
  if (countClick === 0) {
    itemBasicBtn[1].disabled = true;
    itemBasicBtn[1].classList.add('disabled-color');
  }
  let correctClick = (countClick - mistakesCount) < 0 ? 0 : countClick - mistakesCount;
  user.push(symbol);
    if(simon[correctClick] === user[correctClick]) {
      itemGameField[correctClick].style.display = 'block';
    } else {
      user.pop()      
      mistakesCount++
      if (mistakesCount === 1) {
        gameSounds('./audio/first_mistakes.mp3')
      }
      if (mistakesCount === 2) {
        gameSounds('./audio/z_uk-proigrysha.mp3')
        modalBlock.style.display = 'block';
      }
    }
    if(simon.length === user.length) {
      if (countRepeat === 10) {
        setTimeout(() => {
          gameSounds('./audio/winning_the_game.mp3');
        }, 1500);
        itemGameField.forEach(element => {
          element.style.display = 'none'
        });
        modalBlock.style.display = 'block';
        modalContent.innerHTML = "Game over. VICTORY!";
        modalBtn.innerHTML = "NEW GAME"
      } else {
        gameSounds('./audio/correct_round.mp3');
        disabledScreen = true;
        btnREPEAT.style.display = 'none';
        btnNEXT.style.display = 'block'
        itemBasicBtn[1].classList.remove('disabled-color');
      }
      itemKeys.forEach(elem => {
        elem.disabled = true;
      });
      itemNumKeys.forEach(elem => {
        elem.disabled = true;
      });
    }
}

function continueTheGame() {
  itemBasicBtn[0].classList.remove('disabled-color');
  clickRepeat = 0;
  countClick = 0
  countIndex = 0
  user = [];
  mistakesCount = 0;
  simon = [];
  itemGameField.forEach(element => {
    element.style.display = 'none'
  });
  getFillRandomSymbol()
  itemRound[currentActiveRound].classList.remove('active-round')
  currentActiveRound++;
  itemRound[currentActiveRound].classList.add('active-round')
  numSymbolsOnField()
  setTimeout(() => {appearanceOfHints()}, 500);
}

function gameSounds(urlTrak) {
  var audio = new Audio();
  audio.preload = 'auto';
  audio.src = urlTrak;
  audio.play();
}

modalBtn.addEventListener('click', () => {
  removeEventListeners()
  modalBlock.style.display = 'none';
  itemBasicBtn[0].classList.remove('disabled-color');
  itemBasicBtn[1].classList.remove('disabled-color');
  startTheGameOver()
});

function startTheGameOver() {
  clickRepeat = 0;
  itemRound[currentActiveRound].classList.remove('active-round')
  currentActiveRound = 0;
  itemRound[currentActiveRound].classList.add('active-round')
  countClick = 0
  countIndex = 0;
  user = [];
  mistakesCount = 0;
  simon = [];
  btnREPEAT.disabled = false;
  getFillRandomSymbol()
  itemBasicBtn.forEach(element => {
    if(element.textContent === 'NEW GAME' || element.textContent === 'REPEAT') {
      element.style.display = 'none';
    }
    if(element.textContent === "START") {
      element.style.display = 'block'
    }
  });
  settingsRound.style.display = 'none';
  for(let i = 0; i < itemLevel.length; i++) {
    itemLevel[i].disabled = false;
    itemLevel[i].style.pointerEvents = "inherit";
  }
}

function responseOfVirtualToPhysical(clickKeyboard) {
  itemNumKeys.forEach(elem => {
    if (selectedLevel.textContent === 'EASY' || selectedLevel.textContent === 'DIFFICULT') {
      if (clickKeyboard.code === `Digit${elem.textContent}`) {
        clickKeyboard.preventDefault()
        changeColorOfVirtualKeys(elem)
      }
    }   
  });
  itemKeys.forEach(elem => {
    if (selectedLevel.textContent === 'MEDIUM' || selectedLevel.textContent === 'DIFFICULT') {
      if (clickKeyboard.code === `Key${elem.textContent}`) {
        changeColorOfVirtualKeys(elem)
      }
    }
  }); 
}

function changeColorOfVirtualKeys(key) {
  key.style.backgroundColor = '#0B8F70';
  setTimeout(() => {key.style.backgroundColor = 'aliceblue';}, 1000);
}