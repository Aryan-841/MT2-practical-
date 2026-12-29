const mongoose = require('mongoose');
const express = require('express');
mongoose.connect('mongodb://127.0.0.1:27017/mtPracticalDB')
    .then(() => console.log('MongoDB Connected Successfully!'))
    .catch(err => console.log('MongoDB Connection Error:', err));
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;
 
app.get(['/', '/home'], (req, res) => {
    fs.readFile(path.join(__dirname, 'home.html'), 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Error loading Home page');
        }
        res.send(data);
    });
});
 
app.get('/about', (req, res) => {
    fs.readFile(path.join(__dirname, 'about.html'), 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Error loading About page');
        }
        res.send(data);
    });
});
app.get('/contact', (req, res) => {
    fs.readFile(path.join(__dirname, 'contact.html'), 'utf8', (err, data) => {
        if (err) {
            return res.status(500).send('Error loading Contact page');
        }
        res.send(data);
    });
});
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});