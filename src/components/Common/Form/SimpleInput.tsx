import React from 'react';
import { FormLabel } from '@/components/Base/Form';

// 1. DEFINIR LA INTERFAZ (lo que necesitabas saber)
interface SimpleInputProps {
  label: string;                    // Obligatorio
  value: string;                    // Obligatorio  
  onChange: (value: string) => void; // Función callback
  placeholder?: string;             // Opcional
  type?: 'text' | 'email' | 'password'; // Union type
  className?: string;               // Opcional
  required?: boolean;               // Opcional
}

// 2. COMPONENTE CON DESTRUCTURING DE PROPS
function SimpleInput({
  label,
  value,
  onChange,
  placeholder = '',              // Valor por defecto
  type = 'text',                 // Valor por defecto
  className = '',                // Valor por defecto
  required = false               // Valor por defecto
}: SimpleInputProps) {
  
  // 3. MANEJAR EL EVENTO DE CAMBIO
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);  // Llamar al callback del parent
  };

  return (
    <div className={className}>
      {/* 4. COMPOSICIÓN: usar otros componentes */}
      <FormLabel htmlFor={label}>
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </FormLabel>
      
      {/* 5. INPUT CON ESTILOS TAILWIND */}
      <input
        id={label}
        type={type}
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        required={required}
        className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
    </div>
  );
}

export default SimpleInput;