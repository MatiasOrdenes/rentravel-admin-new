import api from '@/utils/axios';

export enum NotificationType {
    REQUEST_RECEIVED = 'REQUEST_RECEIVED',
    REQUEST_APPROVED = 'REQUEST_APPROVED',
    REQUEST_REJECTED = 'REQUEST_REJECTED',
    PAYMENT_RECEIVED = 'PAYMENT_RECEIVED',
    MESSAGE_RECEIVED = 'MESSAGE_RECEIVED'
}

export interface Notification {
    id: number;
    userId: number;
    type: NotificationType;
    message: string;
    requestId: number | null;
    read: boolean;
    readAt: string | null;
    createdAt: string;
    request?: {
        id: number;
        vehicle?: {
            id: number;
            nombre: string;
        };
    };
}

export interface UnreadCountResponse {
    count: number;
}

export const getMyNotifications = async (unreadOnly: boolean = false): Promise<Notification[]> => {
    const response = await api.get<Notification[]>('/notifications', {
        params: { unreadOnly }
    });
    return response.data;
};

export const getUnreadCount = async (): Promise<number> => {
    const response = await api.get<UnreadCountResponse>('/notifications/unread-count');
    return response.data.count;
};

export const markAsRead = async (id: number): Promise<Notification> => {
    const response = await api.patch<Notification>(`/notifications/${id}/read`);
    return response.data;
};

export const markAllAsRead = async (): Promise<void> => {
    await api.patch('/notifications/mark-all-read');
};
