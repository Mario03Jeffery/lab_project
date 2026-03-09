import express from 'express';
import sql from 'mysql2/promise';
import control from './controller.js';



const app = express();
//const controller = require('./controller.js');

const sqlConnection = await sql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Mario0304Jeffery',
    database: 'lab4_db'
});

const port = 3000;

app.use(express.json());

app.get('/users', (req, res) => {
  res.json([
    { id: 1, name: 'John Doe', email: 'john.doe@example.com'},
    {id: 2, name: 'Mario Ehiagwin', email: 'mario.ehiagwin@example.com'}
  ]);
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

app.get('/users', control.getAllUsers);
app.get('/users/:id', control.getUserById);
app.post('/users', control.createUser);
app.put('/users/:id', control.updateUser);
app.delete('/users/:id', control.deleteUser);





sqlConnection.connect((err) => {
    if (err) {
        console.error('Error connecting to databse');

    }else {
        console.log('Connected to database');
    }
});


export default sqlConnection;


