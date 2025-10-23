const express = require('express');
const path = require('path');
const app = express();
port = 3000;

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () =>{
    console.log('Server rybbubg at <http://localhost>:${port}/');
});