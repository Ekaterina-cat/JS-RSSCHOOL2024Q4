const docHtml = document.querySelector("html");
const cellFillingSound = new Audio("./media/cell-filling-sound.mp3");
const soundFillingCross = new Audio("./media/cell-filling-cross.mp3");
const soundOfClickingOnSolution = new Audio("./media/sound-clicking-solution.mp3");
const soundOfVictory = new Audio("./media/sound-victory.mp3")
const soundClearDarkCell = new Audio("./media/sound-clear-dark-cell.mp3");

const createBlockHeader = document.createElement("header");
createBlockHeader.classList.add("header");
document.body.prepend(createBlockHeader);

const titleGame = document.createElement("h1");
titleGame.classList.add("header-title");
createBlockHeader.prepend(titleGame);
titleGame.innerHTML = "NONOGRAMS";

const createBlockMain = document.createElement("main");
createBlockMain.classList.add("main");
createBlockHeader.after(createBlockMain);

const createBlockFooter = document.createElement("footer");
createBlockFooter.classList.add("footer");
createBlockMain.after(createBlockFooter);
createBlockFooter.innerHTML = "2025 Katiaryna Dounar"

const createSectionGame = document.createElement("section");
createSectionGame.classList.add("section");
createBlockMain.prepend(createSectionGame);

const createBlockLevel = document.createElement("div");
createBlockLevel.classList.add("section-block-level");
createSectionGame.prepend(createBlockLevel);

const createBlockFieldAndTimer = document.createElement("div");
createBlockFieldAndTimer.classList.add("section-block-field-timer");
createBlockLevel.after(createBlockFieldAndTimer);

const createBlockControlBtn = document.createElement("div");
createBlockControlBtn.classList.add("section-block-control-btn");
createBlockFieldAndTimer.after(createBlockControlBtn);

const createBlockOffAndOnSound = document.createElement("div");
createBlockOffAndOnSound.classList.add("section-block-btn-sound");

const createBlockTableRecord = document.createElement("div");
createBlockTableRecord.classList.add("section-block-record");
createBlockControlBtn.after(createBlockTableRecord);

const createTitleTableRecord = document.createElement("h2");
createTitleTableRecord.classList.add("section-block-record-title");
createBlockTableRecord.prepend(createTitleTableRecord);
createTitleTableRecord.innerHTML = "Winning Results";

const createBodyTableRecord = document.createElement("div");
createBodyTableRecord.classList.add("section-block-record-body");
createTitleTableRecord.after(createBodyTableRecord);

const createBodyTableRecordName = document.createElement("div");
createBodyTableRecordName.classList.add("section-block-record-body_title");
createBodyTableRecord.prepend(createBodyTableRecordName);

const createTitleFirstColumnTableRecord = document.createElement("h3");
createTitleFirstColumnTableRecord.classList.add("title-column-record");
createBodyTableRecordName.prepend(createTitleFirstColumnTableRecord);
createTitleFirstColumnTableRecord.innerHTML = "Name Game";

const createBodyTableRecordLevel = document.createElement("div");
createBodyTableRecordLevel.classList.add("section-block-record-body_level");
createBodyTableRecordName.after(createBodyTableRecordLevel);

const createTitleSecondColumnTableRecord = document.createElement("h3");
createTitleSecondColumnTableRecord.classList.add("title-column-record");
createBodyTableRecordLevel.prepend(createTitleSecondColumnTableRecord);
createTitleSecondColumnTableRecord.innerHTML = "Level Game";

const createBodyTableRecordTime = document.createElement("div");
createBodyTableRecordTime.classList.add("section-block-record-body_time");
createBodyTableRecordLevel.after(createBodyTableRecordTime);

const createTitleThirdColumnTableRecord = document.createElement("h3");
createTitleThirdColumnTableRecord.classList.add("title-column-record");
createBodyTableRecordTime.prepend(createTitleThirdColumnTableRecord);
createTitleThirdColumnTableRecord.innerHTML = "Time Game";

const createBlockGameField = document.createElement("div");
createBlockGameField.classList.add("section-block-field-game");
createBlockFieldAndTimer.prepend(createBlockGameField);

const createSectionPlayingField = document.createElement("div");
createSectionPlayingField.classList.add("section-block-field-game_content");
createBlockGameField.prepend(createSectionPlayingField);

const createBlockTimer = document.createElement("div");
createBlockTimer.classList.add("section-block-timer");
createBlockGameField.after(createBlockTimer);

const createElemTimer = document.createElement("h3");
createElemTimer.classList.add("section-block-timer-content");
createBlockTimer.prepend(createElemTimer);
createElemTimer.innerHTML = "00 : 00";

const createBlockEasyLevel = document.createElement("div");
createBlockEasyLevel.classList.add("section-block-level_easy");
createBlockLevel.prepend(createBlockEasyLevel);

const createBlockMediumLevel = document.createElement("div");
createBlockMediumLevel.classList.add("section-block-level_medium");
createBlockEasyLevel.after(createBlockMediumLevel);

const createBlockDiffcultLevel = document.createElement("div");
createBlockDiffcultLevel.classList.add("section-block-level_diffcult");
createBlockMediumLevel.after(createBlockDiffcultLevel);

const createNameEasyLevel = document.createElement("h3");
createNameEasyLevel.classList.add("section-block-level_name");
createBlockEasyLevel.prepend(createNameEasyLevel);
createNameEasyLevel.innerHTML = "EASY";

const createNameMediumLevel = document.createElement("h3");
createNameMediumLevel.classList.add("section-block-level_name");
createBlockMediumLevel.prepend(createNameMediumLevel);
createNameMediumLevel.innerHTML = "MEDIUM";

const createNameDiffcultLevel = document.createElement("h3");
createNameDiffcultLevel.classList.add("section-block-level_name");
createBlockDiffcultLevel.prepend(createNameDiffcultLevel);
createNameDiffcultLevel.innerHTML = "DIFFCULT";

