let users = JSON.parse(localStorage.getItem('users')) || [];
let posts = JSON.parse(localStorage.getItem('posts')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;


function saveData() {
localStorage.setItem('users', JSON.stringify(users));
localStorage.setItem('posts', JSON.stringify(posts));
localStorage.setItem('currentUser', JSON.stringify(currentUser));
}


function register() {
const usuario = document.getElementById('regUsuario').value;
const clave = document.getElementById('regClave').value;
const nombre = document.getElementById('regNombre').value;
const apellido = document.getElementById('regApellido').value;


if (users.find(u => u.usuario === usuario)) {
alert('El usuario ya existe');
return;
}


users.push({ usuario, clave, nombre, apellido });
saveData();
alert('Registro exitoso');
}


function login() {
const usuario = document.getElementById('loginUsuario').value;
const clave = document.getElementById('loginClave').value;


const user = users.find(u => u.usuario === usuario && u.clave === clave);
if (user) {
currentUser = user;
saveData();
document.getElementById('postForm').classList.remove('hidden');
document.getElementById('loginForm').classList.add('hidden');
document.getElementById('registerForm').classList.add('hidden');
renderPosts();
} else {
alert('Usuario o clave incorrectos');
}
}


function logout() {
currentUser = null;
saveData();
document.getElementById('postForm').classList.add('hidden');
document.getElementById('loginForm').classList.remove('hidden');
document.getElementById('registerForm').classList.remove('hidden');
}


function addPost() {
const content = document.getElementById('postContent').value;
if (content.trim() === '') return;


posts.unshift({ user: currentUser.nombre + ' ' + currentUser.apellido, content });
document.getElementById('postContent').value = '';
saveData();
renderPosts();
}


function renderPosts() {
const postsDiv = document.getElementById('posts');
postsDiv.innerHTML = '';
posts.forEach(p => {
const div = document.createElement('div');
div.classList.add('post');
div.innerHTML = `<strong>${p.user}</strong><p>${p.content}</p>`;
postsDiv.appendChild(div);
});
}



renderPosts();


if (currentUser) {
document.getElementById('postForm').classList.remove('hidden');
document.getElementById('loginForm').classList.add('hidden');
document.getElementById('registerForm').classList.add('hidden');
}