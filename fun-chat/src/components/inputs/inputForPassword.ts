import CreateInputForAutoriz from "./generalInputsForAutoriz";

class CreateInputForPassword extends CreateInputForAutoriz {
    constructor(){
        super('input_for_password', 'Password', 'Enter the password');
    }
}

export default CreateInputForPassword;