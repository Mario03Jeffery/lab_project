import model from '../model.js';

//const user = require('./model');

async function createUser(name, email){
    const id = await model.createUser(name, email);

    console.log('User created successfully with ID:', id);
}

async function getUserById(id){
    const userdata = await model.getUserById(id);
    if (userdata){
        console.log('user found:', userdata);
    }else{
        console.log('User not found');
    }
}

async function getAllUsers(){
    const users = await model.getAllUsers();
    console.log('All users:', users);
}

async function updateUser(id, name, email){
    const update = await model.updateUser(id, name, email);
    if (update > 0){
        console.log('User updated successfully');
    }else{
        console.log('User not found or no changes made');
    }
}

async function deleteUser(id){
    const deleted = await model.deleteUser(id);
    if (deleted > 0){
        console.log('User deleted successfully');
    }else{
        console.log('User not found or deletion failed');
    }
}

export default {
    createUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
}