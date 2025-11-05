import React, { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { Dialog } from '@/components/Base/Headless';
import Button from '@/components/Base/Button';
import LoadingIcon from '@/components/Base/LoadingIcon';
import Lucide from '@/components/Base/Lucide';
import { 
    getVehicleSchedules, 
    blockDate, 
    unblockDate,
    blockDateRange,
    unblockDateRange
} from '@/services/vehicleService';
import type { Vehicle, VehicleSchedule } from '@/types/entities';

type VehicleScheduleCalendarProps = {
    vehicle: Vehicle | null;
    showModal: boolean;
    setShowModal: (show: boolean) => void;
};

type ValuePiece = Date | null;
type Value = ValuePiece | [ValuePiece, ValuePiece];

function VehicleScheduleCalendar({ vehicle, showModal, setShowModal }: VehicleScheduleCalendarProps) {
    const [blockedDates, setBlockedDates] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);
    const [selectedRange, setSelectedRange] = useState<Value>(null);
    const [isRangeMode, setIsRangeMode] = useState(false);

    useEffect(() => {
        if (showModal && vehicle) {
            loadSchedules();
        }
    }, [showModal, vehicle]);

    const loadSchedules = async () => {
        if (!vehicle) return;
        
        try {
            setLoading(true);
            const schedules = await getVehicleSchedules(vehicle.id);
            const dates = schedules
                .filter(s => !s.isAvailable)
                .map(s => formatDate(new Date(s.date)));
            setBlockedDates(dates);
        } catch (error) {
            console.error('Error al cargar horarios:', error);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (date: Date): string => {
        return date.toISOString().split('T')[0];
    };

    const handleDateClick = async (value: Value) => {
        if (!vehicle || isRangeMode || !value || Array.isArray(value)) return;
        
        const dateStr = formatDate(value);
        const isBlocked = blockedDates.includes(dateStr);

        try {
            setLoading(true);
            if (isBlocked) {
                await unblockDate(vehicle.id, dateStr);
                setBlockedDates(prev => prev.filter(d => d !== dateStr));
            } else {
                await blockDate(vehicle.id, dateStr);
                setBlockedDates(prev => [...prev, dateStr]);
            }
        } catch (error) {
            console.error('Error al actualizar fecha:', error);
            alert('Error al actualizar la disponibilidad');
        } finally {
            setLoading(false);
        }
    };

    const handleRangeSelect = (value: Value) => {
        setSelectedRange(value);
    };

    const handleBlockRange = async () => {
        if (!vehicle || !selectedRange || !Array.isArray(selectedRange)) return;
        
        const [start, end] = selectedRange;
        if (!start || !end) return;

        try {
            setLoading(true);
            const startStr = formatDate(start);
            const endStr = formatDate(end);
            
            await blockDateRange(vehicle.id, startStr, endStr);
            await loadSchedules();
            setSelectedRange(null);
        } catch (error) {
            console.error('Error al bloquear rango:', error);
            alert('Error al bloquear el rango de fechas');
        } finally {
            setLoading(false);
        }
    };

    const handleUnblockRange = async () => {
        if (!vehicle || !selectedRange || !Array.isArray(selectedRange)) return;
        
        const [start, end] = selectedRange;
        if (!start || !end) return;

        try {
            setLoading(true);
            const startStr = formatDate(start);
            const endStr = formatDate(end);
            
            await unblockDateRange(vehicle.id, startStr, endStr);
            await loadSchedules();
            setSelectedRange(null);
        } catch (error) {
            console.error('Error al desbloquear rango:', error);
            alert('Error al desbloquear el rango de fechas');
        } finally {
            setLoading(false);
        }
    };

    const tileClassName = ({ date, view }: { date: Date; view: string }) => {
        if (view === 'month') {
            const dateStr = formatDate(date);
            if (blockedDates.includes(dateStr)) {
                return 'blocked-date';
            }
        }
        return null;
    };

    const tileDisabled = ({ date }: { date: Date }) => {
        // Deshabilitar fechas pasadas
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return date < today;
    };

    return (
        <Dialog open={showModal} onClose={() => setShowModal(false)} size="lg">
            <Dialog.Panel>
                <Dialog.Title>
                    <h2 className="text-xl font-bold">
                        Calendario de Disponibilidad - {vehicle?.nombre}
                    </h2>
                </Dialog.Title>

                <Dialog.Description className="py-5">
                    {loading && !blockedDates.length ? (
                        <div className="flex justify-center py-10">
                            <LoadingIcon icon="puff" className="w-8 h-8" />
                        </div>
                    ) : (
                        <div>
                            {/* Controles de modo */}
                            <div className="mb-4 flex gap-2">
                                <Button
                                    variant={!isRangeMode ? 'primary' : 'outline-secondary'}
                                    size="sm"
                                    onClick={() => {
                                        setIsRangeMode(false);
                                        setSelectedRange(null);
                                    }}
                                >
                                    <Lucide icon="MousePointer" className="w-4 h-4 mr-2" />
                                    Día Individual
                                </Button>
                                <Button
                                    variant={isRangeMode ? 'primary' : 'outline-secondary'}
                                    size="sm"
                                    onClick={() => setIsRangeMode(true)}
                                >
                                    <Lucide icon="CalendarRange" className="w-4 h-4 mr-2" />
                                    Rango de Fechas
                                </Button>
                            </div>

                            {/* Leyenda */}
                            <div className="mb-4 flex gap-4 text-sm">
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 bg-green-200 border border-green-400 rounded"></div>
                                    <span>Disponible</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 bg-red-200 border border-red-400 rounded"></div>
                                    <span>Bloqueado</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 bg-slate-200 border border-slate-300 rounded"></div>
                                    <span>Pasado</span>
                                </div>
                            </div>

                            {/* Calendario */}
                            <div className="vehicle-schedule-calendar">
                                <Calendar
                                    onChange={isRangeMode ? handleRangeSelect : handleDateClick}
                                    value={selectedRange}
                                    tileClassName={tileClassName}
                                    tileDisabled={tileDisabled}
                                    selectRange={isRangeMode}
                                    locale="es-ES"
                                    minDetail="month"
                                    className="w-full border rounded-lg"
                                />
                            </div>

                            {/* Acciones de rango */}
                            {isRangeMode && selectedRange && Array.isArray(selectedRange) && selectedRange[0] && selectedRange[1] && (
                                <div className="mt-4 p-4 bg-slate-50 rounded-lg">
                                    <p className="text-sm mb-3">
                                        Rango seleccionado: {formatDate(selectedRange[0])} al {formatDate(selectedRange[1])}
                                    </p>
                                    <div className="flex gap-2">
                                        <Button
                                            variant="outline-danger"
                                            size="sm"
                                            onClick={handleBlockRange}
                                            disabled={loading}
                                        >
                                            <Lucide icon="Lock" className="w-4 h-4 mr-2" />
                                            Bloquear Rango
                                        </Button>
                                        <Button
                                            variant="outline-success"
                                            size="sm"
                                            onClick={handleUnblockRange}
                                            disabled={loading}
                                        >
                                            <Lucide icon="LockOpen" className="w-4 h-4 mr-2" />
                                            Desbloquear Rango
                                        </Button>
                                    </div>
                                </div>
                            )}

                            {/* Instrucciones */}
                            <div className="mt-4 p-3 bg-blue-50 rounded-lg text-sm">
                                <p className="font-medium mb-1">Instrucciones:</p>
                                <ul className="list-disc list-inside space-y-1 text-slate-600">
                                    {isRangeMode ? (
                                        <>
                                            <li>Selecciona la fecha de inicio y fin del rango</li>
                                            <li>Usa los botones para bloquear o desbloquear todo el rango</li>
                                        </>
                                    ) : (
                                        <li>Haz clic en una fecha para bloquear/desbloquear ese día</li>
                                    )}
                                    <li>Las fechas rojas están bloqueadas (no disponibles para arriendo)</li>
                                    <li>Las fechas verdes están disponibles</li>
                                </ul>
                            </div>
                        </div>
                    )}
                </Dialog.Description>

                <Dialog.Footer className="mt-4">
                    <Button 
                        variant="outline-secondary" 
                        onClick={() => setShowModal(false)}
                    >
                        Cerrar
                    </Button>
                </Dialog.Footer>
            </Dialog.Panel>

            <style>{`
                .vehicle-schedule-calendar .react-calendar {
                    border: none;
                    font-family: inherit;
                }
                
                .vehicle-schedule-calendar .react-calendar__tile--active {
                    background: #3b82f6 !important;
                    color: white;
                }
                
                .vehicle-schedule-calendar .react-calendar__tile:enabled:hover {
                    background-color: #e0e7ff;
                }
                
                .vehicle-schedule-calendar .blocked-date {
                    background-color: #fecaca !important;
                    border: 1px solid #f87171;
                }
                
                .vehicle-schedule-calendar .blocked-date:hover {
                    background-color: #fca5a5 !important;
                }
                
                .vehicle-schedule-calendar .react-calendar__tile:disabled {
                    background-color: #f1f5f9;
                    color: #94a3b8;
                }
                
                .vehicle-schedule-calendar .react-calendar__tile--now {
                    background: #dbeafe;
                }
            `}</style>
        </Dialog>
    );
}

export default VehicleScheduleCalendar;
