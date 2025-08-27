import React from "react";

// Lista de colores predefinidos, puedes extenderla fácilmente
const defaultColors: Record<string, string> = {
    success: "bg-green-100 text-green-800",
    danger: "bg-red-100 text-red-800",
    warning: "bg-yellow-100 text-yellow-800",
    info: "bg-blue-100 text-blue-800",
    secondary: "bg-gray-100 text-gray-800",
    primary: "bg-violet-100 text-violet-800",
};

// Estructura flexible para los casos
export type LabelCase = {
    value: string | number | boolean;
    label?: React.ReactNode;
    color?: keyof typeof defaultColors | string; // Permite string para customizar
};

// Props del componente
export type LabelRenderProps = {
    value: string | number;
    cases: LabelCase[];
    defaultLabel?: React.ReactNode;
    defaultColor?: keyof typeof defaultColors | string;
    className?: string;
};

export const LabelRender: React.FC<LabelRenderProps> = ({
                                                            value,
                                                            cases,
                                                            defaultLabel,
                                                            defaultColor = "secondary",
                                                            className = "",
                                                        }) => {
    const current = cases.find((c) => c.value === value);

    const colorClass =
        (current?.color && (defaultColors[current.color] || current.color)) ||
        (defaultColors[defaultColor] ?? "");

    return (
        <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${colorClass} ${className}`}
        >
      {current?.label ?? defaultLabel ?? value}
    </span>
    );
};

export default LabelRender;