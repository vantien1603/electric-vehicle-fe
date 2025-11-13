import { useEffect, useRef } from "react";
import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";

export default function useNotificationsSocket(userId, onMessage) {
    const stompClientRef = useRef(null);

    useEffect(() => {
        if (!userId) return;

        const socket = new SockJS("http://localhost:8080/ws");
        const client = new Client({
            webSocketFactory: () => socket,
            reconnectDelay: 5000,
            onConnect: () => {
                client.subscribe(`/user/${userId}/queue/notifications`, (msg) => {
                    try {
                        const data = JSON.parse(msg.body);
                        onMessage(data);
                    } catch (e) {
                        console.error(e);
                    }
                });
            },
            onDisconnect: () => console.log("Disconnected"),
        });

        client.activate();
        stompClientRef.current = client;

        return () => {
            if (stompClientRef.current) {
                stompClientRef.current.deactivate();
                stompClientRef.current = null;
            }
        };
    }, [userId, onMessage]);
}
