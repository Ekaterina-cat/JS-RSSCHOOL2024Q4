class FileHandler {
    static saveListToFile(listData: {}) {
        const jsonString = JSON.stringify(listData, null, 2);

        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = 'list-option.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    }

    // static loadListFromFile() {
        
    // }
}

export default FileHandler;