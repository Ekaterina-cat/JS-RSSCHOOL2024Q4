"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("./sources.css");
class Sources {
    draw(data) {
        const fragment = document.createDocumentFragment();
        const sourceItemTemp = document.querySelector('#sourceItemTemp');
        if (sourceItemTemp instanceof HTMLTemplateElement) {
            data.forEach((item) => {
                const sourceClone = sourceItemTemp.content.cloneNode(true);
                if (sourceClone instanceof DocumentFragment) {
                    const sourceItemName = sourceClone.querySelector('.source__item-name');
                    if (sourceItemName)
                        sourceItemName.textContent = item.name;
                    const sourceItem = sourceClone.querySelector('.source__item');
                    if (sourceItem)
                        sourceItem.setAttribute('data-source-id', item.id);
                }
                fragment.append(sourceClone);
            });
        }
        const sourceElem = document.querySelector('.sources');
        if (sourceElem) {
            sourceElem.append(fragment);
        }
    }
}
exports.default = Sources;
