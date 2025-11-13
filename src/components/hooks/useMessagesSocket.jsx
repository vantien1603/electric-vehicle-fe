import { useEffect, useRef } from "react";
import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "sonner";

export default function useMessagesSocket(userId, onMessage, setConversations, setTotalUnread) {
    const stompClientRef = useRef(null);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        if (!userId) return;

        const socket = new SockJS("http://localhost:8080/ws");
        const client = new Client({
            webSocketFactory: () => socket,
            reconnectDelay: 5000,
            onConnect: () => {
                client.subscribe(`/user/${userId}/queue/messages`, (msg) => {
                    try {
                        const data = JSON.parse(msg.body);
                        onMessage(data);
                        if (!location.pathname.startsWith("/chat")) {
                            toast(
                                (t) => (
                                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                        {data && (
                                            <img
                                                src={data.sender.avatarUrl}
                                                alt={data.sender.name}
                                                style={{ width: 32, height: 32, borderRadius: "50%" }}
                                            />
                                        )}
                                        <div>
                                            <strong>{data.sender.name}</strong>
                                            <div style={{ fontSize: 13, color: "#666" }}>{data.content}</div>
                                        </div>
                                    </div>
                                ),
                                {
                                    action: {
                                        label: "Xem",
                                        onClick: () => navigate("/chat"),
                                    },
                                    duration: 4000,
                                }
                            );
                        }


                    } catch (e) {
                        console.error(e);
                    }
                });
                client.subscribe(`/user/${userId}/queue/unread-count`, (msg) => {
                    try {
                        const unreadCount = Number(msg.body);
                        setTotalUnread(unreadCount);
                    } catch (error) {

                    }

                });

                client.subscribe(`/user/${userId}/queue/conversations`, (msg) => {
                    const updatedConv = JSON.parse(msg.body);
                    // setConversations(prev => {
                    //     let exists = false;
                    //     const list = prev.map(c => {
                    //         console.log("C", c)
                    //         if (c.id === updatedConv.id) {
                    //             exists = true;
                    //             console.log("conser1", updatedConv);
                    //             return { ...c, ...updatedConv };
                    //         }
                    //         console.log("conser2", updatedConv);

                    //         return c;
                    //     });
                    //     if (!exists) list.unshift(updatedConv);
                    //     return [...list];
                    // });
                    console.log("bat conver ne", updatedConv);
                    setConversations(prev => {
                        let exists = false;
                        const list = prev.map(c => {
                            console.log("C trong", c)
                            if (c.id === updatedConv.id) {
                                exists = true;
                                return { ...updatedConv };
                            }
                            return c;
                        });
                        console.log("List sau", list);
                        if (!exists) list.unshift({ ...updatedConv });
                        return [...list];
                    });
                });


            },
            onDisconnect: () => console.log("Chat socket disconnected"),
        });

        client.activate();
        stompClientRef.current = client;

        return () => {
            if (stompClientRef.current) {
                stompClientRef.current.deactivate();
                stompClientRef.current = null;
            }
        };
        // }, [userId, onMessage, setConversations, setTotalUnread, navigate, location.pathname]);
    }, [userId]);
}