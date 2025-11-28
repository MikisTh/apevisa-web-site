// Mock auth service using localStorage


const USERS_KEY = 'apevisa_users'


function _readUsers(){
try{
return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
}catch(e){return []}
}


function _writeUsers(u){
localStorage.setItem(USERS_KEY, JSON.stringify(u))
}


export function register(user){
const users = _readUsers()
// simple unique check by login (matricula or doc)
if(users.find(x=>x.login === user.login)){
return { ok:false, message:'Usuário já existe' }
}
users.push(user)
_writeUsers(users)
// auto-login
localStorage.setItem('apevisa_user', JSON.stringify({ login:user.login, name:user.name }))
return { ok:true }
}


export function login(login, password){
const users = _readUsers()
const u = users.find(x=>x.login === login && x.password === password)
if(!u) return { ok:false, message:'Credenciais inválidas' }
localStorage.setItem('apevisa_user', JSON.stringify({ login:u.login, name:u.name }))
return { ok:true, user:{ login:u.login, name:u.name } }
}


export function getCurrentUser(){
try{
return JSON.parse(localStorage.getItem('apevisa_user'))
}catch(e){return null}
}