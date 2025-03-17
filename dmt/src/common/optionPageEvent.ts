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
            // this.optionsPage.container.append(this.optionsPage.modalWin.render());
            // this.optionsPage.modalWin.render().style.display = 'block';
            window.location.hash = 'picker'
        });

        this.optionsPage.eventEmitter.on('pastle', () => {
            this.optionsPage.container.append(this.optionsPage.modalPastel.render());
            this.optionsPage.modalPastel.render().style.display = 'block';
        });
    }
}