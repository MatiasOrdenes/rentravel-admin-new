import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "@/utils/axios";
import Button from "@/components/Base/Button";
import Lucide from "@/components/Base/Lucide";
import { FormInput } from "@/components/Base/Form";
import { getRequestById } from "@/services/vehicleRequestService";
import type { VehicleRequest } from "@/types/entities";

interface Message {
    id: number;
    requestId: number;
    senderId: number;
    receiverId: number;
    message: string;
    createdAt: string;
    sender?: any;
    receiver?: any;
}

function Chat() {
    const { requestId } = useParams();
    const navigate = useNavigate();
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const [sending, setSending] = useState(false);
    const [request, setRequest] = useState<VehicleRequest | null>(null);
    const [currentUserId, setCurrentUserId] = useState<number | null>(null);
    const [initialMessageSent, setInitialMessageSent] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const fetchData = async () => {
            if (!requestId) return;

            try {
                // Obtener perfil del usuario actual
                const profileResponse = await api.get("/users/profile");
                setCurrentUserId(profileResponse.data.id);

                // Obtener solicitud
                const requestData = await getRequestById(parseInt(requestId));
                setRequest(requestData);

                // Obtener mensajes
                await fetchMessages();
            } catch (error) {
                console.error("Error al cargar datos:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
        
        // Polling cada 5 segundos para actualizar mensajes
        const interval = setInterval(fetchMessages, 5000);
        return () => clearInterval(interval);
    }, [requestId]);

    // Enviar mensaje inicial automáticamente al abrir el chat
    useEffect(() => {
        const sendInitialMessage = async () => {
            if (!requestId || initialMessageSent || !currentUserId || !request) return;

            // Solo enviar mensaje inicial si el usuario actual es quien hizo la solicitud (el que pagó)
            // NO si es el dueño del vehículo (quien recibe el pago)
            if (currentUserId !== request.requestedBy) {
                setInitialMessageSent(true);
                return;
            }

            // Verificar si ya existe algún mensaje del usuario actual (que no sea del sistema)
            const hasUserMessages = messages.some(msg => msg.senderId === currentUserId && msg.senderId !== 0);
            
            if (hasUserMessages) {
                setInitialMessageSent(true);
                return;
            }

            try {
                const response = await api.post(`/messages/initial/${requestId}`);
                
                // Si se creó un mensaje, actualizar la lista
                if (response.data) {
                    await fetchMessages();
                }
                
                setInitialMessageSent(true);
            } catch (error: any) {
                // Si el error es porque ya existe un mensaje, está ok
                if (error.response?.status !== 409) {
                    console.error("Error al enviar mensaje inicial:", error);
                }
                setInitialMessageSent(true);
            }
        };

        sendInitialMessage();
    }, [requestId, currentUserId, messages, initialMessageSent, request]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const fetchMessages = async () => {
        if (!requestId) return;

        try {
            const response = await api.get(`/messages/request/${requestId}`);
            setMessages(response.data);
        } catch (error) {
            console.error("Error al cargar mensajes:", error);
        }
    };

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!newMessage.trim() || !request || !currentUserId) return;

        setSending(true);

        try {
            // Determinar el ID del receptor (propietario del vehículo)
            const receiverId = request.vehicle?.userId;

            if (!receiverId) {
                alert("No se pudo identificar al propietario del vehículo");
                return;
            }

            await api.post("/messages", {
                requestId: parseInt(requestId!),
                receiverId,
                message: newMessage.trim()
            });

            setNewMessage("");
            await fetchMessages();
        } catch (error: any) {
            console.error("Error al enviar mensaje:", error);
            alert(error.response?.data?.message || "Error al enviar el mensaje");
        } finally {
            setSending(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <Lucide icon="Loader" className="w-10 h-10 animate-spin text-primary" />
            </div>
        );
    }

    if (!request) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <p className="text-lg text-slate-600">Solicitud no encontrada</p>
                    <Button onClick={() => navigate("/mis-solicitudes")} className="mt-4">
                        Volver a mis solicitudes
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg overflow-hidden flex flex-col" style={{ height: "calc(100vh - 120px)" }}>
                {/* Header */}
                <div className="p-4 border-b dark:border-slate-700 bg-slate-50 dark:bg-slate-900">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-xl font-bold">Chat - Reserva #{request.id}</h1>
                            <p className="text-sm text-slate-600 dark:text-slate-400">
                                {request.vehicle?.nombre}
                            </p>
                        </div>
                        <Button
                            variant="outline-secondary"
                            size="sm"
                            onClick={() => navigate("/profile/sent-requests")}
                        >
                            <Lucide icon="ArrowLeft" className="w-4 h-4 mr-2" />
                            Volver
                        </Button>
                    </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.length === 0 ? (
                        <div className="flex items-center justify-center h-full">
                            <p className="text-slate-500">No hay mensajes aún. ¡Inicia la conversación!</p>
                        </div>
                    ) : (
                        messages.map((msg) => {
                            const isSystem = msg.senderId === 0;
                            const isCurrentUser = msg.senderId === currentUserId;

                            if (isSystem) {
                                return (
                                    <div key={msg.id} className="flex justify-center">
                                        <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 px-4 py-2 rounded-lg max-w-md text-center text-sm">
                                            <Lucide icon="Info" className="w-4 h-4 inline mr-2" />
                                            {msg.message}
                                        </div>
                                    </div>
                                );
                            }

                            return (
                                <div key={msg.id} className={`flex ${isCurrentUser ? "justify-end" : "justify-start"}`}>
                                    <div className={`max-w-md ${isCurrentUser ? "bg-primary text-white" : "bg-slate-100 dark:bg-slate-700"} rounded-lg p-3`}>
                                        <p className="text-sm">{msg.message}</p>
                                        <p className={`text-xs mt-1 ${isCurrentUser ? "text-white/70" : "text-slate-500"}`}>
                                            {new Date(msg.createdAt).toLocaleString('es-CL')}
                                        </p>
                                    </div>
                                </div>
                            );
                        })
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 border-t dark:border-slate-700 bg-slate-50 dark:bg-slate-900">
                    <form onSubmit={handleSendMessage} className="flex gap-2">
                        <FormInput
                            type="text"
                            placeholder="Escribe tu mensaje..."
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            className="flex-1"
                            disabled={sending}
                        />
                        <Button
                            type="submit"
                            variant="primary"
                            disabled={sending || !newMessage.trim()}
                        >
                            {sending ? (
                                <Lucide icon="Loader" className="w-5 h-5 animate-spin" />
                            ) : (
                                <Lucide icon="Send" className="w-5 h-5" />
                            )}
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Chat;
