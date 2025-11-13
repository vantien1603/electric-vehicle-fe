import React, { useEffect, useState } from "react";
import { Leaf, Search, Bell, Heart, ShoppingCart, Plus, MessageSquare, User, Wallet, Settings, LogOut, Package } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/authSlice";
import { persistor } from "../../store";
import useDropdownManager from "../hooks/useDropdownManager";
import AuthModal from "../ui/authModal";
import { useNavigate } from "react-router-dom";
import { setBalance } from "../../store/walletSlice";
import api from "../../api/axios";
import useNotificationsSocket from "../hooks/useNotificationsSocket";
import useMessagesSocket from "../hooks/useMessagesSocket";

export default function Header({ onSearch }) {
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();
    const handleSearch = () => {
        // if (onSearch) onSearch(searchTerm);
        if (location.pathname !== "/") {
            navigate(`/?q=${encodeURIComponent(searchTerm)}`);
        } else {
            if (onSearch) onSearch(searchTerm);
        }
    };



    const { balance } = useSelector((state) => state.wallet);
    const { user, isAuthenticated } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const [showAuthModal, setShowAuthModal] = useState(false);
    const [authMode, setAuthMode] = useState("login");
    const { toggleDropdown, isOpen, stopPropagation } = useDropdownManager();
    const wishlistCount = useSelector((state) => state.wishlist.items.length);
    const [notifications, setNotifications] = useState([]);

    useNotificationsSocket(user?.userId, (newNoti) => {
        setNotifications(prev => [newNoti, ...prev]);
    });

    const unreadCount = notifications?.filter(n => !n.isRead).length;

    const [totalUnread, setTotalUnread] = useState(0);

    // useMessagesSocket(user?.userId, setTotalUnread);
    useMessagesSocket(
        user?.userId,
        () => { },
        () => { },
        setTotalUnread
    );

    console.log("messUnread", totalUnread);

    useEffect(() => {
        if (isAuthenticated) {
            getBalance();
            getNoti();
        }
    }, [isAuthenticated])

    const handleLogout = () => {
        dispatch(logout());
        persistor.purge();
    };

    const getNoti = async () => {
        try {
            const res = await api.get("/api/v1/notifications/me");
            setNotifications(res.data);
        } catch (err) {
            console.error(e);
        }
    }

    useEffect(() => {
        if (!user) return;

        (async () => {
            try {
                const res = await api.get("/api/v1/chat/unread");
                setTotalUnread(res.data);
            } catch (err) {
            }
        })();
    }, [user]);

    const handleReadNotification = async (notification) => {
        try {
            await api.post(`/api/v1/notifications/${notification.id}/read`);
            setNotifications(prev =>
                prev.map(n =>
                    n.id === notification.id ? { ...n, isRead: true } : n
                )
            );
        } catch (e) {
            console.error(e);
        }
    };

    const markAllAsRead = async () => {
        try {
            await api.post(`/api/v1/notifications/${user.userId}/read-all`);
            setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
        } catch (e) {
            console.error(e);
        }
    };



    const getBalance = async () => {
        try {
            const res = await api.get("/api/v1/wallet/balance");
            dispatch(setBalance(res.data));
        } catch (err) {
            if (err.code === "ECONNABORTED") {
                toast.error("Kết nối quá lâu, vui lòng thử đăng nhập lại.");
            }
            else if (err.request && !err.response) {
                toast.error("Không thể kết nối đến máy chủ.");
            }
            else if (err.response.status === 400) {
                toast.error("Xảy ra lỗi khi lấy thông tin người dùng");
            } else if (err.response.status === 404) {
                toast.error("Không tìm thấy thông tin người dùng");
            } else {
                toast.error("Đã xảy ra lỗi máy chủ (500).");
            }
        }
    }



    return (
        <>
            <header style={styles.header}>
                <div style={styles.headerLeft}>
                    <div style={styles.logo} onClick={() => navigate("/")} >
                        <div style={styles.logoIcon}>
                            <Leaf size={20} />
                        </div>
                        <span style={styles.logoText}>EcoMarket</span>
                    </div>
                </div>

                <div style={styles.searchBar}>
                    <Search size={16} />
                    <input
                        type="text"
                        style={{
                            border: "none",
                            outline: "none",
                            flex: 1,
                            background: "transparent",
                            fontSize: "14px",
                        }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                        placeholder="Tìm kiếm xe máy điện, pin..."
                    />
                </div>


                <div style={styles.headerRight}>
                    <button
                        style={styles.postBtn}
                        onClick={() => {
                            if (isAuthenticated) {
                                navigate("/post");
                            } else {
                                setAuthMode("login");
                                setShowAuthModal(true);
                            }
                        }}

                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#1a1a1a")}
                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#0d0d0f")}
                    >
                        <Plus size={16} /> Đăng tin
                    </button>
                    {user ? (

                        <div style={styles.iconGroup}>
                            <div style={{ position: "relative", display: "flex", gap: 20, alignItems: "center", cursor: 'pointer' }}>
                                <div onClick={() => navigate("/wallet")} style={{ ...styles.notificationWrapper, display: 'flex', gap: 5 }}>
                                    <Wallet
                                        style={styles.icon}
                                        size={20}
                                        onMouseEnter={(e) => (e.currentTarget.style.color = "#007bff")}
                                        onMouseLeave={(e) => (e.currentTarget.style.color = "#333")}
                                    />
                                    <div style={{
                                        // border: "1px solid #777", borderRadius: 10, 
                                        padding: "2px 10px", fontSize: 14, alignItems: 'center'
                                    }}>
                                        {balance.toLocaleString()} đ
                                    </div>
                                </div>
                                <div style={styles.notificationWrapper}>
                                    <Bell
                                        style={styles.icon}
                                        size={20}
                                        onClick={(e) => { e.stopPropagation(); toggleDropdown("notification"); }}
                                        onMouseEnter={(e) => (e.currentTarget.style.color = "#007bff")}
                                        onMouseLeave={(e) => (e.currentTarget.style.color = "#333")}

                                    />
                                    {unreadCount > 0 && (
                                        <div style={styles.badge}>{unreadCount}</div>
                                    )}
                                    {/* {isOpen("notification") && (
                                        <div onClick={stopPropagation} style={styles.notificationDropdown}>
                                            <div style={styles.notifHeader}>Thông báo</div>
                                            <div style={styles.notifContent}>
                                                <Bell size={28} color="#777" />
                                                <p>Chưa có thông báo nào</p>
                                            </div>
                                        </div>
                                    )} */}
                                    {isOpen("notification") && (
                                        <div onClick={stopPropagation} style={styles.notificationDropdown}>
                                            <div style={styles.notifHeader}>
                                                Thông báo
                                                {unreadCount > 0 && (
                                                    <span
                                                        onClick={() => markAllAsRead()}
                                                        style={{ float: 'right', color: '#007bff', cursor: 'pointer', fontSize: 13 }}
                                                    >
                                                        Đánh dấu đã đọc hết
                                                    </span>
                                                )}
                                            </div>

                                            <div style={{ maxHeight: 350, overflowY: "auto" }}>
                                                {notifications?.length === 0 ? (
                                                    <div style={styles.notifContent}>
                                                        <p>Chưa có thông báo nào</p>
                                                    </div>
                                                ) : (
                                                    notifications?.map((n) => (
                                                        <div
                                                            key={n.id}
                                                            style={{
                                                                padding: "10px 14px",
                                                                backgroundColor: n.isRead ? "#fff" : "#eef6ff",
                                                                borderBottom: "1px solid #eee",
                                                                cursor: "pointer"
                                                            }}
                                                            onClick={() => handleReadNotification(n)}
                                                        >
                                                            <div style={{ fontSize: 14, color: "#333" }}>{n.message}</div>
                                                            <div style={{ fontSize: 12, color: "#888" }}>
                                                                {new Date(n.createdAt).toLocaleString()}
                                                            </div>
                                                        </div>
                                                    ))
                                                )}
                                            </div>
                                        </div>
                                    )}

                                </div>

                                <div style={styles.notificationWrapper}>
                                    <MessageSquare
                                        style={styles.icon}
                                        size={20}
                                        onClick={() => navigate("/chat")}
                                        onMouseEnter={(e) => (e.currentTarget.style.color = "#007bff")}
                                        onMouseLeave={(e) => (e.currentTarget.style.color = "#333")}
                                    />
                                    {totalUnread > 0 && (
                                        <div style={styles.badge}>{totalUnread}</div>
                                    )}
                                    {/* {showChat && (
                                        <div style={styles.notificationDropdown}>
                                            <div style={styles.notifHeader}>Tin nhắn</div>
                                            <div style={styles.notifContent}>
                                                <Bell size={28} color="#777" />
                                                <p>Chưa có tin nhắn nào</p>
                                            </div>
                                        </div>
                                    )} */}
                                </div>



                                <div style={styles.iconWrapper}>
                                    <Heart
                                        style={styles.icon}
                                        size={20}
                                        onClick={(e) => { e.stopPropagation(); navigate("/wishlist") }}
                                        onMouseEnter={(e) => (e.currentTarget.style.color = "#007bff")}
                                        onMouseLeave={(e) => (e.currentTarget.style.color = "#333")}
                                    />
                                    {wishlistCount > 0 && (
                                        <div style={styles.badge}>
                                            {wishlistCount}
                                        </div>
                                    )}
                                </div>

                                {/* {isOpen("favorite") && (
                                    <div style={styles.favoriteDropdown}>
                                        <div style={styles.notifHeader}>Yêu thích</div>
                                        <div style={styles.notifContent}>
                                            <Heart size={28} color="#777" />

                                        </div>
                                    </div>
                                )} */}
                                <img src={user.avatarUrl} onClick={(e) => { e.stopPropagation(); toggleDropdown("personal"); }} style={styles.avatar} />
                                {isOpen("personal") && (
                                    <div style={styles.personalDropdown}>
                                        <div style={styles.notifHeader}>{user.fullName}</div>
                                        <div onClick={() => navigate("/me")} style={styles.personalContent}>
                                            <User size={16} />
                                            Thông tin cá nhân
                                        </div>
                                        <div onClick={() => navigate("/wallet")} style={styles.personalContent}>
                                            <Wallet size={16} />
                                            Ví của tôi
                                        </div>
                                        <div onClick={() => navigate("/histories")} style={styles.personalContent}>
                                            <ShoppingCart size={16} />
                                            Đơn hàng của tôi
                                        </div>
                                        <div onClick={() => navigate("/orders")} style={styles.personalContent}>
                                            <Package size={16} />
                                            Quản lý đơn hàng bán
                                        </div>
                                        <div onClick={() => navigate("/wishlist")} style={styles.personalContent}>
                                            <Heart size={16} />
                                            Sản phẩm yêu thích
                                        </div>
                                        <div style={styles.personalContent}>
                                            <Bell size={16} />
                                            Thông báo
                                        </div>
                                        <div style={styles.personalContent}>
                                            <Settings size={16} />
                                            Cài đặt
                                        </div>
                                        <div onClick={() => handleLogout()} style={styles.personalContent}>
                                            <LogOut size={16} />
                                            Đăng xuất
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', gap: 18 }}>
                            <button onClick={() => {
                                setAuthMode("login");
                                setShowAuthModal(true);
                            }}
                                style={{ ...styles.postBtn, backgroundColor: '#fff', color: '#000', padding: "10px 14px" }}>
                                Đăng nhập
                            </button>
                            <button onClick={() => {
                                setAuthMode("signup");
                                setShowAuthModal(true);
                            }}
                                style={{ ...styles.postBtn, padding: "10px 14px" }}>
                                Đăng ký
                            </button>
                        </div>
                    )}
                </div>
            </header >

            {showAuthModal && (
                <AuthModal
                    mode={authMode}
                    onClose={() => setShowAuthModal(false)}
                />
            )}
        </>
    );
}

const styles = {
    header: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 40px",
        backgroundColor: "#fff",
        borderBottom: "1px solid #e5e7eb",
        fontFamily: '"Segoe UI", sans-serif',
        position: "sticky",
        top: 0,
        zIndex: 100,
    },
    headerLeft: {
        display: "flex"
    },
    logo: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        cursor: "pointer"
    },
    logoIcon: {
        backgroundColor: "#0d0d0f",
        color: "#fff",
        fontWeight: "bold",
        borderRadius: "50%",
        width: 40,
        height: 40,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    },
    logoText: {
        fontSize: 18,
        fontWeight: 600,
        color: "#111"
    },
    searchBar: {
        display: "flex",
        marginLeft: 40,
        padding: "10px 12px",
        width: 500,
        border: "1px solid #e5e7eb",
        borderRadius: 8,
        backgroundColor: "#f9fafb",
        fontSize: 14,
    },
    headerRight: {
        display: "flex",
        alignItems: "center",
        gap: 20
    },
    postBtn: {
        backgroundColor: "#0d0d0f",
        color: "#fff",
        border: "none",
        borderRadius: 8,
        padding: "10px 12px",
        fontWeight: 500,
        display: "flex",
        alignItems: "center",
        gap: 6,
        cursor: "pointer",
        transition: "0.3s",
    },
    iconWrapper: {
        position: 'relative',
        display: 'inline-block'
    },
    iconGroup: {
        display: "flex",
        gap: 18
    },
    icon: {
        color: "#333",
        cursor: "pointer",
        transition: "color 0.3s"
    },
    avatar: {
        width: 28,
        height: 28,
        borderRadius: "50%",
        backgroundColor: "#f3f4f6",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 500,
        cursor: "pointer",
    },
    notificationWrapper: {
        position: "relative"
    },
    notificationDropdown: {
        position: "absolute",
        top: 32,
        right: -30,
        background: "#fff",
        borderRadius: 10,
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
        width: 350,
        border: "1px solid #eee",
        overflow: "hidden",
        animation: "fadeIn 0.2s ease",
    },
    favoriteDropdown: {
        position: "absolute",
        top: 32,
        right: -30,
        background: "#fff",
        borderRadius: 10,
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
        width: 350,
        border: "1px solid #eee",
        overflow: "hidden",
        animation: "fadeIn 0.2s ease",
    },
    personalDropdown: {
        position: "absolute",
        top: 32,
        right: -30,
        background: "#fff",
        borderRadius: 10,
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
        width: 220,
        border: "1px solid #eee",
        overflow: "hidden",
        animation: "fadeIn 0.2s ease",
    },
    notifHeader: {
        fontWeight: 500,
        padding: "10px 16px",
        borderBottom: "1px solid #eee"
    },
    personalContent: {
        padding: '8px 15px',
        textAlign: "center",
        color: "#666",
        fontSize: 14,
        display: 'flex',
        flexDirection: 'row',
        gap: 10,
        alignItems: 'center',
        cursor: 'pointer'
    },
    notifContent: {
        padding: 20,
        textAlign: "center",
        color: "#666",
        fontSize: 14,
    },
    fadeIn: {
        from: { opacity: 0, transform: "translateY(-4px)" },
        to: { opacity: 1, transform: "translateY(0)" },
    },
    badge: {
        position: 'absolute',
        top: -6,
        right: -6,
        backgroundColor: "#ff2323",
        color: 'white',
        padding: '2px 5px',
        fontSize: 10,
        borderRadius: '50%',
        minWidth: 16,
        height: 16,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 'bold',
        lineHeight: 1
    },
};
