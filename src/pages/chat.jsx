import { useEffect, useState, useRef } from "react";
import Header from "../components/ui/header"
import api from "../api/axios";
import { ArrowLeft, MessageSquare, Search } from "lucide-react";
import useMessagesSocket from "../components/hooks/useMessagesSocket";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function Chat() {
    const [conversations, setConversations] = useState([]);
    const [selectedConversation, setSelectedConversation] = useState(null);
    const [messages, setMessages] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const { user } = useSelector((state) => state.auth);
    const [keyword, setKeyword] = useState("");
    const [content, setContent] = useState("");
    const navigate = useNavigate();
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useMessagesSocket(user?.userId, (newMes) => {
        setMessages(prev => [...prev, newMes]);
    }, setConversations, () => { });

    const getConversations = async () => {
        try {
            const response = await api.get("/api/v1/chat/conversations");
            console.log(response.data)
            setConversations(response.data)
        } catch (err) {
            if (err.response) {
                if (err.response.data.message === "Conversation not found") {
                    toast.error("Không tìm thấy cuộc trò chuyện")
                }
            }
        }
    }

    useEffect(() => {
        getConversations();
    }, [user])

    const onChangeConversation = async (item) => {
        setSelectedConversation(item);
        if (item.countUnread > 0) {
            markAllRead(item.id);
        }
        await getMessage(item.id);
    }

    const getMessage = async (id) => {
        try {
            const response = await api.get(`/api/v1/chat/messages/${id}`);
            setMessages(response.data.reverse());
            console.log("Got message");
        } catch (err) {
            if (err.response) {
                if (err.response.data.message === "Conversation not found") {
                    toast.error("Không tìm thấy cuộc trò chuyện");
                }
            }
        }
    }

    const handleSend = async () => {
        if (!content.trim()) return;
        try {
            const receiverId =
                selectedConversation.user1.id === user.userId
                    ? selectedConversation.user2.id
                    : selectedConversation.user1.id;
            await api.post("api/v1/chat/send", {
                "senderId": user.userId,
                "receiverId": receiverId,
                "content": content
            })
        } catch (err) {
            if (err.response) {
                if (err.response.data.message = "Sender is invalid") {
                    toast.error("Không tìm thấy thông tin người gửi");
                }
                if (err.response.data.message = "Receiver is invalid") {
                    toast.error("Không tìm thấy thông tin người nhận");
                }
            }
        } finally {
            setContent("");
        }
    }

    const markAllRead = async (id) => {
        try {
            await api.put(`api/v1/chat/mark-read/${id}`);
            console.log("Marked");
        } catch (err) {

        }
    }

    return (
        <>
            <Header />
            <div style={styles.container}>
                <div style={styles.header}>
                    <div style={styles.titleWrap}>
                        <ArrowLeft
                            style={{ cursor: "pointer", marginRight: 10 }}
                            onClick={() => navigate(-1)}
                        />
                        <div>
                            <h2 style={styles.title}>Tin nhắn</h2>
                            <p style={{ color: "#666" }}>Trao đổi với người mua và người bán</p>
                        </div>
                    </div>
                </div>
                <div style={styles.contentContainer}>
                    <div style={styles.conversationContainer}>
                        <p>Cuộc trò chuyện</p>
                        <div style={styles.searchContainer}>
                            <Search style={{ marginRight: 10 }} size={14} />
                            <input style={styles.inputSearch} placeholder="Tìm kiếm cuộc trò chuyện..." value={keyword} onChange={(e) => setKeyword(e.target.value)} />
                        </div>
                        <div>
                            {conversations.map((c) => {
                                const otherUser = c.user1.id === user.userId ? c.user2 : c.user1;
                                return (
                                    <div
                                        key={c.id}
                                        onClick={() => onChangeConversation(c)}
                                        style={{
                                            ...styles.conversationItem,
                                            ...(selectedConversation === c.id ? styles.selectedConversationItem : {})
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#eee"}
                                        onMouseLeave={(e) => {
                                            if (selectedConversation !== c.id) {
                                                e.currentTarget.style.background = "none";
                                            }
                                        }}
                                    >
                                        <img
                                            src={otherUser.avatarUrl}
                                            alt={otherUser.name}
                                            style={{ width: 35, height: 35, borderRadius: '50%' }}
                                        />

                                        <div style={{
                                            maxWidth: 350,
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                            whiteSpace: "nowrap"
                                        }}>
                                            <p style={{ fontSize: 16, fontWeight: 600 }}>{otherUser.name}</p>
                                            <p style={{ fontSize: 14, color: "#666", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                                {c.lastMessagePreview}
                                            </p>
                                        </div>
                                        {
                                            c.countUnread > 0 && (
                                                <span style={{
                                                    position: 'absolute',
                                                    top: 20,
                                                    right: 5,
                                                    backgroundColor: 'red',
                                                    color: '#fff',
                                                    borderRadius: '50%',
                                                    padding: '2px 6px',
                                                    fontSize: 12,
                                                    fontWeight: 'bold',
                                                }}>{c.countUnread}</span>
                                            )
                                        }
                                    </div>

                                );
                            })}
                        </div>

                    </div>
                    <div style={selectedConversation === null ? styles.messageContainer : styles.messagesWrapper}>
                        {selectedConversation === null ? (
                            <div style={{ textAlign: 'center' }}>
                                <MessageSquare size={60} color="#666" />
                                <p style={{ fontSize: 14, color: "#666" }}>Chọn cuộc trò chuyện</p>
                                <p style={{ fontSize: 14, color: "#666" }}>Chọn một cuộc trò chuyện để bắt đầu nhắn tin</p>
                            </div>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                                <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 10 }}>
                                    {messages.map((msg) => {
                                        const isMine = msg.sender.id === Number(user.userId);
                                        const otherUser = isMine ? msg.receiver : msg.sender;
                                        return (
                                            <div
                                                key={msg.id}
                                                style={{
                                                    display: 'flex',
                                                    justifyContent: isMine ? 'flex-end' : 'flex-start',
                                                    marginBottom: 4
                                                }}
                                            >
                                                {!isMine && (
                                                    <img
                                                        src={otherUser.avatarUrl}
                                                        alt={otherUser.name}
                                                        style={{ width: 30, height: 30, borderRadius: '50%', marginRight: 8 }}
                                                    />
                                                )}
                                                <div
                                                    style={{
                                                        maxWidth: '60%',
                                                        padding: '8px 12px',
                                                        borderRadius: 12,
                                                        backgroundColor: isMine ? '#1a1a1a' : '#eee',
                                                        color: isMine ? '#fff' : '#000',
                                                        textAlign: 'left',
                                                        fontSize: 14
                                                    }}
                                                >
                                                    {msg.content}

                                                </div>
                                            </div>
                                        );
                                    })}
                                    <div ref={messagesEndRef} />
                                </div>

                                <div style={{ marginTop: 'auto' }}>
                                    <input
                                        value={content}
                                        onChange={(e) => setContent(e.target.value)}
                                        placeholder="Nhập tin nhắn..."
                                        style={{ width: '100%', padding: 8, borderRadius: 4, border: '1px solid #ccc' }}
                                        onKeyDown={(e) => e.key === "Enter" && handleSend()}
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                </div>
            </div >

        </>
    )
}

const styles = {
    container: {
        padding: "30px 300px"
    },
    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 24,
    },
    titleWrap: {
        display: "flex",
        alignItems: "center",
    },
    title: {
        fontSize: 22,
        fontWeight: 700,
        margin: 0,
    },
    contentContainer: {
        display: 'flex',
        gap: 20,
        padding: 10,
        minHeight: 500

    },
    conversationContainer: {
        flex: 1,
        border: "1px solid #eee",
        padding: 20,
        borderRadius: 8,
    },
    conversationItem: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: "10px 5px",
        cursor: 'pointer',
        borderRadius: 8
    },
    selectedConversationItem: {
        background: '#ddd'
    },
    searchContainer: {
        display: "flex",
        alignItems: "center",
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "10px 12px",
        backgroundColor: "#fafafa",
        flex: 1,
        marginBottom: 10
    },
    inputSearch: {
        border: "none",
        flex: 1,
        outline: "none",
        background: 'none'
    },
    messageContainer: {
        flex: 2,
        border: "1px solid #eee",
        padding: 20,
        borderRadius: 8,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center'
    },
    messagesWrapper: {
        flex: 2,
        border: "1px solid #eee",
        padding: 20,
        borderRadius: 8,
        display: 'flex',
        flexDirection: 'column',
        overflowY: 'auto',
        backgroundColor: '#fff',
        height: 500,
        overflowY: 'auto',
    }


}