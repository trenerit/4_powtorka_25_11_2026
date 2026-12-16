import express from 'express';

const app = express();

const port = 3000;

const tabUsers = [
    {id: 1, login: 'anowak', age: 30, boss: false},
    {id: 2, login: 'pkania', age: 50, boss: true},
    {id: 3, login: 'akowalski', age: 40, boss: false}
  ];

app.get('/', (req, res) => {
    res.send('Hello Express.js');
});

app.get('/users', (req, res) => {
    res.json(tabUsers);
});

app.listen(port, () => {
    console.log('Odpalony Express.js');
});