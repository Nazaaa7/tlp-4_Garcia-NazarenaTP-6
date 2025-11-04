import React, { useState } from 'react';
import { authService } from '../../services/authService';
import { Button, Input, Alert } from '../common';
import type { RegisterData } from '../../types/auth.types';

interface RegisterProps {
  onSwitchToLogin: () => void;
}

const Register: React.FC<RegisterProps> = ({ onSwitchToLogin }) => {
  const [formData, setFormData] = useState<RegisterData>({
    nombre: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await authService.register(formData);
      alert('Usuario registrado exitosamente. Por favor inicia sesión.');
      onSwitchToLogin();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error en el registro');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
        Registro
      </h2>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="text"
          placeholder="Nombre completo"
          value={formData.nombre}
          onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
          required
        />

        <Input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />

        <Input
          type="password"
          placeholder="Contraseña"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          required
        />

        <Button
          type="submit"
          variant="primary"
          fullWidth
          loading={loading}
        >
          Registrarse
        </Button>
      </form>

      <button
        onClick={onSwitchToLogin}
        className="w-full mt-4 text-indigo-600 hover:text-indigo-800 transition"
      >
        ¿Ya tienes cuenta? Inicia sesión
      </button>
    </div>
  );
};

export default Register;
