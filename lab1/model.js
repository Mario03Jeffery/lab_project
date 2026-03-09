import sqlConnection from './appExpress.js';


//const db  = require('./appExpress.js');

async function createUser(name, email){
    const [result] = await sqlConnection.execute('INSERT INTO users (name, email) VALUES (?, ?)',
        [name, email]
    );
    return result.insertId;
}

async function getUserById(id){
    const [rows] = await sqlConnection.execute('SELECT * FROM users WHERE id = ?', [id]);

    return rows[0];
}

async function getAllUsers() {
    const [rows] =  await sqlConnection.execute('SELECT * FROM users');

    return rows;
}

async function updateUser(id, name, email) {
    const [result] =  await sqlConnection.execute('UPDATE users SET name = ?, email = ? WHERE id = ?', 
        [name, email, id]
    );
    return result.affectedRows > 0;
}

async function deleteUser(id) {
    const [result] =  await sqlConnection.execute('DELETE FROM users WHERE id = ?',
        [id]
    );
    return result.affectedRows > 0;
}

export default {
    createUser,
    getAllUsers,
    getUserById,  
    updateUser,
    deleteUser
}
