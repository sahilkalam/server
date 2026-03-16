const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static('public'));

const messagesDB = {};

app.post('/api/create', (req, res) => {
    // isAnonymous flag ko receive kar rahe hain
    const { senderName, receiverName, customMessage, isAnonymous } = req.body;
    
    const uniqueId = Math.random().toString(36).substring(2, 8);
    
    messagesDB[uniqueId] = { senderName, receiverName, customMessage, isAnonymous };
    
    res.json({ success: true, linkId: uniqueId });
});

app.get('/api/message/:id', (req, res) => {
    const data = messagesDB[req.params.id];
    if (data) {
        res.json({ success: true, data });
    } else {
        res.status(404).json({ success: false, error: 'Message not found!' });
    }
});

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`App running on http://localhost:${PORT}`);
});