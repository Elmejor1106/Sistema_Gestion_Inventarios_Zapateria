import React from 'react';

interface RoleSelectorProps {
  roles: string[];
  selectedRole: string;
  onRoleChange: (role: string) => void;
}

const RoleSelector: React.FC<RoleSelectorProps> = ({ roles, selectedRole, onRoleChange }) => {
  return (
    <div className="role-selector">
      <label htmlFor="role">Seleccionar Rol:</label>
      <select
        id="role"
        value={selectedRole}
        onChange={(e) => onRoleChange(e.target.value)}
      >
        {roles.map((role) => (
          <option key={role} value={role}>
            {role}
          </option>
        ))}
      </select>
    </div>
  );
};

export default RoleSelector;