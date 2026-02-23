import FileHandler from "./filehandler";
import List from "./list";
import { ListItem } from "./templates/type";

class FileHandlerLoad extends FileHandler {
    constructor () {
        super()
    }

    static loadListFromFile(listInstance: List) {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.onchange = (event) => {
            const target = event.target as HTMLInputElement;
            if (target && target.files && target.files.length > 0) {
                const file = target.files[0];
                const reader = new FileReader();
                reader.onload = (e) => {
                    try {
                        const jsonData: ListItem[] = JSON.parse(e.target?.result as string);
                        listInstance.clearList();
                        jsonData.forEach((item: ListItem) => {
                            const serialNumber = parseInt(item.label.substring(1), 10);
                            listInstance.addListItem(serialNumber, item['input-text'], item['input-number'], item.label);
                        });
                    } catch (error) {
                        console.error('Error parsing JSON file:', error);
                    }
                };
                reader.readAsText(file);
            }
        };
        input.click();
    }
}

export default FileHandlerLoad;