const fs = require('fs');
const filename = 'src.txt';
const content = 'HTML,CSS,Javascript,Typescript,MongoDB,Express.is,React.js,Node.js';

fs.writeFile(filename, content, 'utf8', (err) => {
    if (err) {
        console.error('Error writing file:', err);
        return;
    }
    console.log('Successfully created and wrote');
});