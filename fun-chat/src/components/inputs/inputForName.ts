import CreateInputForAutoriz from "./generalInputsForAutoriz";

class CreateInputForName extends CreateInputForAutoriz {
    constructor(){
        super('input_for_name', 'Name', 'Enter a name');
    }
}

export default CreateInputForName;