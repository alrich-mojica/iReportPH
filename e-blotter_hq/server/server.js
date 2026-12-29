const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const router = require('./routes/router')


const app = express();
app.use(cors());
app.use(express.json());

const headquarter_db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
    database: 'eblotter_headquarter'
});

headquarter_db.connect((err) => {
    if(err) throw err;
    console.log('MySQL Connected...');
});

const trece_branch_db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
    database: 'eblotter_trece_branch'
});

trece_branch_db.connect((err) => {
    if(err) throw err;
    console.log('MySQL Connected...');
});

const dasma_branch_db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
    database: 'eblotter_dasma_branch'
});

dasma_branch_db.connect((err) => {
    if(err) throw err;
    console.log('MySQL Connected...');
});

app.get('/', (req, res) => {
  res.json({ message: 'Hello from the server!' });
});

app.use(router(trece_branch_db,dasma_branch_db,headquarter_db));

app.listen(3333, () => {
    console.log('Server is running');
    });