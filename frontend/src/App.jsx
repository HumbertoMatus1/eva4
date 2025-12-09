// /frontend/src/App.jsx (VERSIÓN FINAL: DISEÑO + LOGIN + CRUD)

import React, { useState, useEffect } from 'react';
import axios from 'axios'; 

// Importación de Componentes
import AsignaturaForm from './components/AsignaturaForm.jsx'; 
import AsignaturaEditForm from './components/AsignaturaEditForm.jsx'; 
import TareasPage from './components/TareasPage.jsx'; 
import LoginPage from './components/LoginPage.jsx';

const API_ASIG = 'http://127.0.0.1:8000/api/asignaturas/'; 

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [asignaturas, setAsignaturas] = useState([]);
  const [editingAsignatura, setEditingAsignatura] = useState(null); 
  const [showConfig, setShowConfig] = useState(false); 

  // Configuración de Axios con el Token
  if (token) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete axios.defaults.headers.common['Authorization'];
  }

  useEffect(() => {
    if (token) fetchAsignaturas();
  }, [token]);

  const handleLogin = (newToken) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  const fetchAsignaturas = async () => {
    try {
      const response = await axios.get(API_ASIG);
      setAsignaturas(response.data); 
    } catch (err) {
      if (err.response && err.response.status === 401) handleLogout();
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm(`⚠️ ¿Borrar asignatura?`)) {
      try {
        await axios.delete(`${API_ASIG}${id}/`);
        fetchAsignaturas(); 
        setTimeout(() => window.location.reload(), 500); 
      } catch (err) { alert('Error al eliminar.'); }
    }
  };
  
  const handleEditComplete = () => {
    setEditingAsignatura(null); 
    fetchAsignaturas(); 
    window.location.reload();
  };

  // --- ESTILOS INYECTADOS (CSS) ---
  // Estos estilos se aplican automáticamente sin necesidad de archivos externos
  const globalStyles = `
    @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;500;700&display=swap');
    
    body { background-color: #0f172a; color: white; font-family: 'Poppins', sans-serif; margin: 0; min-height: 100vh; }
    .App { max-width: 950px; margin: 0 auto; padding: 40px 20px; }
    
    h1 { text-align: center; font-size: 2.2rem; background: linear-gradient(to right, #818cf8, #c084fc); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 40px; }
    h2, h3 { color: white; border-left: 4px solid #8b5cf6; padding-left: 10px; margin-top: 30px; }

    /* Tarjetas y Inputs */
    .card, form, .glass-card, .task-card-item { background: #1e293b; padding: 25px; border-radius: 16px; border: 1px solid #334155; margin-bottom: 20px; box-shadow: 0 4px 20px rgba(0,0,0,0.4); }
    
    input, select, textarea { width: 100%; padding: 12px; background: #0f172a; border: 1px solid #334155; border-radius: 8px; color: white; font-size: 1rem; box-sizing: border-box; display: block; margin-top: 5px; margin-bottom: 15px; }
    input:focus, select:focus { outline: none; border-color: #6366f1; }
    label { color: #94a3b8; font-size: 0.85rem; font-weight: bold; text-transform: uppercase; }

    /* Botones Genéricos */
    button { padding: 10px 20px; border-radius: 8px; border: none; cursor: pointer; font-weight: 600; transition: 0.2s; }
    button:hover { transform: translateY(-2px); }
    
    .btn-primary, button[type="submit"] { background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; width: 100%; margin-top: 10px; font-size: 1.1rem; }
    
    /* Botones de Acción */
    .btn-action { background: #334155; color: #fff; margin-right: 5px; }
    .btn-delete { background: rgba(239, 68, 68, 0.2); color: #ef4444; border: 1px solid #ef4444; }
    .btn-delete:hover { background: #ef4444; color: white; }
    .btn-ghost { background: transparent; border: 1px dashed #64748b; color: #94a3b8; width: auto; margin: 0 auto; display: block; padding: 8px 16px; }
    .btn-ghost:hover { color: white; border-color: white; }

    /* Listas */
    ul { padding: 0; list-style: none; }
    li { background: #1e293b; padding: 15px; border-radius: 10px; display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; border-left: 4px solid #f59e0b; }
    li span strong { display: block; font-size: 1.1rem; color: white; }
    li span { color: #94a3b8; font-size: 0.9rem; }

    /* Botones de Tarea */
    .btn-task { padding: 6px 12px; border-radius: 6px; font-size: 0.85rem; display: flex; align-items: center; gap: 5px; color: white; border: 1px solid transparent; }
    .btn-complete { background: rgba(16, 185, 129, 0.2); color: #34d399; border-color: rgba(16, 185, 129, 0.4); }
    .btn-complete:hover { background: #10b981; color: white; }
    .btn-undo { background: rgba(245, 158, 11, 0.2); color: #fbbf24; border-color: rgba(245, 158, 11, 0.4); }
    .btn-undo:hover { background: #fbbf24; color: black; }
    .btn-delete-task { background: rgba(239, 68, 68, 0.2); color: #f87171; border-color: rgba(239, 68, 68, 0.4); }
    .btn-delete-task:hover { background: #ef4444; color: white; }
    
    .task-actions { display: flex; gap: 10px; margin-top: 10px; }
    .task-card-item { border-left: 5px solid #6366f1; transition: transform 0.2s; }
    .task-card-item:hover { transform: translateX(5px); }
    .type-TRB { border-left-color: #22d3ee; }
    .type-EVA { border-left-color: #f472b6; }
    .type-EXA { border-left-color: #f87171; }
    
    .badge { display: inline-block; padding: 2px 8px; border-radius: 4px; background: rgba(255,255,255,0.1); font-size: 0.75rem; margin-bottom: 5px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px; }
  `;

  // --- RENDERIZADO ---
  
  // 1. Si NO hay Login (Pantalla de Acceso)
  if (!token) {
    return (
      <div className="App">
        <style>{globalStyles}</style>
        <div style={{marginTop: '10vh'}}>
            <h1>🎓 Gestor Académico</h1>
            <LoginPage onLoginSuccess={handleLogin} />
        </div>
      </div>
    );
  }

  // 2. Si HAY Login (Pantalla Principal)
  return (
    <div className="App">
      <style>{globalStyles}</style>
      
      {/* Encabezado con Botón Salir */}
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', borderBottom: '1px solid #334155', paddingBottom: '20px'}}>
        <h1 style={{margin: 0, fontSize: '1.8rem', textAlign: 'left'}}>🎓 Mi Agenda</h1>
        <button onClick={handleLogout} className="btn-delete" style={{width:'auto', fontSize: '0.9rem'}}>
            Cerrar Sesión
        </button>
      </div>
      
      {/* SECCIÓN PRINCIPAL: TAREAS */}
      <TareasPage />
      
      {/* SECCIÓN DE CONFIGURACIÓN (Oculta por defecto) */}
      <div className="config-trigger" style={{marginTop: '60px', paddingTop: '20px', borderTop: '1px dashed #334155'}}>
        <button className="btn-ghost" onClick={() => setShowConfig(!showConfig)}>
            {showConfig ? '▼ Ocultar Configuración' : '⚙️ Gestionar Mis Asignaturas'}
        </button>

        {showConfig && (
            <div className="card" style={{ marginTop: '30px', animation: 'fadeIn 0.5s' }}>
                <h3 style={{color:'white', marginTop:0}}>📚 Gestión de Ramos</h3>
                {editingAsignatura ? 
                    <AsignaturaEditForm asignatura={editingAsignatura} onEditComplete={handleEditComplete} /> : 
                    <AsignaturaForm onAsignaturaAdded={handleEditComplete} />
                }
                
                <h4 style={{marginTop: '30px', color: '#94a3b8'}}>Mis Ramos Actuales:</h4>
                <ul style={{marginTop: 15}}>
                    {asignaturas.map(asig => (
                        <li key={asig.id}>
                            <span><strong>{asig.nombre}</strong> <small style={{color:'#94a3b8'}}>{asig.docente}</small></span>
                            <div style={{display:'flex', gap:5}}>
                                <button onClick={() => setEditingAsignatura(asig)} className="btn-action" style={{padding: '5px 10px'}}>✏️</button>
                                <button onClick={() => handleDelete(asig.id)} className="btn-delete" style={{padding: '5px 10px'}}>🗑</button>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        )}
      </div>
    </div>
  );
}

export default App;