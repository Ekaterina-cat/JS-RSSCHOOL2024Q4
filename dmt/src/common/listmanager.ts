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
                }
            });
            data.push(itemData);
            console.log(data);
        });
        // fs.writeFileSync('listData.json', JSON.stringify(data, null, 2));
    }
}

export default ListManager;