const createModalBlock = document.createElement("section");
createModalBlock.classList.add("section-modal");
createSectionGame.after(createModalBlock);

const createModalWindow = document.createElement("div");
createModalWindow.classList.add("section-modal-window");
createModalBlock.prepend(createModalWindow);

const createModalContext = document.createElement("h3");
createModalContext.classList.add("section-modal-window_context");
createModalWindow.prepend(createModalContext);

const createModalWindowLine = document.createElement("div");
createModalWindowLine.classList.add("section-modal-window_line");
createModalContext.after(createModalWindowLine);

const createModalWindowClose = document.createElement("div");
createModalWindowClose.classList.add("section-modal-window_close");
createModalWindowLine.after(createModalWindowClose);
createModalWindowClose.innerHTML = "OK";

let arrNameControlBtn = ["solution", "random game", "reset game", "save game", "continue last game", "change tne theme"];
let listControlBtn;
let btnShowSolution;
let btnRandomGame;
let btnSaveGame;
let btnResetGame;
let btnContinueLastGame;
let btnChangeTheTopic;

let createRowsPlayingField;
let createCellPlayingField;
let cells;
let randomGameTitle;
let interval;
let second = 0;
let minutes = 0;
let minuteCountdown;
let secondCountdown;
let fieldSize;
let isSoundActive = false;
let correctlyCompletedGames = {};
let countCorrectlyCompletedGames = 0;
let arrKeyCorrectlyCompletedGames = [];
let arrForTableRecord = []
let selectedGameName;
let selectedLevel;
let listElemCorrectlyCompletedGames;
let getIndexOfSelectedElem;

const arrOfEasyLevelGameNames = ["bomb", "clock", "camel", "dino", "ventilator"];
const arrOfMediumLevelGameNames = ["cup", "cherry", "kettle", "cat", "snowman"];
const arrOfDiffcultLevelGameNames = ["giza", "halloween", "weeper", "snail", "cowboy"];

function createElemControlButton() {
  listControlBtn = [];
  for (let i = 0; i < arrNameControlBtn.length; i++) {
    btnControl = document.createElement("button");
    btnControl.append(arrNameControlBtn[i].toUpperCase());
    btnControl.classList.add("control-btn");
    listControlBtn.push(btnControl);
    if (btnControl.textContent.toLowerCase() === "solution") {
      btnShowSolution = btnControl;
    }
    if (btnControl.textContent.toLowerCase() === "random game") {
      btnRandomGame = btnControl;
    }
    if (btnControl.textContent.toLowerCase() === "save game") {
      btnSaveGame = btnControl;
    }
    if (btnControl.textContent.toLowerCase() === "reset game") {
      btnResetGame = btnControl;
    }
    if (btnControl.textContent.toLowerCase() === "continue last game") {
      btnContinueLastGame = btnControl;
    }
    if (btnControl.textContent.toLowerCase() === "change tne theme") {
      btnChangeTheTopic = btnControl;
    }
  }
  return listControlBtn;
}
createBlockControlBtn.append(...createElemControlButton());
createBlockControlBtn.append(createBlockOffAndOnSound);
createBlockOffAndOnSound.style.backgroundImage = "url('./img/sound-is-on.png')";

const easyLevelGameSelectionForm = document.createElement("form");
easyLevelGameSelectionForm.classList.add("section-block-level_form");
createNameEasyLevel.after(easyLevelGameSelectionForm);

const listSelectionGameEasy = document.createElement("select");
listSelectionGameEasy.classList.add("section-block-level_form-list");
easyLevelGameSelectionForm.prepend(listSelectionGameEasy);

const disabledElementDropDownEasy = document.createElement("option");
listSelectionGameEasy.prepend(disabledElementDropDownEasy);
disabledElementDropDownEasy.innerHTML = "Choose a game...";
disabledElementDropDownEasy.disabled = true;

let elemsDropDownListEasy;
function createElemDropDownListEasyLevel() {
  elemsDropDownListEasy = [];
  for (let i = 0; i < arrOfEasyLevelGameNames.length; i++) {
    elemOption = document.createElement("option");
    elemOption.append(arrOfEasyLevelGameNames[i]);
    elemOption.classList.add("section-block-level_form-list-option");
    elemsDropDownListEasy.push(elemOption);
  }
  return elemsDropDownListEasy;
}
listSelectionGameEasy.append(...createElemDropDownListEasyLevel());

const mediumLevelGameSelectionForm = document.createElement("form");
mediumLevelGameSelectionForm.classList.add("section-block-level_form");
createNameMediumLevel.after(mediumLevelGameSelectionForm);

const listSelectionGameMedium = document.createElement("select");
listSelectionGameMedium.classList.add("section-block-level_form-list");
mediumLevelGameSelectionForm.prepend(listSelectionGameMedium);

const disabledElementDropDownMedium = document.createElement("option");
listSelectionGameMedium.prepend(disabledElementDropDownMedium);
disabledElementDropDownMedium.innerHTML = "Choose a game...";
disabledElementDropDownMedium.disabled = true;

let elemsDropDownListMedium;
function createElemDropDownListMediumLevel() {
  elemsDropDownListMedium = [];
  for (let i = 0; i < arrOfMediumLevelGameNames.length; i++) {
    elemOption = document.createElement("option");
    elemOption.append(arrOfMediumLevelGameNames[i]);
    elemOption.classList.add("section-block-level_form-list-option");
    elemsDropDownListMedium.push(elemOption);
  }
  return elemsDropDownListMedium;
}
listSelectionGameMedium.append(...createElemDropDownListMediumLevel());

const diffcultLevelGameSelectionForm = document.createElement("form");
diffcultLevelGameSelectionForm.classList.add("section-block-level_form");
createNameDiffcultLevel.after(diffcultLevelGameSelectionForm);

const listSelectionGameDiffcult = document.createElement("select");
listSelectionGameDiffcult.classList.add("section-block-level_form-list");
diffcultLevelGameSelectionForm.prepend(listSelectionGameDiffcult);

