import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, Plus, Minus, CreditCard, Wallet, TrendingUp, TrendingDown, Loader2 } from "lucide-react";
import Header from "../components/ui/header";
import api from "../api/axios";

export default function WalletPage() {
    const [showDeposit, setShowDeposit] = useState(false);
    const [showWithdraw, setShowWithdraw] = useState(false);
    const [balance, setBalance] = useState(0);
    const [history, setHistory] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [page, setPage] = useState(0);
    const [hasMore, setHasMore] = useState(true);
    const loaderRef = useRef(null);

    useEffect(() => {
        getBalance();
        loadMore(0); // ✅ chỉ gọi 1 hàm lấy trang đầu
    }, []);

    // ✅ Khi observer thấy cuối danh sách => load thêm trang
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const first = entries[0];
                if (first.isIntersecting && hasMore && !isLoading) {
                    setPage((prev) => prev + 1);
                }
            },
            { threshold: 1 }
        );

        const current = loaderRef.current;
        if (current) observer.observe(current);
        return () => current && observer.unobserve(current);
    }, [hasMore, isLoading]);

    useEffect(() => {
        if (page > 0) loadMore(page);
    }, [page]);

    // ✅ Infinite scroll API
    const loadMore = async (pageNo) => {
        try {
            setIsLoading(true);
            const res = await api.get(`/api/v1/wallet-transaction`, {
                params: { pageNo, pageSize: 10, sortBy: "createdAt", sortDir: "desc" },
            });
            const newData = res.data.content || [];
            setHistory((prev) => [...prev, ...newData]);
            setHasMore(!res.data.last);
        } catch (e) {
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    };

    const getBalance = async () => {
        setIsLoading(true);
        try {
            const res = await api.get("/api/v1/wallet/balance");
            setBalance(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <Header />
            <div style={styles.container}>
                <div style={{ display: "flex", flexDirection: "row", marginBottom: 10 }}>
                    <button style={styles.backBtn} onClick={() => window.history.back()}>
                        <ArrowLeft size={18} />
                    </button>
                    <div>
                        <div style={{ display: "flex", gap: 6 }}>
                            <span style={{ fontWeight: 600, fontSize: 20 }}>Ví EcoMarket</span>
                        </div>
                        <span style={{ fontSize: 14, color: "#717182" }}> Quản lý số dư và giao dịch của bạn </span>
                    </div>
                </div>

                <div style={styles.balanceCard}>
                    <div>
                        <p style={styles.label}>Số dư hiện tại</p>
                        <h2 style={styles.balance}>{balance.toLocaleString()} ₫</h2>
                    </div>
                    <div style={styles.actionGroup}>
                        <button style={{ ...styles.actionBtn, backgroundColor: "#7b5cff" }} onClick={() => setShowDeposit(true)}>
                            <Plus size={16} /> Nạp tiền
                        </button>
                        <button style={{ ...styles.actionBtn, backgroundColor: "#9b59ff" }} onClick={() => setShowWithdraw(true)}>
                            <Minus size={16} /> Rút tiền
                        </button>
                    </div>
                </div>

                <div style={styles.overview}>
                    <div style={styles.statCard}>
                        <TrendingUp size={18} color="green" />
                        <div>
                            <p style={styles.statLabel}>Tổng nạp</p>
                            <p style={styles.statValue}>0 ₫</p>
                        </div>
                    </div>
                    <div style={styles.statCard}>
                        <TrendingDown size={18} color="red" />
                        <div>
                            <p style={styles.statLabel}>Tổng rút</p>
                            <p style={styles.statValue}>0 ₫</p>
                        </div>
                    </div>
                    <div style={styles.statCard}>
                        <CreditCard size={18} />
                        <div>
                            <p style={styles.statLabel}>Đã chi tiêu</p>
                            <p style={styles.statValue}>0 ₫</p>
                        </div>
                    </div>
                    <div style={styles.statCard}>
                        <Wallet size={18} color="#ff8c00" />
                        <div>
                            <p style={styles.statLabel}>Hoa hồng</p>
                            <p style={styles.statValue}>0 ₫</p>
                        </div>
                    </div>
                </div>

                {/* ✅ Giao dịch cố định khung + infinite scroll bên trong */}
                <div style={styles.transactionBox}>
                    <h3 style={{ textAlign: "left", fontSize: 16, fontWeight: 600, marginBottom: 10 }}>Lịch sử giao dịch</h3>

                    <div style={styles.scrollArea}>
                        {history.length === 0 && !isLoading ? (
                            <div style={styles.noTransaction}>
                                <RotateIcon />
                                <p style={{ fontWeight: 600, marginTop: 4 }}>Chưa có giao dịch</p>
                                <p style={{ color: "#777", fontSize: 13 }}>Lịch sử giao dịch sẽ hiển thị ở đây</p>
                            </div>
                        ) : (
                            <>
                                {history.map((tx) => (
                                    <div key={tx.id} style={styles.transactionItem}>
                                        <div style={styles.transactionInfo}>
                                            {tx.type === "DEPOSIT" ? (
                                                <TrendingUp color="green" size={18} />
                                            ) : (
                                                <TrendingDown color="red" size={18} />
                                            )}
                                            <div>
                                                <p style={{ fontWeight: 600 }}>
                                                    {tx.type === "DEPOSIT" ? "Nạp tiền" : "Rút tiền"}
                                                </p>
                                                <p style={{ fontSize: 12, color: "#777" }}>
                                                    {new Date(tx.createdAt).toLocaleString("vi-VN")}
                                                </p>
                                            </div>
                                        </div>
                                        <div
                                            style={{
                                                fontWeight: 600,
                                                color: tx.type === "DEPOSIT" ? "green" : "red",
                                            }}
                                        >
                                            {tx.type === "DEPOSIT" ? "+" : "-"}
                                            {tx.amount.toLocaleString("vi-VN")} ₫
                                            <div style={{
                                                background: tx.status === "PENDING" ? "rgba(246, 255, 119, 1)" : tx.status === "SUCCESS" ? "rgba(99, 255, 138, 1)" : "rgba(255, 104, 104, 1)",
                                                padding: "4px 8px",
                                                borderRadius: 8,
                                                color: "#000",
                                                fontWeight: 100,
                                                fontSize: 12,
                                                marginTop: 5
                                            }}>
                                                {tx.status === "PENDING" ? "Đang chờ" : tx.status === "SUCCESS" ? "Thành công" : "Thất bại"}
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                {isLoading && (
                                    <div style={styles.loading}>
                                        <Loader2 size={20} className="spin" /> Đang tải thêm...
                                    </div>
                                )}
                                <div ref={loaderRef} style={{ height: 20 }} />
                                {!hasMore && !isLoading && (
                                    <div style={styles.end}>— Hết giao dịch —</div>
                                )}
                            </>
                        )}
                    </div>
                </div>

                {showDeposit && (
                    <div style={styles.modalOverlay}>
                        <div style={styles.modal}>
                            <h3 style={styles.modalTitle}>Nạp tiền vào ví</h3>
                            <p style={styles.modalSubtitle}>Chọn phương thức thanh toán và số tiền muốn nạp</p>

                            <div>
                                <p style={styles.sectionLabel}>Phương thức thanh toán</p>
                                <div style={styles.methodCard}>
                                    <CreditCard size={20} />
                                    <div>
                                        <p>Chuyển khoản ngân hàng</p>
                                        <span style={styles.note}>Miễn phí</span>
                                    </div>
                                </div>
                                <div style={styles.methodCard}>
                                    <CreditCard size={20} />
                                    <div>
                                        <p>Thẻ ATM/Visa/Mastercard</p>
                                        <span style={styles.note}>Phí 1.5%</span>
                                    </div>
                                </div>
                            </div>

                            <div style={{ marginTop: 20 }}>
                                <p style={styles.sectionLabel}>Số tiền nạp</p>
                                <input placeholder="Nhập số tiền" style={styles.input} />
                                <div style={styles.quickButtons}>
                                    {["100.000 ₫", "200.000 ₫", "500.000 ₫", "1.000.000 ₫"].map((v) => (
                                        <button key={v} style={styles.quickBtn}>{v}</button>
                                    ))}
                                </div>
                                <p style={styles.limitNote}>Giới hạn: 50.000 ₫ - 50.000.000 ₫</p>
                            </div>

                            <div style={styles.modalActions}>
                                <button style={styles.cancelBtn} onClick={() => setShowDeposit(false)}>Hủy</button>
                                <button style={styles.confirmBtn}>Nạp tiền</button>
                            </div>
                        </div>
                    </div>
                )}

                {showWithdraw && (
                    <div style={styles.modalOverlay}>
                        <div style={styles.modal}>
                            <h3 style={styles.modalTitle}>Rút tiền từ ví</h3>
                            <p style={styles.modalSubtitle}>Rút tiền về tài khoản ngân hàng của bạn</p>

                            <div>
                                <p style={styles.sectionLabel}>Số dư hiện tại</p>
                                <div style={styles.balanceBox}>10.000.000 ₫</div>
                            </div>

                            <div style={{ marginTop: 20 }}>
                                <p style={styles.sectionLabel}>Số tiền muốn rút *</p>
                                <input placeholder="Nhập số tiền" style={styles.input} />
                            </div>

                            <div style={{ marginTop: 20 }}>
                                <p style={styles.sectionLabel}>Thông tin ngân hàng</p>
                                <input placeholder="Tên ngân hàng" style={styles.input} />
                                <input placeholder="Số tài khoản" style={styles.input} />
                                <input placeholder="Tên chủ tài khoản" style={styles.input} />
                                <p style={styles.limitNote}>
                                    Giới hạn rút: 100.000 ₫ - 20.000.000 ₫ / lần<br />
                                    Phí rút: 11.000 ₫ / giao dịch<br />
                                    Thời gian xử lý: 1–3 ngày làm việc
                                </p>
                            </div>

                            <div style={styles.modalActions}>
                                <button style={styles.cancelBtn} onClick={() => setShowWithdraw(false)}>Hủy</button>
                                <button style={styles.confirmBtn}>Gửi yêu cầu</button>
                            </div>
                        </div>
                    </div>
                )}
            </div >
        </>
    );
}

const RotateIcon = () => <span style={{ fontSize: 32 }}>↻</span>;

const styles = {
    container: { padding: "30px 400px" },
    backBtn: { background: "none", border: "none", display: "flex", alignItems: "center", marginBottom: 10, cursor: "pointer" },
    balanceCard: {
        background: "linear-gradient(90deg, #7b5cff, #9b59ff)",
        padding: 24,
        borderRadius: 16,
        color: "#fff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
    },
    label: { fontSize: 14 },
    balance: { fontSize: 26, fontWeight: 700 },
    actionGroup: { display: "flex", gap: 10 },
    actionBtn: { display: "flex", alignItems: "center", gap: 6, color: "#fff", border: "none", borderRadius: 8, padding: "8px 14px", cursor: "pointer" },
    overview: { display: "flex", gap: 16, marginTop: 20 },
    statCard: { flex: 1, border: "1px solid #e5e7eb", borderRadius: 10, padding: 12, display: "flex", alignItems: "center", gap: 10 },
    statLabel: { fontSize: 13, color: "#555" },
    statValue: { fontWeight: 600, fontSize: 14 },
    transactionBox: { border: "1px solid #e5e7eb", borderRadius: 10, marginTop: 20, padding: 30, textAlign: "center" },
    scrollArea: {
        maxHeight: "60vh", // ✅ cố định chiều cao khung
        overflowY: "auto", // ✅ cuộn chỉ trong khung này
        paddingRight: 8,
    },
    transactionItem: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 10px", borderBottom: "1px solid #eee" },
    transactionInfo: { display: "flex", alignItems: "center", gap: 10 },
    loading: { textAlign: "center", padding: "8px 0", color: "#666" },
    end: { textAlign: "center", color: "#888", fontSize: 13, padding: "8px 0" },
    modalOverlay: {
        position: "fixed",
        top: 0, left: 0, width: "100%", height: "100%",
        backgroundColor: "rgba(0,0,0,0.4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999
    },
    modal: {
        backgroundColor: "#fff",
        padding: 24,
        borderRadius: 12,
        width: 420,
        maxHeight: "90vh",
        overflowY: "auto"
    },
    modalTitle: { fontSize: 18, fontWeight: 700, marginBottom: 4 },
    modalSubtitle: { fontSize: 13, color: "#666", marginBottom: 20 },
    sectionLabel: { fontWeight: 600, fontSize: 14, marginBottom: 6 },
    methodCard: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        border: "1px solid #ddd",
        padding: 10,
        borderRadius: 10,
        marginBottom: 10,
        cursor: "pointer"
    },
    note: { color: "#777", fontSize: 12 },
    input: {
        width: "100%",
        padding: "8px 10px",
        borderRadius: 8,
        border: "1px solid #ccc",
        marginBottom: 8,
        fontSize: 14
    },
    quickButtons: { display: "flex", gap: 8, flexWrap: "wrap", marginTop: 6 },
    quickBtn: {
        border: "1px solid #ddd",
        borderRadius: 8,
        padding: "6px 10px",
        backgroundColor: "#f9f9f9",
        cursor: "pointer"
    },
    limitNote: { color: "#777", fontSize: 12, marginTop: 6 },
    balanceBox: {
        border: "1px solid #ddd",
        borderRadius: 8,
        padding: "8px 10px",
        fontWeight: 600
    },
    modalActions: { display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 20 },
    cancelBtn: {
        padding: "8px 16px",
        borderRadius: 8,
        border: "1px solid #ccc",
        backgroundColor: "#fff",
        cursor: "pointer"
    },
    confirmBtn: {
        padding: "8px 16px",
        borderRadius: 8,
        backgroundColor: "#7b5cff",
        color: "#fff",
        border: "none",
        cursor: "pointer"
    },
};
