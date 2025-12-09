// /frontend/src/components/LoginPage.jsx
import React, { useState } from 'react';
import axios from 'axios';

function LoginPage({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await axios.post('http://127.0.0.1:8000/api/token/', {
        username,
        password
      });

      onLoginSuccess(response.data.access);
    } catch (err) {
      setError('Credenciales incorrectas');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      display:'flex',
      justifyContent:'center',
      alignItems:'center',
      height:'80vh'
    }}>
      <div className="card" style={{ width:'350px' }}>
        
        <h2 style={{ marginTop:0, textAlign:'center' }}>🔐 Ingreso</h2>

        <form onSubmit={handleSubmit}>

            <div style={{marginBottom:15}}>
                <label>Usuario</label>
                <input 
                    type="text" 
                    value={username} 
                    onChange={e => setUsername(e.target.value)} 
                    required 
                />
            </div>

            <div style={{marginBottom:15}}>
                <label>Contraseña</label>
                <input 
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                />
            </div>

            {error && (
                <p style={{color:'red', textAlign:'center'}}>
                  {error}
                </p>
            )}

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Ingresando..." : "ENTRAR"}
            </button>
        </form>
      </div>
    </div>
  );
}

// ... tu código de LoginPage aquí ...

export default LoginPage;


