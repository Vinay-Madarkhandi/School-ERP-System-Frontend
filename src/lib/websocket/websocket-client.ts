import { Client, IMessage } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

const WS_URL = process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:8080/ws';

type MessageHandler = (message: IMessage) => void;

class WebSocketClient {
    private client: Client | null = null;
    private subscriptions: Map<string, MessageHandler> = new Map();
    private isConnected = false;

    connect(accessToken?: string) {
        if (this.client?.connected) {
            return;
        }

        this.client = new Client({
            webSocketFactory: () => new SockJS(WS_URL),
            connectHeaders: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
            debug: (str) => {
                if (process.env.NODE_ENV === 'development') {
                    console.log('[WebSocket]', str);
                }
            },
            reconnectDelay: 5000,
            heartbeatIncoming: 4000,
            heartbeatOutgoing: 4000,
            onConnect: () => {
                this.isConnected = true;
                console.log('[WebSocket] Connected');
                this.resubscribeAll();
            },
            onDisconnect: () => {
                this.isConnected = false;
                console.log('[WebSocket] Disconnected');
            },
            onStompError: (frame) => {
                console.error('[WebSocket] Error:', frame.headers['message']);
                console.error('[WebSocket] Details:', frame.body);
            },
        });

        this.client.activate();
    }

    disconnect() {
        if (this.client) {
            this.client.deactivate();
            this.subscriptions.clear();
            this.isConnected = false;
        }
    }

    subscribe(destination: string, handler: MessageHandler) {
        if (!this.client) {
            console.error('[WebSocket] Client not initialized');
            return;
        }

        this.subscriptions.set(destination, handler);

        if (this.isConnected) {
            this.client.subscribe(destination, (message) => {
                handler(message);
            });
        }
    }

    unsubscribe(destination: string) {
        this.subscriptions.delete(destination);
    }

    private resubscribeAll() {
        if (!this.client || !this.isConnected) {
            return;
        }

        this.subscriptions.forEach((handler, destination) => {
            this.client!.subscribe(destination, (message) => {
                handler(message);
            });
        });
    }

    send(destination: string, body: any) {
        if (!this.client || !this.isConnected) {
            console.error('[WebSocket] Not connected');
            return;
        }

        this.client.publish({
            destination,
            body: JSON.stringify(body),
        });
    }

    isConnectedStatus() {
        return this.isConnected;
    }
}

export const wsClient = new WebSocketClient();
