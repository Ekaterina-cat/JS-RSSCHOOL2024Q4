import FileHandler from "./filehandler";
import List from "./list";

class ListManager extends List {
    constructor() {
        super()
    }

    getInputs() {
        const arr = this.list.element.children;
        console.log(arr);
        const data: { [key: string]: string }[] = [];
        Array.from(arr).forEach(elem => {
            const itemData: { [key: string]: string } = {};
            Array.from(elem.children).forEach(i => {
                if (i instanceof HTMLInputElement) {
                    itemData[i.className] = i.value;
                } else if (i instanceof HTMLLabelElement) {
                    itemData[i.className] = i.textContent || '';
                }
            });
            data.push(itemData);
            console.log(data);
        });
        FileHandler.saveListToFile(data);
    }
}

export default ListManager;