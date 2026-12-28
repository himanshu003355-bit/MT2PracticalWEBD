const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Welcome Route
app.get('/', (req, res) => {
    fs.readFile(path.join(__dirname, 'pages', 'welcome.html'), 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Error loading Welcome page');
        }
        res.send(data);
    });
});

// Services Route
app.get('/services', (req, res) => {
    fs.readFile(path.join(__dirname, 'pages', 'services.html'), 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Error loading Services page');
        }
        res.send(data);
    });
});

// Gallery Route
app.get('/gallery', (req, res) => {
    fs.readFile(path.join(__dirname, 'pages', 'gallery.html'), 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Error loading Gallery page');
        }
        res.send(data);
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
