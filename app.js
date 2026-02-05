

// 1. Obtener todos los usuarios
const getUsuarios = () => 
    fetch(`${URL}/users`).then(res => res.json()).then(console.table);

// 2. Usuario específico 
const getUsuario = (id) => 
    fetch(`${URL}/users/${id}`).then(res => res.json()).then(console.log);

// 3. Posts de un usuario 
const getPosts = (id) => 
    fetch(`${URL}/posts?userId=${id}`).then(res => res.json()).then(console.table);


getUsuarios();
getUsuario(1);
getPosts(1);