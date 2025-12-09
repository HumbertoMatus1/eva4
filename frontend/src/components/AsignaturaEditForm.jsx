import React, { useState } from 'react';
import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api/asignaturas/'; 

function AsignaturaEditForm({ asignatura, onEditComplete }) {
    const [nombre, setNombre] = useState(asignatura.nombre);
    const [docente, setDocente] = useState(asignatura.docente);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault(); 
        setLoading(true);
        try {
            await axios.put(`${API_URL}${asignatura.id}/`, { nombre, docente });
            onEditComplete(); 
        } catch (err) { console.error(err); } 
        finally { setLoading(false); }
    };

    return (
        <form onSubmit={handleSubmit} style={{border: '1px solid #f59e0b'}}>
            <div className="form-group">
                <label>Editar Nombre</label>
                <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
            </div>
            <div className="form-group">
                <label>Editar Docente</label>
                <input type="text" value={docente} onChange={(e) => setDocente(e.target.value)} required />
            </div>
            <div style={{display:'flex', gap:'10px'}}>
                <button type="submit" className="btn-primary" disabled={loading}>
                    {loading ? '...' : 'Guardar Cambios'}
                </button>
                <button type="button" onClick={onEditComplete} className="btn-action">
                    Cancelar
                </button>
            </div>
        </form>
    );
}

export default AsignaturaEditForm;