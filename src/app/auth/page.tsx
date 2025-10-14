"use client";

import React, { useState } from 'react';
import LoginForm from '@/features/auth/ui/LoginForm';
import RoleSelector from '@/features/auth/ui/RoleSelector';

const AuthPage: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState('');
  const roles = ['Administrador', 'Empleado', 'Cliente'];

  return (
    <div className="auth-page">
      <h1>Inicio de Sesión</h1>
      <RoleSelector
        roles={roles}
        selectedRole={selectedRole}
        onRoleChange={setSelectedRole}
      />
      <LoginForm />
    </div>
  );
};

export default AuthPage;