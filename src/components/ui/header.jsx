import React, { useEffect, useState } from "react";
import { Leaf, Search, Bell, Heart, ShoppingCart, Plus, MessageSquare, User, Wallet, Settings, LogOut } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/authSlice";
import { persistor } from "../../store";
import useDropdownManager from "../hooks/useDropdownManager";
import AuthModal from "../ui/authModal";
import { useNavigate } from "react-router-dom";
import { setBalance } from "../../store/walletSlice";
import api from "../../api/axios";

export default function Header({ onSearch }) {
    const [searchTerm, setSearchTerm] = useState("");
    const handleSearch = () => {
        if (onSearch) onSearch(searchTerm);
    };
    const { balance } = useSelector((state) => state.wallet);
    const { user, isAuthenticated } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const [showAuthModal, setShowAuthModal] = useState(false);
    const [authMode, setAuthMode] = useState("login");
    const navigate = useNavigate();
    const { toggleDropdown, isOpen, stopPropagation } = useDropdownManager();

    useEffect(() => {
        if (isAuthenticated) {
            getBalance();
        }
    }, [isAuthenticated])

    const handleLogout = () => {
        dispatch(logout());
        persistor.purge();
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
                            <div style={{ position: "relative", display: "flex", gap: 20, alignItems: "center", }}>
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
                                    {isOpen("notification") && (
                                        <div onClick={stopPropagation} style={styles.notificationDropdown}>
                                            <div style={styles.notifHeader}>Thông báo</div>
                                            <div style={styles.notifContent}>
                                                <Bell size={28} color="#777" />
                                                <p>Chưa có thông báo nào</p>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div style={styles.notificationWrapper}>
                                    <MessageSquare
                                        style={styles.icon}
                                        size={20}
                                        // onClick={() => setShowChat(!showChat)}
                                        onMouseEnter={(e) => (e.currentTarget.style.color = "#007bff")}
                                        onMouseLeave={(e) => (e.currentTarget.style.color = "#333")}
                                    />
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



                                <Heart
                                    style={styles.icon}
                                    size={20}
                                    onClick={(e) => { e.stopPropagation(); toggleDropdown("favorite"); }}
                                    onMouseEnter={(e) => (e.currentTarget.style.color = "#007bff")}
                                    onMouseLeave={(e) => (e.currentTarget.style.color = "#333")}
                                />
                                {isOpen("favorite") && (
                                    <div style={styles.favoriteDropdown}>
                                        <div style={styles.notifHeader}>Yêu thích</div>
                                        <div style={styles.notifContent}>
                                            <Heart size={28} color="#777" />

                                        </div>
                                    </div>
                                )}
                                <img onClick={(e) => { e.stopPropagation(); toggleDropdown("personal"); }} style={styles.avatar} />
                                {isOpen("personal") && (
                                    <div style={styles.personalDropdown}>
                                        <div style={styles.notifHeader}>{user}</div>
                                        <div onClick={() => navigate("/me")} style={styles.personalContent}>
                                            <User size={16} />
                                            Thông tin cá nhân
                                        </div>
                                        <div style={styles.personalContent}>
                                            <Wallet size={16} />
                                            Ví của tôi
                                        </div>
                                        <div style={styles.personalContent}>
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
};
