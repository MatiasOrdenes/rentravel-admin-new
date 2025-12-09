// Configuración de comisiones de la plataforma
// Estas tarifas pueden ser configurables en el futuro desde una tabla en la base de datos

export interface CommissionTier {
    minAmount: number;
    maxAmount: number | null;
    percentage: number;
    description: string;
}

export const COMMISSION_TIERS: CommissionTier[] = [
    {
        minAmount: 0,
        maxAmount: 50000,
        percentage: 15,
        description: "Hasta $50.000"
    },
    {
        minAmount: 50001,
        maxAmount: 100000,
        percentage: 12,
        description: "$50.001 - $100.000"
    },
    {
        minAmount: 100001,
        maxAmount: 200000,
        percentage: 10,
        description: "$100.001 - $200.000"
    },
    {
        minAmount: 200001,
        maxAmount: null,
        percentage: 8,
        description: "Más de $200.000"
    }
];

/**
 * Calcula la comisión de la plataforma basado en el monto total
 * @param totalAmount Monto total de la transacción
 * @returns Objeto con el porcentaje de comisión, monto de comisión y ganancia del propietario
 */
export function calculateCommission(totalAmount: number) {
    // Encontrar el tier correspondiente
    const tier = COMMISSION_TIERS.find(t => {
        if (t.maxAmount === null) {
            return totalAmount >= t.minAmount;
        }
        return totalAmount >= t.minAmount && totalAmount <= t.maxAmount;
    }) || COMMISSION_TIERS[0];

    const commissionPercentage = tier.percentage;
    const commissionAmount = Math.round((totalAmount * commissionPercentage) / 100);
    const ownerEarnings = totalAmount - commissionAmount;

    return {
        totalAmount,
        commissionPercentage,
        commissionAmount,
        ownerEarnings,
        tier: tier.description
    };
}

/**
 * Formatea un número a formato de moneda chilena (CLP)
 * @param amount Monto a formatear
 * @returns String formateado como $1.234.567
 */
export function formatCLP(amount: number): string {
    return `$${amount.toLocaleString('es-CL', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}
