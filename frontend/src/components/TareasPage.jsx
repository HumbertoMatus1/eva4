// /frontend/src/components/TareasPage.jsx

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TareaForm from "./FormularioTarea.jsx";

const API_URL = 'http://127.0.0.1:8000/api/tareas/'; 
const ASIGNATURA_URL = 'http://127.0.0.1:8000/api/asignaturas/'; 

function TareasPage() {
    const [tareas, setTareas] = useState([]);
    const [asignaturas, setAsignaturas] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => { fetchAllData(); }, []);

    const fetchAllData = async () => {
        try {
            const [tRes, aRes] = await Promise.all([
                axios.get(API_URL), 
                axios.get(ASIGNATURA_URL)
            ]);
            setTareas(tRes.data);
            setAsignaturas(aRes.data);
            setLoading(false);
        } catch (err) { 
            console.error(err);
            setLoading(false);
        }
    };

    const toggleEstado = async (tarea) => {
        try {
            const nuevoEstado = tarea.estado === 'P' ? 'E' : 'P';
            await axios.put(`${API_URL}${tarea.id}/`, { 
                ...tarea, 
                estado: nuevoEstado, 
                asignatura: tarea.asignatura 
            });
            fetchAllData(); 
        } catch (err) { console.error(err); }
    };

    const handleDelete = async (id) => {
        if (window.confirm(`¿Estás seguro de eliminar esta tarea?`)) {
            await axios.delete(`${API_URL}${id}/`);
            fetchAllData(); 
        }
    };

    const getTipoTexto = (tipo) => {
        const map = { 'TRB': 'Trabajo', 'EVA': 'Evaluación', 'EXA': 'Examen', 'PRE': 'Presentación' };
        return map[tipo] || tipo;
    };

    const getAsignaturaNombre = (id) => {
        const asig = asignaturas.find(a => a.id === id);
        return asig ? asig.nombre : "Sin asignatura";
    };

    const sortedTareas = [...tareas].sort((a, b) => {
        if (a.estado === 'P' && b.estado !== 'P') return -1;
        if (a.estado !== 'P' && b.estado === 'P') return 1;
        return new Date(a.fecha_entrega) - new Date(b.fecha_entrega);
    });

    return (
        <div>
            <TareaForm asignaturas={asignaturas} onTareaAdded={fetchAllData} />
            
            <h3 style={{marginTop: '40px', marginBottom: '20px'}}>
                📋 Mi Agenda ({sortedTareas.filter(t => t.estado === 'P').length} pendientes)
            </h3>
            
            {loading ? <p>Cargando...</p> : (
                <div className="task-container">
                    {sortedTareas.length === 0 ? (
                        <p style={{textAlign:'center', color:'#888', fontStyle:'italic'}}>
                            🎉 No tienes tareas pendientes. ¡Todo al día!
                        </p>
                    ) : (
                        sortedTareas.map(tarea => (
                            <div key={tarea.id} 
                                 className={`task-card-item type-${tarea.tipo}`} 
                                 style={{opacity: tarea.estado === 'E' ? 0.6 : 1}}
                            >
                                
                                <div className="task-main">
                                    <div style={{marginBottom: '5px'}}>
                                        <span className="badge">{getTipoTexto(tarea.tipo)}</span>
                                        {tarea.estado === 'E' && (
                                            <span className="badge" 
                                                  style={{background: '#10b981', marginLeft: '8px', color: 'white'}}>
                                                COMPLETADA
                                            </span>
                                        )}
                                    </div>
                                    
                                    <h4>{tarea.titulo}</h4>
                                    
                                    <div className="task-sub">
                                        <span>📚 {getAsignaturaNombre(tarea.asignatura)}</span>

                                        <span style={{color: '#f472b6'}}>
                                            📅 {tarea.fecha_entrega}
                                        </span>
                                    </div>
                                    
                                    {tarea.descripcion && (
                                        <p style={{fontSize: '0.85rem', color: '#aaa', margin: '5px 0 0 0'}}>
                                            {tarea.descripcion}
                                        </p>
                                    )}
                                </div>

                                <div className="task-actions">
                                    <button 
                                        onClick={() => toggleEstado(tarea)}
                                        className={`btn-task ${tarea.estado === 'P' ? 'btn-complete' : 'btn-undo'}`}
                                    >
                                        {tarea.estado === 'P' ? "✅ Listo" : "↩️ Pendiente"}
                                    </button>
                                    
                                    <button 
                                        onClick={() => handleDelete(tarea.id)}
                                        className="btn-task btn-delete-task"
                                    >
                                        🗑️
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
}

export default TareasPage;
