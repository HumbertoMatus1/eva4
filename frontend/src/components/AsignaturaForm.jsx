// /frontend/src/components/AsignaturaForm.jsx

import React, { useState } from 'react';
import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api/asignaturas/'; 

function AsignaturaForm({ onAsignaturaAdded }) {
  const [nombre, setNombre] = useState('');
  const [docente, setDocente] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault(); 

    if (!nombre || !docente) {
      setError('Ambos campos son obligatorios.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await axios.post(API_URL, { nombre, docente });
      
      setNombre('');
      setDocente('');
      onAsignaturaAdded(); 
    } catch (err) {
      console.error('Error al crear asignatura:', err);
      setError('Fallo al guardar. Revisa la consola de red.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px', border: '1px solid #ccc', padding: '20px', borderRadius: '5px' }}>
      <h2>➕ Agregar Nueva Asignatura</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      <div>
        <label>Nombre de la Asignatura:</label>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          disabled={loading}
          required
        />
      </div>
      
      <div style={{ marginTop: '10px' }}>
        <label>Docente a cargo:</label>
        <input
          type="text"
          value={docente}
          onChange={(e) => setDocente(e.target.value)}
          disabled={loading}
          required
        />
      </div>
      
      <button type="submit" disabled={loading} style={{ marginTop: '15px', backgroundColor: '#4CAF50', color: 'white', padding: '10px 15px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
        {loading ? 'Guardando...' : 'Crear Asignatura'}
      </button>
    </form>
  );
}

export default AsignaturaForm;