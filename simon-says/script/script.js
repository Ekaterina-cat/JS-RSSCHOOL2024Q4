const headerElem = document.createElement('header');
headerElem.classList.add('header');
document.body.append(headerElem);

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

const keyboadBlockElem = document.createElement('div');
keyboadBlockElem.classList.add('section-block-keyboard');
globalBlockElem.append(keyboadBlockElem);

const listKeys = document.createElement('ul');
listKeys.classList.add('section-block-keyboard_list');
keyboadBlockElem.append(listKeys);

const arrNumKeys = [];
const firstArrKeys = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"];
const secondArrKeys = ["A", "S", "D", "F", "G", "H", "J", "K", "L"];
const thirdArrKeys = ["Z", "X", "C", "V", "B", "N", "M"];
const arrKeys = [...firstArrKeys, ...secondArrKeys, ...thirdArrKeys];

let itemList;
function addElemKeyboard () {
  itemList = result = [];
  for(let i = 0; i < arrKeys.length; i++){
    li = document.createElement("li");
    li.append(arrKeys[i]);
    li.classList.add("keyboard_list-item")
    result.push(li);
  };
  return result;
};
listKeys.append(...addElemKeyboard());