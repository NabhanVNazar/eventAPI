const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const bcrypt = require('bcrypt');
const dotenv = require('dotenv');


const app = express();
const port = process.env.PORT || 3000;
dotenv.config();

app.use(express.json());
app.use(cookieParser());
app.use(cors());

//middlewares
const authMiddleware = (req, res, next) => {
    const token = req.cookies.authToken;
    if (token === 'valid-token') {
        next();
    } else {
        res.status(401).json({ message: 'Unauthorized' });
    } 
};

//data

const data = []

//routes
app.get('/api/events', (req, res) => {
    res.json(data);
});

app.post('/api/events', (req, res) => {
    const { eventName, date, location, description } = req.body;
    const newEvent = { id: data.length + 1, eventName, date, location, description };
    data.push(newEvent);
    res.status(201).json(newEvent);
});

app.put('/api/events/:id', (req, res) => {
    const eventId = parseInt(req.params.id);
    const { eventName, date, location, description } = req.body;
    const event = data.find(e => e.id === eventId);
    if (event) {
        event.eventName = eventName;
        event.date = date;
        event.location = location;
        event.description = description;
        res.json(event);
    } else {
        res.status(404).json({ message: 'Event not found' });
    }
});

app.delete('/api/events/:id', (req, res) => {
    const eventId = parseInt(req.params.id);
    const eventIndex = data.findIndex(e => e.id === eventId);
    if (eventIndex !== -1) {
        data.splice(eventIndex, 1);
        res.status(204).end();
    }
    else {
        res.status(404).json({ message: 'Event not found' });
    }
});

//start server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

module.exports = app;
