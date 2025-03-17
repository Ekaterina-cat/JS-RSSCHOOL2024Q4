import OptionsPage from "../components/page/options";

export class OptionsPageEvent {
    private optionsPage: OptionsPage;

    constructor(optionsPage: OptionsPage) {
        this.optionsPage = optionsPage;
        this.setupEventListeners();
    }

    private setupEventListeners(): void {
        this.optionsPage.eventEmitter.on('addOption', (serialNumber: number) => {
            this.optionsPage.list.addListItem(serialNumber);
        });

        this.optionsPage.eventEmitter.on('clearList', () => {
            this.optionsPage.list.clearList();
        });

        this.optionsPage.list.addListItem(1);

        this.optionsPage.eventEmitter.on('save', () => {
            this.optionsPage.list.getInputs();
        });

        this.optionsPage.eventEmitter.on('modalOrPicker', () => {
            if(this.optionsPage.list.checklist().length >= 2) {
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