import OptionsPage from "../components/page/options";
import Picker from "../components/page/picker";
import FileHandlerLoad from "./filehandlerload";

export class OptionsPageEvent {
    private optionsPage: OptionsPage;
    picker: Picker;

    constructor(optionsPage: OptionsPage) {
        this.optionsPage = optionsPage;
        this.setupEventListeners();
        this.picker = new Picker();
    }

    private setupEventListeners(): void {
        this.optionsPage.eventEmitter.on('addOption', (serialNumber: number, label: string, inputText: string, inputNumber: string) => {
            this.optionsPage.list.addListItem(serialNumber, label, inputText, inputNumber);
        });
        this.optionsPage.eventEmitter.on('clearList', () => {
            this.optionsPage.list.clearList();
        });
        this.optionsPage.list.addListItem(1, '', '', '');
        this.optionsPage.eventEmitter.on('save', () => {
            this.optionsPage.list.getInputs();
        });
        this.optionsPage.eventEmitter.on('load', () => {
            this.optionsPage.list.clearList();
            FileHandlerLoad.loadListFromFile(this.optionsPage.list);
        });
        this.optionsPage.eventEmitter.on('modalOrPicker', () => {
            const data = this.optionsPage.list.checklist();
            if(data.length >= 2) {
                window.location.hash = 'picker';                
            } else {
                this.optionsPage.container.append(this.optionsPage.modalWin.render());
                this.optionsPage.modalWin.render().style.display = 'block';
            }
            return this.optionsPage.list.checklist();
        });
        this.optionsPage.eventEmitter.on('pastle', () => {
            this.optionsPage.container.append(this.optionsPage.modalPastel.render());
            this.optionsPage.modalPastel.render().style.display = 'block';
        });
    }
}