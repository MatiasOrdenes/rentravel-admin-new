import { useState } from "react";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import { FormInput, FormLabel, FormTextarea, FormSelect } from "@/components/Base/Form";
import type { ExtraItem, ExtraItemType } from "@/types/entities";

interface ExtraItemFormProps {
    extraItems: Partial<ExtraItem>[];
    onChange: (items: Partial<ExtraItem>[]) => void;
}

const EXTRA_ITEM_TYPES = [
    { value: 'GPS', label: 'GPS' },
    { value: 'CHILD_SEAT', label: 'Silla de Bebé' },
    { value: 'SNOW_CHAINS', label: 'Cadenas para Nieve' },
    { value: 'COOLER', label: 'Refrigerador Portátil' },
    { value: 'BIKE_RACK', label: 'Portabicicletas' },
    { value: 'ROOF_BOX', label: 'Baúl de Techo' },
    { value: 'SKI_RACK', label: 'Portaesquís' },
    { value: 'PHONE_HOLDER', label: 'Soporte de Teléfono' },
    { value: 'DASHCAM', label: 'Cámara Dashcam' },
    { value: 'MINICAMPER', label: 'Minicamper' },
    { value: 'OTHER', label: 'Otro' },
];

function ExtraItemForm({ extraItems, onChange }: ExtraItemFormProps) {
    const [editingIndex, setEditingIndex] = useState<number | null>(null);
    const [formData, setFormData] = useState<Partial<ExtraItem>>({
        name: '',
        description: '',
        type: 'OTHER' as ExtraItemType,
        value: 0,
        amount: 1,
        isActive: true
    });

    const handleAdd = () => {
        if (editingIndex !== null) {
            // Editar existente
            const updated = [...extraItems];
            updated[editingIndex] = formData;
            onChange(updated);
            setEditingIndex(null);
        } else {
            // Agregar nuevo
            onChange([...extraItems, formData]);
        }
        
        // Resetear formulario
        setFormData({
            name: '',
            description: '',
            type: 'OTHER' as ExtraItemType,
            value: 0,
            amount: 1,
            isActive: true
        });
    };

    const handleEdit = (index: number) => {
        setFormData(extraItems[index]);
        setEditingIndex(index);
    };

    const handleDelete = (index: number) => {
        onChange(extraItems.filter((_, i) => i !== index));
    };

    const handleCancel = () => {
        setEditingIndex(null);
        setFormData({
            name: '',
            description: '',
            type: 'OTHER' as ExtraItemType,
            value: 0,
            amount: 1,
            isActive: true
        });
    };

    const isFormValid = formData.name && formData.value && formData.value > 0 && formData.amount && formData.amount > 0;

    return (
        <div className="space-y-4">
            {/* Formulario para agregar/editar */}
            <div className="border rounded-lg p-4 bg-slate-50 dark:bg-slate-800/50 dark:border-slate-700">{extraItems.length > 0 && (
                <div className="flex items-center justify-end mb-3">
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                        {extraItems.length} artículo{extraItems.length !== 1 ? 's' : ''}
                    </span>
                </div>
            )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <FormLabel htmlFor="extra-item-name">Nombre *</FormLabel>
                        <FormInput
                            id="extra-item-name"
                            type="text"
                            placeholder="Ej: GPS, Silla de bebé"
                            value={formData.name || ''}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div>
                        <FormLabel htmlFor="extra-item-type">Tipo</FormLabel>
                        <FormSelect
                            id="extra-item-type"
                            value={formData.type || 'OTHER'}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value as ExtraItemType })}
                        >
                            {EXTRA_ITEM_TYPES.map(type => (
                                <option key={type.value} value={type.value}>
                                    {type.label}
                                </option>
                            ))}
                        </FormSelect>
                    </div>

                    <div>
                        <FormLabel htmlFor="extra-item-value">Precio *</FormLabel>
                        <FormInput
                            id="extra-item-value"
                            type="number"
                            min="0"
                            step="100"
                            placeholder="0"
                            value={formData.value || ''}
                            onChange={(e) => setFormData({ ...formData, value: Number(e.target.value) })}
                        />
                    </div>

                    <div>
                        <FormLabel htmlFor="extra-item-amount">Cantidad Disponible *</FormLabel>
                        <FormInput
                            id="extra-item-amount"
                            type="number"
                            min="1"
                            placeholder="1"
                            value={formData.amount || ''}
                            onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
                        />
                    </div>

                    <div className="md:col-span-2">
                        <FormLabel htmlFor="extra-item-description">Descripción</FormLabel>
                        <FormTextarea
                            id="extra-item-description"
                            rows={2}
                            placeholder="Descripción opcional del artículo"
                            value={formData.description || ''}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>
                </div>

                <div className="flex gap-2 mt-4">
                    <Button
                        type="button"
                        variant="primary"
                        size="sm"
                        onClick={handleAdd}
                        disabled={!isFormValid}
                    >
                        <Lucide icon={editingIndex !== null ? "Check" : "Plus"} className="w-4 h-4 mr-2" />
                        {editingIndex !== null ? 'Guardar Cambios' : 'Agregar Artículo'}
                    </Button>
                    {editingIndex !== null && (
                        <Button
                            type="button"
                            variant="outline-secondary"
                            size="sm"
                            onClick={handleCancel}
                        >
                            Cancelar
                        </Button>
                    )}
                </div>
            </div>

            {/* Lista de artículos agregados */}
            {extraItems.length > 0 && (
                <div className="space-y-2">
                    <h4 className="font-medium text-slate-700 dark:text-slate-300">
                        Artículos Agregados
                    </h4>
                    {extraItems.map((item, index) => (
                        <div
                            key={index}
                            className="flex items-center justify-between p-3 border rounded-lg bg-white dark:bg-slate-900 dark:border-slate-700"
                        >
                            <div className="flex-1">
                                <div className="flex items-center gap-2">
                                    <h5 className="font-medium">{item.name}</h5>
                                    <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                                        {EXTRA_ITEM_TYPES.find(t => t.value === item.type)?.label || item.type}
                                    </span>
                                </div>
                                {item.description && (
                                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                                        {item.description}
                                    </p>
                                )}
                                <div className="flex items-center gap-4 mt-2 text-sm">
                                    <span className="text-primary font-semibold">
                                        ${item.value?.toLocaleString('es-CL', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                                    </span>
                                    <span className="text-slate-600 dark:text-slate-400">
                                        Disponibles: {item.amount}
                                    </span>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Button
                                    type="button"
                                    variant="outline-secondary"
                                    size="sm"
                                    onClick={() => handleEdit(index)}
                                >
                                    <Lucide icon="Pencil" className="w-4 h-4" />
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline-danger"
                                    size="sm"
                                    onClick={() => handleDelete(index)}
                                >
                                    <Lucide icon="Trash2" className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default ExtraItemForm;
