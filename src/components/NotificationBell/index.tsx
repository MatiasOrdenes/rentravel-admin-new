import { useState, useEffect } from 'react';
import { Menu } from '@/components/Base/Headless';
import Lucide from '@/components/Base/Lucide';
import { Bell, CheckCircle, XCircle, DollarSign, Mail, MessageCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { 
    getMyNotifications, 
    getUnreadCount, 
    markAsRead,
    Notification,
    NotificationType 
} from '@/services/notificationService';

function NotificationBell() {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    const loadNotifications = async () => {
        try {
            const data = await getMyNotifications();
            setNotifications(data);
        } catch (error) {
            console.error('Error al cargar notificaciones:', error);
        }
    };

    const loadUnreadCount = async () => {
        try {
            const token = localStorage.getItem('accessToken');
            if (!token) {
                return;
            }
            const count = await getUnreadCount();
            setUnreadCount(count);
        } catch (error) {
            console.error('Error al cargar contador:', error);
        }
    };

    useEffect(() => {
        const token = localStorage.getItem('accessToken');
        if (!token) {
            return;
        }
        
        loadNotifications();
        loadUnreadCount();

        // Polling cada 5 segundos para testing (cambiar a 30000 en producción)
        const interval = setInterval(() => {
            loadUnreadCount();
            if (isOpen) {
                loadNotifications();
            }
        }, 5000);

        return () => clearInterval(interval);
    }, [isOpen]);

    const handleNotificationHover = async (notification: Notification) => {
        if (!notification.read) {
            try {
                await markAsRead(notification.id);
                setNotifications(notifications.map(n => 
                    n.id === notification.id ? { ...n, read: true, readAt: new Date().toISOString() } : n
                ));
                setUnreadCount(prev => Math.max(0, prev - 1));
            } catch (error) {
                console.error('Error al marcar como leída:', error);
            }
        }
    };

    const handleNotificationClick = (notification: Notification) => {
        if (notification.requestId) {
            switch (notification.type) {
                case NotificationType.REQUEST_RECEIVED:
                    // Si recibiste una solicitud, ir a solicitudes recibidas
                    navigate('/profile/received-requests');
                    break;
                case NotificationType.REQUEST_APPROVED:
                case NotificationType.REQUEST_REJECTED:
                    // Si aprobaron/rechazaron tu solicitud, ir a solicitudes enviadas
                    navigate('/profile/sent-requests');
                    break;
                case NotificationType.PAYMENT_RECEIVED:
                case NotificationType.MESSAGE_RECEIVED:
                    // Si recibiste un pago o un mensaje, ir al chat de esa solicitud
                    navigate(`/chat/${notification.requestId}`);
                    break;
                default:
                    navigate(`/chat/${notification.requestId}`);
            }
        }
        setIsOpen(false);
    };

    const getNotificationIcon = (type: NotificationType | string) => {
        switch (type) {
            case NotificationType.REQUEST_RECEIVED:
            case 'REQUEST_RECEIVED':
                return Mail;
            case NotificationType.REQUEST_APPROVED:
            case 'REQUEST_APPROVED':
                return CheckCircle;
            case NotificationType.REQUEST_REJECTED:
            case 'REQUEST_REJECTED':
                return XCircle;
            case NotificationType.PAYMENT_RECEIVED:
            case 'PAYMENT_RECEIVED':
                return DollarSign;
            case NotificationType.MESSAGE_RECEIVED:
            case 'MESSAGE_RECEIVED':
                return MessageCircle;
            default:
                return Bell;
        }
    };

    const formatTime = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        if (diffMins < 1) return 'Ahora';
        if (diffMins < 60) return `Hace ${diffMins} min`;
        if (diffHours < 24) return `Hace ${diffHours}h`;
        if (diffDays < 7) return `Hace ${diffDays}d`;
        return date.toLocaleDateString('es-CL', { day: '2-digit', month: 'short' });
    };

    return (
        <Menu as="div" className="relative">
            {({ open }) => {
                // Usar useEffect para sincronizar el estado en lugar de hacerlo durante el render
                useEffect(() => {
                    setIsOpen(open);
                }, [open]);
                
                return (
                    <>
                        <Menu.Button className="relative p-2 rounded-full hover:bg-white/10 text-white">
                            <Bell className="w-[18px] h-[18px]" />
                            {unreadCount > 0 && (
                                <>
                                    {/* Badge con número */}
                                    <span className="absolute top-0 right-0 flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-500 rounded-full">
                                        {unreadCount > 9 ? '9+' : unreadCount}
                                    </span>
                                    {/* Ping animation */}
                                    <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 rounded-full animate-ping opacity-75"></span>
                                </>
                            )}
                        </Menu.Button>

                        <Menu.Items className="absolute right-0 z-50 w-80 mt-2 bg-white dark:bg-darkmode-600 border border-slate-200 dark:border-darkmode-500 rounded-lg shadow-lg max-h-[400px] overflow-y-auto">
                            <div className="p-3 border-b border-slate-200 dark:border-darkmode-500">
                                <h3 className="font-semibold text-slate-800 dark:text-slate-200">
                                    Notificaciones
                                </h3>
                            </div>

                            {notifications.length === 0 ? (
                                <div className="p-8 text-center text-slate-500 dark:text-slate-400">
                                    <Bell className="w-12 h-12 mx-auto mb-2 opacity-30" />
                                    <p>No tienes notificaciones</p>
                                </div>
                            ) : (
                                <div className="py-1">
                                    {notifications.map((notification) => (
                                        <Menu.Item key={notification.id}>
                                            {({ active }) => (
                                                <div
                                                    className={`px-4 py-3 cursor-pointer transition-colors border-b border-slate-100 dark:border-darkmode-500 last:border-0 ${
                                                        active ? 'bg-slate-50 dark:bg-darkmode-700' : ''
                                                    } ${
                                                        !notification.read ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                                                    }`}
                                                    onMouseEnter={() => handleNotificationHover(notification)}
                                                    onClick={() => handleNotificationClick(notification)}
                                                >
                                                    <div className="flex items-start gap-3">
                                                        <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                                                            notification.type === NotificationType.REQUEST_APPROVED
                                                                ? 'bg-green-100 dark:bg-green-900/30 text-green-600'
                                                                : notification.type === NotificationType.REQUEST_REJECTED
                                                                ? 'bg-red-100 dark:bg-red-900/30 text-red-600'
                                                                : notification.type === NotificationType.PAYMENT_RECEIVED
                                                                ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600'
                                                                : notification.type === NotificationType.MESSAGE_RECEIVED
                                                                ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-600'
                                                                : 'bg-blue-100 dark:bg-blue-900/30 text-blue-600'
                                                        }`}>
                                                            {(() => {
                                                                const IconComponent = getNotificationIcon(notification.type);
                                                                return <IconComponent className="w-5 h-5" />;
                                                            })()}
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <p className={`text-sm ${
                                                                !notification.read 
                                                                    ? 'font-semibold text-slate-800 dark:text-slate-200' 
                                                                    : 'text-slate-600 dark:text-slate-400'
                                                            }`}>
                                                                {notification.message}
                                                            </p>
                                                            {notification.request?.vehicle && (
                                                                <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">
                                                                    {notification.request.vehicle.nombre}
                                                                </p>
                                                            )}
                                                            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                                                                {formatTime(notification.createdAt)}
                                                            </p>
                                                        </div>
                                                        {!notification.read && (
                                                            <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                                                        )}
                                                    </div>
                                                </div>
                                            )}
                                        </Menu.Item>
                                    ))}
                                </div>
                            )}
                        </Menu.Items>
                    </>
                );
            }}
        </Menu>
    );
}

export default NotificationBell;
