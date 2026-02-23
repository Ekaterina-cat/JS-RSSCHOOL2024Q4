import FileHandler from "./filehandler";
import List from "./list";

export class ListManager extends List {
    constructor() {
        super();
    }

    public getInputs() {
        const data = this.extractData();
        FileHandler.saveListToFile(data);
    }

    public checklist() {
        const data = this.extractData(true);
        return data;
    }

    private extractData(checkLength: boolean = false): { [key: string]: string }[] {
        const arr = this.list.element.children;
        const data: { [key: string]: string }[] = [];
        Array.from(arr).forEach(elem => {
            const itemData: { [key: string]: string } = {};
            Array.from(elem.children).forEach(i => {
                if (i instanceof HTMLInputElement) {
                    if (!checkLength || i.value.length !== 0) {
                        itemData[i.className] = i.value;
                    }
                } else if (i instanceof HTMLLabelElement) {
                    itemData[i.className] = i.textContent || '';
                }
            });
            if (!checkLength || Object.keys(itemData).length >= 3) {
                data.push(itemData);
            }
            console.log(data);
        });
        return data;
    }
}