const disabledElementDropDownDiffcult = document.createElement("option");
listSelectionGameDiffcult.prepend(disabledElementDropDownDiffcult);
disabledElementDropDownDiffcult.innerHTML = "Choose a game...";
disabledElementDropDownDiffcult.disabled = true;

let elemsDropDownListDiffcult;
function createElemDropDownListDiffcultLevel() {
  elemsDropDownListDiffcult = [];
  for (let i = 0; i < arrOfDiffcultLevelGameNames.length; i++) {
    elemOption = document.createElement("option");
    elemOption.append(arrOfDiffcultLevelGameNames[i]);
    elemOption.classList.add("section-block-level_form-list-option");
    elemsDropDownListDiffcult.push(elemOption);
  }
  return elemsDropDownListDiffcult;
}
listSelectionGameDiffcult.append(...createElemDropDownListDiffcultLevel());

let allTasks = {
  bomb: {
    playingHield: [
      [0, 0, 1, 1, 0],
      [0, 1, 0, 0, 1],
      [1, 1, 1, 0, 0],
      [1, 0, 1, 0, 0],
      [1, 1, 1, 0, 0]
    ],
    topTips: [[3], [2, 1], [1, 3], [1], [1]],
    leftTips: [[2], [1, 1], [3], [1, 1], [3]]
  },
  clock: {
    playingHield: [
      [0, 1, 1, 1, 0],
      [1, 0, 1, 0, 1],
      [1, 0, 1, 1, 1],
      [1, 0, 0, 0, 1],
      [0, 1, 1, 1, 0]
    ],
    topTips: [[3], [1, 1], [3, 1], [1, 1, 1], [3]],
    leftTips: [[3], [1, 1, 1], [1, 3], [1, 1], [3]]
  },
  camel: {
    playingHield: [
      [0, 0, 0, 1, 1],
      [1, 1, 0, 1, 0],
      [1, 1, 1, 1, 0],
      [1, 0, 1, 0, 0],
      [1, 0, 1, 0, 0]
    ],
    topTips: [[4], [2], [3], [3], [1]],
    leftTips: [[2], [2, 1], [4], [1, 1], [1, 1]]
  },
  dino: {
    playingHield: [
      [0, 0, 0, 1, 1],
      [0, 0, 0, 1, 0],
      [0, 1, 1, 1, 0],
      [0, 1, 1, 1, 0],
      [1, 1, 0, 1, 0]
    ],
    topTips: [[1], [3], [2], [5], [1]],
    leftTips: [[2], [1], [3], [3], [2, 1]]
  },
  ventilator: {
    playingHield: [
      [0, 1, 0, 0, 0],
      [0, 1, 0, 1, 1],
      [0, 0, 1, 0, 0],
      [1, 1, 0, 1, 0],
      [0, 0, 0, 1, 0]
    ],
    topTips: [[1], [2, 1], [1], [1, 2], [1]],
    leftTips: [[1], [1, 2], [1], [2, 1], [1]]
  },
  cup: {
    playingHield: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 0, 1, 1, 0, 0, 1, 1, 0, 1],
      [1, 0, 1, 1, 0, 0, 1, 1, 0, 1],
      [1, 0, 1, 1, 0, 0, 1, 1, 0, 1],
      [0, 1, 1, 1, 0, 0, 1, 1, 1, 0],
      [0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
      [0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
      [0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
      [0, 0, 1, 1, 1, 1, 1, 1, 0, 0]
    ],
    topTips: [[4], [1, 1], [5, 1], [6, 2], [1, 5], [1, 5], [6, 2], [5, 1], [1, 1], [4]],
    leftTips: [[10], [1, 2, 2, 1], [1, 2, 2, 1], [1, 2, 2, 1], [3, 3], [4], [2], [2], [4], [6]]
  },
  cherry: {
    playingHield: [
      [0, 0, 0, 0, 0, 1, 1, 1, 1, 0],
      [0, 1, 1, 1, 1, 0, 0, 1, 0, 0],
      [1, 1, 1, 1, 1, 0, 1, 1, 0, 0],
      [1, 1, 1, 1, 0, 0, 1, 0, 0, 0],
      [1, 1, 0, 0, 1, 1, 1, 1, 1, 0],
      [1, 0, 0, 1, 1, 1, 1, 0, 1, 1],
      [0, 0, 0, 1, 1, 1, 1, 1, 0, 1],
      [0, 0, 0, 1, 1, 1, 1, 1, 0, 1],
      [0, 0, 0, 1, 1, 1, 1, 1, 1, 1],
      [0, 0, 0, 0, 1, 1, 1, 1, 1, 0]
    ],
    topTips: [[4], [4], [3], [3, 4], [2, 6], [1, 6], [1, 8], [3, 1, 4], [1, 2, 2], [4]],
    leftTips: [[4], [4, 1], [5, 2], [4, 1], [2, 5], [1, 4, 2], [5, 1], [5, 1], [7], [5]]
  },
  kettle: {
    playingHield: [
      [0, 0, 1, 1, 1, 1, 1, 0, 0, 0],
      [0, 1, 0, 0, 0, 0, 0, 1, 0 ,0],
      [0, 1, 0, 0, 1, 0, 0, 1, 0, 0],
      [0, 0, 1, 1, 1, 1, 1, 0, 0, 0],
      [0, 1, 1, 1, 1, 1, 1, 1, 0, 0],
      [1, 1, 1, 1, 1, 1, 1, 1, 0, 1],
      [1, 0, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 0, 0, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 0, 0, 1, 1, 1, 1, 1, 0],
      [0, 1, 1, 1, 1, 1, 1, 1, 0, 0]
    ],
    topTips: [[4], [2, 2, 2], [1, 4, 1], [1, 5, 1], [1, 8], [1, 7], [1, 7], [2, 6], [3], [3]],
    leftTips: [[5], [1, 1], [1, 1, 1], [5], [7], [8, 1], [1, 8], [1, 7], [2, 5], [7]]
  },
  cat: {
    playingHield: [
      [0, 0, 0, 0, 0, 0, 1, 1, 1, 0],
      [1, 0, 0, 0, 1, 0, 1, 0, 1, 1],
      [1, 1, 0, 1, 1, 0, 0, 0, 0, 1],
      [1, 1, 1, 1, 1, 0, 0, 0, 0, 1],
      [1, 0, 1, 0, 1, 0, 0, 0, 0, 1],
      [1, 1, 1, 1, 1, 0, 0, 1, 1, 1],
      [0, 1, 1, 1, 0, 0, 1, 1, 1, 1],
      [0, 0, 1, 1, 1, 1, 1, 1, 1, 1],
      [0, 0, 1, 1, 1, 1, 1, 1, 1, 1],
      [0, 0, 0, 1, 1, 1, 1, 0, 1, 1]
    ],
    topTips: [[5], [2, 2], [6], [2, 5], [5, 3], [3], [2, 4], [1, 4], [2, 5], [9]],
    leftTips: [[3], [1, 1, 1, 2], [2, 2, 1], [5, 1], [1, 1, 1, 1], [5, 3], [3, 4], [8], [8], [4, 2]]
  },
  snowman: {
    playingHield: [
      [1, 1, 1, 0, 0, 0, 0, 1, 1, 1],
      [0, 1, 0, 0, 1, 0, 1, 0, 1, 1],
      [1, 1, 0, 0, 0, 1, 1, 1, 1, 1],
      [0, 1, 0, 0, 0, 0, 0, 0, 1, 0],
      [1, 1, 1, 0, 0, 0, 0, 1, 1, 1],
      [1, 1, 0, 1, 1, 1, 1, 0, 1, 1],
      [1, 0, 0, 1, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 1, 0, 1, 0, 0, 0, 1],
      [1, 0, 0, 1, 0, 0, 0, 0, 0, 1],
      [1, 1, 0, 0, 0, 1, 0, 0, 1, 1]
    ],
    topTips: [[1, 1, 6], [6, 1], [1, 1], [4], [1, 1], [1, 1, 1, 1], [2, 1], [1, 1, 1], [6, 1], [3, 6]],
    leftTips: [[3, 3], [1, 1, 1, 2], [2, 5], [1, 1], [3, 3], [2, 4, 2], [1, 1, 1], [1, 1, 1, 1], [1, 1, 1], [2, 1, 2]]
  },
  giza: {
    playingHield: [
      [0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 0, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1],
      [1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1],
      [1, 0, 0, 1, 1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0],
      [1, 0, 0, 1, 1, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0],
      [1, 1, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      [1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0 ,0],
      [0, 1, 1, 1, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0],
      [1, 1, 1, 0, 0, 0, 0, 1, 0, 0, 1, 1, 1, 1, 0],
      [1, 1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1],
      [0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1],
      [1, 0, 0, 1, 0, 0 ,0 ,0, 0, 0, 1, 1, 0, 1, 1],
      [1, 1, 0, 1, 0, 0 ,0 ,0, 0, 0, 1, 0, 0, 0, 1],
      [1, 1, 1, 1, 0, 0 ,0 ,0, 0, 0, 1, 0, 0, 0, 1],
      [1, 1, 1, 0, 0, 0 ,0 ,0, 0, 0, 1, 0, 0, 0, 1]
    ],
    topTips: [[6, 2, 4], [2, 5, 3], [1, 3, 2], [1, 3, 2, 4], [7, 1], [3, 2], [4, 1], [4, 3], [5, 2], [1, 2, 1, 2], [3, 7], [2, 5], [1, 4], [2, 4], [3, 6]],
    leftTips: [[5, 8], [2, 5, 2, 2], [1, 8, 1], [1, 2, 4], [1, 4, 1], [2, 2, 1], [5], [3, 2, 2], [3, 1, 4], [2, 8], [2, 7], [1, 1, 2, 2], [2, 1, 1, 1], [4, 1, 1], [3, 1, 1]]
  },
  halloween: {
    playingHield: [
      [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
      [0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0],
      [0, 1, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 1, 0],
      [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
      [1, 0, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0, 1],
      [1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1],
      [1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1],
      [1, 0, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 0, 1],
      [1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1],
      [1, 0, 1, 1, 1, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1],
      [1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1],
      [1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1],
      [0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0],
      [0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0],
      [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0]
    ],
    topTips: [[9], [1, 1], [6, 2, 2], [1, 2, 4, 1], [2, 4, 6], [1, 4, 3, 1], [4, 3, 5], [1, 1, 3, 1], [4, 3, 5], [1, 4, 3, 1], [2, 4, 6], [1, 2, 4, 1], [6, 2, 2], [1, 1], [9]],
    leftTips: [[9], [1, 1, 1, 1, 1, 1], [2, 1, 1, 2], [1, 1, 1, 1, 1, 1, 1, 1], [1, 4, 4, 1], [1, 5, 5, 1], [1, 1, 3, 3, 1, 1], [1, 2, 2, 1], [1, 1, 1, 1, 1], [1, 3, 3, 1], [1, 11, 1], [1, 9, 1], [2, 7, 2], [1, 1, 1, 1, 1, 1], [9]]
  },
  weeper: {
    playingHield: [
      [1, 1, 1, 0 ,0, 1, 0, 0, 0, 1, 0, 0, 1, 1, 1],
      [1, 1, 0, 1, 1, 0, 0, 0, 0, 0, 1, 1, 0, 1, 1],
      [1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1],
      [1, 0, 0, 0, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 1],
      [1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 0, 1],
      [1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1],
      [0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0],
      [1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 1],
      [1, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1],
      [1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1],
      [1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1, 1, 1],
      [1, 1, 0, 0, 1, 1, 1, 1, 0, 0, 1, 0, 0, 1, 1],
      [1, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1]
    ],
    topTips: [[6, 6], [2, 3], [1, 1, 1, 1], [1, 2], [1, 1, 7, 2], [1, 4, 1], [4, 1, 1], [1, 1], [6, 1, 1], [1, 1, 2, 2, 1], [1, 4, 1, 2], [1, 2, 2], [1, 1, 1, 4, 1], [2, 3], [6, 6]],
    leftTips: [[3, 1, 1, 3], [2, 2, 2, 2], [1, 1, 1, 1, 1, 1], [1, 3, 3, 1], [1, 1, 2, 1, 2, 1], [1, 5, 5, 1], [2, 3], [1, 1, 1], [1, 1, 1], [1, 1, 1, 1, 1], [1, 1, 3, 1, 1, 1], [1, 1, 1], [2, 3, 3], [2, 4, 1, 2], [3, 1, 3]]
  },
  snail: {
    playingHield: [
      [1, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
      [1, 1, 0, 1, 1, 0, 0, 0, 0, 0, 1, 1, 1, 0, 1],
      [0, 1, 0, 0, 1, 0, 0, 1, 1, 1, 1, 0, 1, 0, 1],
      [1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1],
      [1, 0, 0, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0],
      [1, 1, 0, 1, 1, 0, 1, 0, 1, 0, 0, 1, 1, 1, 0],
      [1, 0, 0, 0, 1, 0, 1, 0, 1, 1, 0, 0, 0, 1, 0],
      [1, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 0],
      [0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 0, 0, 0, 1, 0],
      [0, 0, 1, 0, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0],
      [0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 0, 0],
      [0, 1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0],
      [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0],
      [1, 0, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 1, 1],
      [1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 1]
    ],
    topTips: [[2, 5, 3], [4, 1, 2, 2, 1], [1, 3, 2], [2, 1, 1, 1], [9, 1], [1, 2, 1], [5, 2, 1], [2, 2, 2, 1], [5, 2, 1, 1], [1, 2, 1, 1, 1], [4, 1, 1, 1, 1], [1, 2, 1, 1, 1, 2], [6, 1, 4, 1], [1, 7, 3], [4, 2]],
    leftTips: [[2, 2, 3], [2, 2, 3, 1], [1, 1, 4, 1, 1], [5, 3, 1, 3], [1, 3, 1, 4], [2, 2, 1, 1, 3], [1, 1, 1, 2, 1], [2, 1, 2, 5], [2, 2, 2, 1], [1, 2, 6], [1, 2, 1], [1, 6], [2, 2], [1, 4, 3, 2], [3, 3, 4]]
  },
  cowboy: {
    playingHield: [
      [0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0],
      [1, 1, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1],
      [1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1],
      [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
      [0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
      [0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
      [1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 1, 0, 1, 0, 0],
      [1, 0, 1, 1, 0, 0, 0, 0, 1, 0, 1, 0, 1, 0, 1],
      [0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 0, 1],
      [0, 0, 1, 0, 1, 1, 1, 0, 0, 1, 0, 0, 1, 1, 1],
      [0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 0],
      [1, 1, 1, 0, 0, 1, 1, 1, 1, 0, 1, 0, 0, 1, 0],
      [1, 1, 1, 0, 0, 0, 1, 1, 0, 1, 1, 1, 0, 0, 0],
      [1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0]
    ],
    topTips: [[2, 2, 3], [3, 1, 1, 4], [3, 1, 5], [7], [2, 3, 3], [3, 2, 4], [3, 2, 1, 5], [3, 2, 1, 3], [3, 2, 3, 2], [2, 2, 1, 3, 2], [6, 3], [3, 2], [2, 4, 1], [3, 3], [2, 3]],
    leftTips: [[4], [6], [2, 6, 2], [4, 5], [13], [10], [2, 1], [2, 1, 1, 3, 1], [1, 2, 1, 1, 1, 1], [1, 7, 1, 1], [1, 3, 1, 3], [2, 6, 1], [3, 4, 1, 1], [3, 2, 3], [3, 4]]
  }
}

let currentGame;

function createGameBoardElements() {
  clearTimer();
  for (let i = 0; i < currentGame.playingHield.length; i++) {
    createRowsPlayingField = document.createElement("div");
    createRowsPlayingField.classList.add("rows-playing-field");
    createSectionPlayingField.append(createRowsPlayingField);
    for (let j = 0; j < currentGame.playingHield[i].length; j++) {
      fieldSize = currentGame.playingHield[i].length;
      createCellPlayingField = document.createElement("button");
      createCellPlayingField.classList.add("cell-playing-field");
      createRowsPlayingField.append(createCellPlayingField);
      createCellPlayingField.innerHTML = currentGame.playingHield[i][j];
      if (j === 0) {
        let verticalLineFirstField = document.createElement("div");
        verticalLineFirstField.classList.add("vertical-line");
        createRowsPlayingField.prepend(verticalLineFirstField);
      }
      if ((j + 1) % 5 === 0) {
        let verticalLineField = document.createElement("div");
        verticalLineField.classList.add("vertical-line");
        createRowsPlayingField.append(verticalLineField);
      }
    }
    if (i === 0) {
      let horizontalLineFirst = document.createElement("div");
      horizontalLineFirst.classList.add("horizontal-line_first");
      createSectionPlayingField.prepend(horizontalLineFirst);
    }
    if ((i + 1) % 5 === 0) {
      let horizontalLine = document.createElement("div");
      horizontalLine.classList.add("horizontal-line");
      createSectionPlayingField.append(horizontalLine);
    }
  }
  changeFieldWidth();
}

function createElementsTopTips() {
  const createBlockTopTips= document.createElement("div");
  createBlockTopTips.classList.add("top-tips");
  createSectionPlayingField.prepend(createBlockTopTips);
  for (let i = 0; i < currentGame.topTips.length; i++) {
    const createTopTipsColumn = document.createElement("div");
    createTopTipsColumn.classList.add("column-top-tips");
    createBlockTopTips.append(createTopTipsColumn);
    for (let j = 0; j < currentGame.topTips[i].length; j++) {
      const elemTopTips = document.createElement("p");
      elemTopTips.classList.add("column-top-tips-item");
      createTopTipsColumn.append(elemTopTips);
      elemTopTips.innerHTML = currentGame.topTips[i][j];
    }
    if (i === 0) {
      createVerticalLineFirstTips = document.createElement("div");
      createVerticalLineFirstTips.classList.add("vertical-line_tips_first");
      createBlockTopTips.prepend(createVerticalLineFirstTips);
    }
    if ((i + 1) % 5 === 0) {
      createVerticalLineTips = document.createElement("div");
      createVerticalLineTips.classList.add("vertical-line_tips");
      createBlockTopTips.append(createVerticalLineTips);
    }
  }
}

function createElementsLeftTips() {
  document.querySelectorAll('.rows-playing-field').forEach((elem, index) => {
    const createBlockLeftTips = document.createElement("div");
    createBlockLeftTips.classList.add("left-tips");
    elem.prepend(createBlockLeftTips);
      for (let j = 0; j < currentGame.leftTips[index].length; j++) {
        const elemLeftTips = document.createElement("p");
        elemLeftTips.classList.add("row-left-tips-item");
        createBlockLeftTips.append(elemLeftTips);
        elemLeftTips.innerHTML = currentGame.leftTips[index][j];
      }
  });
}

function createDefaultGameBoard() {
  selectedLevel = "Easy";
  selectedGameName = "bomb";
  currentGame = allTasks.bomb;
  listSelectionGameEasy.selectedIndex = 1;
  clearGameBoard();
  createGameBoardElements();
  createElementsTopTips();
  createElementsLeftTips();
  cells = document.querySelectorAll(".cell-playing-field");
  processCellClicks();
}
createDefaultGameBoard();

function clearGameBoard() {
  while (createSectionPlayingField.firstChild) {
    createSectionPlayingField.removeChild(createSectionPlayingField.firstChild);
  }
}

function resetOtherDropdowns(selectedDropdown) {
  const allDropDowns = [listSelectionGameEasy, listSelectionGameMedium, listSelectionGameDiffcult];
  allDropDowns.forEach(dropdown => {
    if (dropdown !== selectedDropdown) {
      dropdown.selectedIndex = 0;
    } 
  });
}

listSelectionGameEasy.addEventListener('change', (event) => {
  getIndexOfSelectedElem = listSelectionGameEasy.selectedIndex;
  selectedLevel = "Easy";
  selectedGameName = event.target.value
  currentGame = allTasks[selectedGameName];
  resetOtherDropdowns(event.target);
  clearGameBoard();
  createGameBoardElements();
  createElementsTopTips();
  createElementsLeftTips();
  cells = document.querySelectorAll(".cell-playing-field");
  processCellClicks();
});

listSelectionGameMedium.addEventListener('change', (event) => {
  getIndexOfSelectedElem = listSelectionGameMedium.selectedIndex + 5;
  selectedLevel = "Medium";
  selectedGameName = event.target.value;
  currentGame = allTasks[selectedGameName];
  resetOtherDropdowns(event.target);
  clearGameBoard();
  createGameBoardElements();
  createElementsTopTips();
  createElementsLeftTips();
  cells = document.querySelectorAll(".cell-playing-field");
  processCellClicks();
});

listSelectionGameDiffcult.addEventListener('change', (event) => {
  getIndexOfSelectedElem = listSelectionGameDiffcult.selectedIndex + 10;
  selectedLevel = "Diffcult";
  selectedGameName = event.target.value
  currentGame = allTasks[selectedGameName];
  resetOtherDropdowns(event.target);
  clearGameBoard();
  createGameBoardElements();
  createElementsTopTips();
  createElementsLeftTips();
  cells = document.querySelectorAll(".cell-playing-field");
  processCellClicks();
});

function processCellClicks() {
  cells.forEach((cell)=> {
    cell.addEventListener("click", () => {
      cellFillingSound.play();
      if (!interval) {
        interval = setInterval(configureTheTimer, 1000);
      }
      if (cell.style.backgroundColor === "black") {
        cell.style.backgroundColor = "";
        soundClearDarkCell.play();
      } else {
        cell.style.backgroundColor = "black";
        if (cell.classList.contains("cross-in-cell")) {
          cell.classList.remove("cross-in-cell");
        }
      }
      checkTheCellsForCorrectFilling();
    });
    cell.addEventListener("contextmenu", (event) => {
      event.preventDefault();
      soundFillingCross.play();
      if (!cell.classList.contains("cross-in-cell")) {
        if (cell.style.backgroundColor === "black") {
          cell.style.backgroundColor = "";
          cell.classList.add("cross-in-cell");
        }
          cell.classList.add("cross-in-cell");
      } else {
        cell.classList.remove("cross-in-cell");
      }
    });
  });
}

function checkTheCellsForCorrectFilling() {
  let allCorrect = true;

  cells.forEach(cell => {
    if (cell.innerHTML === "1" && cell.style.backgroundColor !== "black") {
      allCorrect = false;
    }
    if (cell.innerHTML === "0" && cell.style.backgroundColor === "black") {
      allCorrect = false;
    }
  });

  if (allCorrect) {
    clearInterval(interval);
    soundOfVictory.play();
    createModalBlock.style.display = "block";
    createModalContext.innerHTML = `Great! You solved the nonogram in ${createElemTimer.textContent} seconds!`;
    countCorrectlyCompletedGames++;
    saveProperlyCompletedGame();
    fillOutTheTableOfRecordsName();
  }
}

btnShowSolution.addEventListener("click", () => {
  listSelectionGameEasy.disabled = true;
  listSelectionGameEasy.classList.add("disabled");
  listSelectionGameMedium.disabled = true;
  listSelectionGameMedium.classList.add("disabled");
  listSelectionGameDiffcult.disabled = true;
  listSelectionGameDiffcult.classList.add("disabled");
  btnChangeTheTopic.disabled = true;
  btnChangeTheTopic.classList.add("disabled");
  btnContinueLastGame.disabled = true;
  btnContinueLastGame.classList.add("disabled");
  btnRandomGame.disabled = true;
  btnRandomGame.classList.add("disabled")
  btnSaveGame.disabled = true;
  btnSaveGame.classList.add("disabled")
  soundOfClickingOnSolution.play();
  cells.forEach((cell)=> {
    if (cell.innerHTML === "1") {
      cell.style.backgroundColor = "black";
    }
    if (cell.innerHTML === "0") {
      cell.style.backgroundColor = "";
    }
    cell.classList.remove("cross-in-cell");
    cell.disabled = true;
    cell.classList.add("disabled");
  });
  clearInterval(interval);
  clearTimer();
  btnShowSolution.disabled = true;
  btnShowSolution.classList.add("disabled");
});

function generateRandomGame() {
  let allGameTitle = [...arrOfEasyLevelGameNames, ...arrOfMediumLevelGameNames, ...arrOfDiffcultLevelGameNames];
  const randomIndex = Math.floor(Math.random() * allGameTitle.length);
  randomGameTitle = allTasks[allGameTitle[randomIndex]];
  changeDisplayOfDataInForms(randomIndex);
}

btnRandomGame.addEventListener("click", () => {
  generateRandomGame();
  currentGame = randomGameTitle;
  clearGameBoard();
  createGameBoardElements();
  createElementsTopTips();
  createElementsLeftTips();
  cells = document.querySelectorAll(".cell-playing-field");
  processCellClicks();
});

function configureTheTimer() {
  second++;
  if (second < 10) {
    secondCountdown = `0${second}`;
  }
  if (second > 9) {
    secondCountdown = second;
  }
  if (second === 60) {
    second = 0;
    secondCountdown = `0${second}`;
    minutes++
    if (minutes < 10) {
      minuteCountdown = `0${minutes}`
    }
    if (minutes > 9) {
      minuteCountdown = minutes;
    }
  }
  minuteCountdown = `0${minutes}`;
  createElemTimer.innerHTML = `${minuteCountdown} : ${secondCountdown}`
}

function clearTimer() {
  clearInterval(interval);
  interval = undefined;
  minutes = 0;
  second = 0;
  createElemTimer.innerHTML = "00 : 00";
}

btnChangeTheTopic.addEventListener("click", () => {
  if(localStorage.getItem("theme") === "dark"){
    localStorage.removeItem("theme");
  } else {
    localStorage.setItem("theme", "dark");
  }
  changePageTheme()
});

function changePageTheme() {
  if(localStorage.getItem("theme") === "dark"){
    docHtml.classList.add("dark");
  } else {
    docHtml.classList.remove("dark");
  }
}
changePageTheme();

function changeFieldWidth() {
  if (fieldSize === 15) {
    createSectionPlayingField.style.width = "24.1rem";
  }
  if (fieldSize === 10) {
    createSectionPlayingField.style.width = "16rem";
  }
  if (fieldSize === 5) {
    createSectionPlayingField.style.width = "8rem";
  }
}

createModalWindowClose.addEventListener("click", () => {
  createModalBlock.style.display = "";
  cells.forEach(cell => {
    cell.style.backgroundColor = "";
    cell.classList.remove("cross-in-cell");
    cell.disabled = false;
  });
  clearTimer();
});

btnResetGame.addEventListener("click", () => {
  listSelectionGameEasy.disabled = false;
  listSelectionGameEasy.classList.remove("disabled");
  listSelectionGameMedium.disabled = false;
  listSelectionGameMedium.classList.remove("disabled");
  listSelectionGameDiffcult.disabled = false;
  listSelectionGameDiffcult.classList.remove("disabled");
  btnChangeTheTopic.disabled = false;
  btnChangeTheTopic.classList.remove("disabled");
  btnContinueLastGame.disabled = false;
  btnContinueLastGame.classList.remove("disabled");
  btnRandomGame.disabled = false;
  btnRandomGame.classList.remove("disabled");
  btnSaveGame.disabled = false;
  btnSaveGame.classList.remove("disabled");
  btnShowSolution.disabled = false;
  btnShowSolution.classList.remove("disabled");
  cells.forEach(cell => {
    cell.style.backgroundColor = "";
    cell.classList.remove("cross-in-cell");
    cell.disabled = false;
    cell.classList.remove("disabled")
  });
  clearTimer();
});

function muteTheSound() {
  if (!isSoundActive) {
    soundFillingCross.volume = 0.0;
    soundOfClickingOnSolution.volume = 0.0;
    soundOfVictory.volume = 0.0;
    cellFillingSound.volume = 0.0;
    soundClearDarkCell.volume = 0.0;
  } else {
    soundFillingCross.volume = 1.0;
    soundOfClickingOnSolution.volume = 1.0;
    soundOfVictory.volume = 1.0;
    cellFillingSound.volume = 1.0;
    soundClearDarkCell.volume = 1.0;
  }
}

createBlockOffAndOnSound.addEventListener("click", () => {
  if (createBlockOffAndOnSound.style.backgroundImage === 'url("./img/sound-is-on.png")') {
    createBlockOffAndOnSound.style.backgroundImage = 'url("./img/sound-in-off.png")';
    isSoundActive = false;
    muteTheSound();
  } else {
    createBlockOffAndOnSound.style.backgroundImage = 'url("./img/sound-is-on.png")';
    isSoundActive = true;
    muteTheSound();
  }
});

window.addEventListener("load", function() {
  const latestGamesFromLocalStorage = localStorage.getItem("Correctly_Completed_Games");
  if (latestGamesFromLocalStorage) {
    correctlyCompletedGames = JSON.parse(latestGamesFromLocalStorage);
    arrKeyCorrectlyCompletedGames = Object.values(correctlyCompletedGames);
    countCorrectlyCompletedGames = arrKeyCorrectlyCompletedGames.length;
  }
  countCorrectlyCompletedGames++;
});

function saveProperlyCompletedGame() {
  correctlyCompletedGames[countCorrectlyCompletedGames] = arrForTableRecord;
  arrForTableRecord = [selectedGameName, selectedLevel, createElemTimer.textContent];
  arrKeyCorrectlyCompletedGames.push(arrForTableRecord);
  if (arrKeyCorrectlyCompletedGames.length > 5) {
    let keyToRemove = arrKeyCorrectlyCompletedGames.shift();
    delete correctlyCompletedGames[keyToRemove];
  }
  localStorage.setItem("Correctly_Completed_Games", JSON.stringify(arrKeyCorrectlyCompletedGames));
}

function saveGameState() {
  cells.forEach((cell, index) => {
    const bgColorCell = cell.style.backgroundColor;
    const hasCellCross = cell.classList.contains("cross-in-cell");
    localStorage.setItem(`cell_${index}_color`, bgColorCell);
    localStorage.setItem(`cell_${index}_cross`, hasCellCross);
  });
  localStorage.setItem("last_save_name_game", JSON.stringify(currentGame));
  clearInterval(interval)
  localStorage.setItem("last_save_game_time_minutes", minutes);
  localStorage.setItem("last_save_game_time_second", second);
  localStorage.setItem("last_save_game_selected_in_the_form_field", getIndexOfSelectedElem);
}

function loadGameState() {
  cells.forEach((cell, index) => {
    const savedBgColorCell = localStorage.getItem(`cell_${index}_color`);
    const savedHasCellCross = localStorage.getItem(`cell_${index}_cross`) === "true";
    if (savedBgColorCell) {
      cell.style.backgroundColor = savedBgColorCell;
    }
    if (savedHasCellCross) {
      cell.classList.add("cross-in-cell");
    } else {
      cell.classList.remove("cross-in-cell");
    }
  });
  minutes = localStorage.getItem("last_save_game_time_minutes");
  second = localStorage.getItem("last_save_game_time_second") - 1;
  configureTheTimer();
  localStorage.getItem("last_save_game_selected_in_the_form_field");
  changeDisplayOfDataInForms(localStorage.getItem("last_save_game_selected_in_the_form_field") - 1);
}

btnSaveGame.addEventListener("click", () => {
  saveGameState();
});

btnContinueLastGame.addEventListener("click", () => {
  currentGame = JSON.parse(localStorage.getItem("last_save_name_game"));
  clearGameBoard();
  createGameBoardElements();
  createElementsTopTips();
  createElementsLeftTips();
  cells = document.querySelectorAll(".cell-playing-field");
  processCellClicks();
  loadGameState();
});

function createElemToFillTheTableRecords(strToFill, num) {
  listElemCorrectlyCompletedGames = [];
  for (let i = 0; i < strToFill.length; i++) {
    str = document.createElement("h4");
    str.append(strToFill[i][num]);
    str.classList.add("title-correctly-completed-games");
    listElemCorrectlyCompletedGames.push(str);
  }
  return listElemCorrectlyCompletedGames;
}

function fillOutTheTableOfRecordsName() {
  clearTableRecord();
  let dataOnCorrectlyCompletedGames = JSON.parse(localStorage.getItem("Correctly_Completed_Games"));
  if (dataOnCorrectlyCompletedGames) {
    dataOnCorrectlyCompletedGames.sort((a, b) => {
      const timeA = sortTheTableOfRecordsByTime(a[2]);
      const timeB = sortTheTableOfRecordsByTime(b[2]);
      return timeA - timeB;
    });
    createBodyTableRecordName.append(...createElemToFillTheTableRecords(dataOnCorrectlyCompletedGames, 0));
    createBodyTableRecordLevel.append(...createElemToFillTheTableRecords(dataOnCorrectlyCompletedGames, 1))
    createBodyTableRecordTime.append(...createElemToFillTheTableRecords(dataOnCorrectlyCompletedGames, 2));
  }
}
fillOutTheTableOfRecordsName();

function clearTableRecord() {
  while (createBodyTableRecordName.children.length > 1) {
    createBodyTableRecordName.removeChild(createBodyTableRecordName.lastElementChild);
  }
  while (createBodyTableRecordLevel.children.length > 1) {
    createBodyTableRecordLevel.removeChild(createBodyTableRecordLevel.lastElementChild);
  }
  while (createBodyTableRecordTime.children.length > 1) {
    createBodyTableRecordTime.removeChild(createBodyTableRecordTime.lastElementChild);
  }
}

function sortTheTableOfRecordsByTime(time) {
  const [min, sec] = time.split(':').map(Number);
  return min * 60 + sec;
}

function changeDisplayOfDataInForms(index) {
  if (index < 5) {
    selectedLevel = "Easy";
    listSelectionGameEasy.selectedIndex = index + 1;
    selectedGameName = listSelectionGameEasy.options[index + 1].innerHTML;
    listSelectionGameMedium.selectedIndex = 0;
    listSelectionGameDiffcult.selectedIndex = 0;
  }
  if (index > 5 && index < 11) {
    selectedLevel = "Medium";
    listSelectionGameMedium.selectedIndex = index - 4;
    selectedGameName = listSelectionGameMedium.options[index - 4].innerHTML;
    listSelectionGameEasy.selectedIndex = 0;
    listSelectionGameDiffcult.selectedIndex = 0;
  }
  if (index > 10 && index < 16) {
    selectedLevel = "Diffcult";
    listSelectionGameDiffcult.selectedIndex = index - 9;
    selectedGameName = listSelectionGameDiffcult.options[index - 9].innerHTML;
    listSelectionGameEasy.selectedIndex = 0;
    listSelectionGameMedium.selectedIndex = 0;
  }
}