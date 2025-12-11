import { useState } from "react";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import type { ExtraItem } from "@/types/entities";

interface ExtraItemSelectorProps {
    extraItem: ExtraItem;
    selectedAmount: number;
    onAmountChange: (amount: number) => void;
}

function ExtraItemSelector({ extraItem, selectedAmount, onAmountChange }: ExtraItemSelectorProps) {
    const handleIncrement = () => {
        if (selectedAmount < extraItem.amount) {
            onAmountChange(selectedAmount + 1);
        }
    };

    const handleDecrement = () => {
        if (selectedAmount > 0) {
            onAmountChange(selectedAmount - 1);
        }
    };

    const subtotal = extraItem.value * selectedAmount;

    return (
        <div className="flex items-center justify-between p-4 border rounded-lg bg-slate-50 dark:bg-slate-800/50 dark:border-slate-700">
            <div className="flex-1">
                <h4 className="font-medium text-slate-800 dark:text-slate-200">
                    {extraItem.name}
                </h4>
                {extraItem.description && (
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                        {extraItem.description}
                    </p>
                )}
                <div className="flex items-center gap-4 mt-2">
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                        Precio: <span className="font-semibold text-primary">${extraItem.value.toLocaleString('es-CL', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</span>
                    </span>
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                        Disponibles: {extraItem.amount}
                    </span>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-white dark:bg-slate-900 rounded-lg border dark:border-slate-700 p-2">
                    <Button
                        variant="outline-secondary"
                        size="sm"
                        className="w-8 h-8 p-0"
                        onClick={handleDecrement}
                        disabled={selectedAmount === 0}
                    >
                        <Lucide icon="Minus" className="w-4 h-4" />
                    </Button>
                    <span className="w-12 text-center font-semibold text-lg">
                        {selectedAmount}
                    </span>
                    <Button
                        variant="outline-secondary"
                        size="sm"
                        className="w-8 h-8 p-0"
                        onClick={handleIncrement}
                        disabled={selectedAmount >= extraItem.amount}
                    >
                        <Lucide icon="Plus" className="w-4 h-4" />
                    </Button>
                </div>

                {selectedAmount > 0 && (
                    <div className="min-w-[120px] text-right">
                        <div className="text-sm text-slate-600 dark:text-slate-400">
                            Subtotal
                        </div>
                        <div className="text-lg font-bold text-primary">
                            ${subtotal.toLocaleString('es-CL', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ExtraItemSelector;
