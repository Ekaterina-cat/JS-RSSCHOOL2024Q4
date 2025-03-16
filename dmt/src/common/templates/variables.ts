export const btnName = [
    {textContent: 'Add Option', id: 'btnAdd', class: 'btn btn-option'}, 
    {textContent: 'Pastle list', id: 'btnPastle', class: 'btn btn-option'}, 
    {textContent: 'Clear list', id: 'btnClear', class: 'btn btn-option'}, 
    {textContent: 'Save list to file', id: 'btnSave', class: 'btn btn-option'}, 
    {textContent: 'Load list from file', id: 'btnLoad', class: 'btn btn-option'}, 
    {textContent: 'Start', id: 'btnStart', class: 'btn btn-option'}
];

export const modalPastel: string = `
Paste a list of new options in a CSV-like format:

title,1                 -> | title                 | 1 |
title with whitespace,2 -> | title with whitespace | 2 |
title , with , commas,3 -> | title , with , commas | 3 |
title with "quotes",4   -> | title with "quotes"   | 4 |`;