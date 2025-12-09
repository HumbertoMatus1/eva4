import React, { useState } from 'react';
import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api/tareas/'; 

function TareaForm({ asignaturas, onTareaAdded }) {
    const [asignaturaId, setAsignaturaId] = useState('');
    const [titulo, setTitulo] = useState('');
    const [descripcion, setDescripcion] = useState(''); 
    const [tipo, setTipo] = useState('TRB'); 
    const [fechaEntrega, setFechaEntrega] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault(); 
        if (!titulo || !fechaEntrega || !asignaturaId) return;
        setLoading(true);
        try {
            await axios.post(API_URL, { 
                asignatura: asignaturaId, titulo, descripcion, tipo, 
                fecha_entrega: fechaEntrega, estado: 'P' 
            });
            setTitulo(''); setDescripcion(''); setFechaEntrega('');
            onTareaAdded(); 
        } catch (err) { console.error(err); } 
        finally { setLoading(false); }
    };

    return (
        <div className="glass-card">
            <h2 style={{marginTop: 0}}>✨ Nueva Actividad</h2>
            <form onSubmit={handleSubmit}>
                
                <div className="form-grid">
                    <div className="input-group">
                        <label>📚 Asignatura</label>
                        <select value={asignaturaId} onChange={(e) => setAsignaturaId(e.target.value)} required>
                            <option value="">-- Seleccionar --</option>
                            {asignaturas.map(a => (
                                <option key={a.id} value={a.id}>{a.nombre}</option>
                            ))}
                        </select>
                    </div>
                    
                    <div className="input-group">
                        <label>🏷️ Tipo</label>
                        <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
                            <option value="TRB">💻 Trabajo Práctico</option>
                            <option value="EVA">📝 Evaluación / Prueba</option>
                            <option value="EXA">🎓 Examen Final</option>
                            <option value="PRE">🗣️ Presentación</option>
                        </select>
                    </div>
                </div>

                <div className="input-group">
                    <label>📌 Título de la Tarea</label>
                    <input type="text" placeholder="Ej: Informe de laboratorio..." value={titulo} onChange={(e) => setTitulo(e.target.value)} required />
                </div>

                <div className="form-grid">
                    <div className="input-group">
                        <label>📅 Fecha de Entrega</label>
                        <input type="date" value={fechaEntrega} onChange={(e) => setFechaEntrega(e.target.value)} required />
                    </div>
                    <div className="input-group">
                        <label>📄 Detalles (Opcional)</label>
                        <input type="text" placeholder="Notas extra..." value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />
                    </div>
                </div>

                <button type="submit" className="btn-primary" disabled={loading}>
                    {loading ? 'Guardando...' : 'AGENDAR AHORA'}
                </button>
            </form>
        </div>
    );
}
export default TareaForm;