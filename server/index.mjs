import express from 'express';
import path from 'path';
import url from 'url';
import cors from 'cors';
import mongoose from 'mongoose';
import Todo from './todo.mjs';

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// const cors = require('cors');

const mongoUrl = 'monogdb://localhost:27017/db1';
mongoose.connect(mongoUrl);

mongoose.connection.on('open', () => {
    console.log('MongoDB is connected successfully');
});

mongoose.connection.on('error', () => {
    console.log('MongoDB is failed to connect');
});

const app = express();
app.use('cors');
// app.use(express.static('build'));

// create()
app.post('/todo', (req, res) => {
    const { title, isDone } = req.body;
    console.log('New todo: ', title, isDone);
    const todo = new Todo({
        title,
        isDone
    });
    
    return todo.save()
        .then(newTodo => {
            console.log('A new todo is created ', newTodo);
            res.send(newTodo);
        })
        .catch(() => {
            onsole.log('A new todo is failed to create');
        })
});

// read()
app.get('/todo-list', (req, res) => {
    return Todo.find()
        .then(data => {
            res.send(data);
        })
});

// update()
app.put('/', (req, res) => {
    res.send('Update end-point is started');
});

// delete()
app.delete('/', (req, res) => {
    res.send('Delete end-point is started');
});

app.listen(5555, () => {
    console.log('Server started at port: 5555');
})
