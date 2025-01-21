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

const createBlockGameField = document.createElement("div");
createBlockGameField.classList.add("section-block-field-game");
createBlockFieldAndTimer.prepend(createBlockGameField);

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

let arrNameControlBtn = ["solution", "random game", "reset game", "continue last game", "change tne topic"];
let listControlBtn;
let btnShowSolution;
let btnRandomGame;
let btnResetGame;
let btnContinueLastGame;
let btnChangeTheTopic;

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
    if (btnControl.textContent.toLowerCase() === "reset game") {
      btnResetGame = btnControl;
    }
    if (btnControl.textContent.toLowerCase() === "continue last game") {
      btnContinueLastGame = btnControl;
    }
    if (btnControl.textContent.toLowerCase() === "change tne topic") {
      btnChangeTheTopic = btnControl;
    }
  }
  console.log();
  
  return listControlBtn;
}
createBlockControlBtn.append(...createElemControlButton());

const easyLevelGameSelectionForm = document.createElement("form");
easyLevelGameSelectionForm.classList.add("section-block-level_form");
createNameEasyLevel.after(easyLevelGameSelectionForm);

const listSelectionGameEasy = document.createElement("select");
listSelectionGameEasy.classList.add("section-block-level_form-list");
easyLevelGameSelectionForm.prepend(listSelectionGameEasy);

let elemsDropDownListEasy;
function createElemDropDownListEasyLevel() {
  elemsDropDownListEasy = [];
  for (let i = 0; i < 5; i++) {
    elemOption = document.createElement("option");
    elemOption.append(i);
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

let elemsDropDownListMedium;
function createElemDropDownListMediumLevel() {
  elemsDropDownListMedium = [];
  for (let i = 0; i < 5; i++) {
    elemOption = document.createElement("option");
    elemOption.append(i);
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

let elemsDropDownListDiffcult;
function createElemDropDownListDiffcultLevel() {
  elemsDropDownListDiffcult = [];
  for (let i = 0; i < 5; i++) {
    elemOption = document.createElement("option");
    elemOption.append(i);
    elemOption.classList.add("section-block-level_form-list-option");
    elemsDropDownListDiffcult.push(elemOption);
  }
  return elemsDropDownListDiffcult;
}
listSelectionGameDiffcult.append(...createElemDropDownListDiffcultLevel());