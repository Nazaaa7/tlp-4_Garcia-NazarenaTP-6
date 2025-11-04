import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../common';

const Header: React.FC = () => {
  const { logout, user } = useAuth();

  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800"> Gestor de Tareas</h1>
            {user && <p className="text-sm text-gray-600">Hola, {user.nombre}</p>}
          </div>
          
          <Button
            onClick={logout}
            variant="danger"
          >
            Cerrar Sesión
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
