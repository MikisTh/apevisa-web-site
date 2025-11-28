export default function Header() {
  return (
    <header>
      <div className="container">
        <h1>Apevisa – Pernambuco</h1>

        <nav>
          <ul>
            <li><a href="#inicio">Início</a></li>
            <li><a href="#servicos">Serviços</a></li>
            <li><a href="#documentos">Documentos</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

import React from 'react'
import { Link, useNavigate } from 'react-router-dom'


export default function Header({ user, onUserChange, onLogout }){
const navigate = useNavigate()
return (
<header className="header">
<div className="container header-inner">
<div className="brand">
<img src="/logo-48.png" alt="logo" style={{width:44,height:44,borderRadius:8}}/>
<h1>Apevisa</h1>
</div>


<nav className="nav">
<Link to="/">Início</Link>
<Link to="/">Serviços</Link>
{!user && <button className="btn btn-ghost" onClick={()=>navigate('/login')}>Entrar</button>}
{!user && <Link className="btn btn-primary" to="/cadastro">Cadastrar</Link>}
{user && <div style={{display:'flex',alignItems:'center',gap:8}}>
<div style={{fontSize:14,color:'#374151'}}>{user.name}</div>
<button className="btn btn-ghost" onClick={onLogout}>Sair</button>
<Link className="btn btn-primary" to="/dashboard">Dashboard</Link>
</div>}
</nav>
</div>
</header>
)
}