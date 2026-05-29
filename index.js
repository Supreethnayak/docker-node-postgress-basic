const express = require('express');
const app = express();
const { Client } = require('pg');

const client = new Client({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 5435,
    user: 'postgres',
    password: 'postgres',
    database: 'postgres',
})

client.connect().then(() => {
    console.log('Connected to PostgreSQL');
}).catch((err) => {
    console.error('Error connecting to PostgreSQL', err);
});

app.get('/', (req, res) => {
    res.send('node + postgress + docker = 🚀');
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});