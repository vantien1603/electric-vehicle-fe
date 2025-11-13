import { useState } from "react";
import { useInfiniteScroll } from "../components/hooks/useInfiniteScroll";
import { toast } from "sonner";
import Header from "../components/ui/header";
import Loading from "../components/ui/loading";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Package } from "lucide-react";
import CardOrder from "../components/ui/cardOrder";
import api from "../api/axios";

export default function OrderPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [filters, setFilters] = useState("");
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState("all");
    const { data: listTrans, loading, lastItemRef, setData } = useInfiniteScroll({
        apiUrl: "/api/v1/transaction/seller",
        params: { status: filters },
        pageSize: 5,
        resetTrigger: `${filters}`,
    });

    const handleSubmit = async (id, status) => {
        setIsLoading(true);
        try {
            await api.put(`/ap1/v1/transaction/${id}/${status}`);
            toast.success("Thay đổi trạng thái đơn hàng thành đang giao");
        } catch (err) {
            if (err.response) {
                toast.error("Xảy ra lỗi! Vui lòng thử lại sau.")
            }
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <>
            <Header />
            <Loading onLoading={isLoading || isLoading} />
            <div style={styles.container}>
                <div style={styles.header}>
                    <div style={styles.titleWrap}>
                        <ArrowLeft
                            style={{ cursor: "pointer", marginRight: 10 }}
                            onClick={() => navigate(-1)}
                        />
                        <div>
                            <h2 style={styles.title}>Quản lý đơn hàng bán</h2>
                            <p style={{ color: "#666" }}>Theo dõi và quản lý đơn hàng từ sản phẩm của bạn</p>
                        </div>
                    </div>
                </div>

                <div style={styles.tabs}>
                    <button
                        style={{
                            ...styles.tab,
                            ...(activeTab === "all" ? styles.activeTab : {}),
                        }}
                        onClick={() => {
                            setActiveTab("all")
                            setFilters("");
                        }}
                    >
                        Tất cả
                    </button>
                    <button
                        style={{
                            ...styles.tab,
                            ...(activeTab === "paid" ? styles.activeTab : {}),
                        }}
                        onClick={() => {
                            setActiveTab("paid")
                            setFilters("PAID");
                        }}
                    >
                        Cần giao hàng
                    </button>
                    <button
                        style={{
                            ...styles.tab,
                            ...(activeTab === "in_delivery" ? styles.activeTab : {}),
                        }}
                        onClick={() => {
                            setActiveTab("in_delivery")
                            setFilters("IN_DELIVERY");
                        }}
                    >
                        Đang giao
                    </button>
                    <button
                        style={{
                            ...styles.tab,
                            ...(activeTab === "shipped" ? styles.activeTab : {}),
                        }}
                        onClick={() => {
                            setActiveTab("shipped")
                            setFilters("SHIPPED")
                        }}
                    >
                        Đã giao
                    </button>
                    <button
                        style={{
                            ...styles.tab,
                            ...(activeTab === "cancel" ? styles.activeTab : {}),
                        }}
                        onClick={() => {
                            setActiveTab("cancel")
                            setFilters("CANCEL")
                        }}
                    >
                        Đã huỷ
                    </button>
                </div>
                <div>
                    {(!loading && listTrans.length == 0) ? (
                        <div style={styles.empty}>
                            <Package size={60} />
                            <p style={{ fontSize: 16 }}>Không có đơn hàng</p>
                            <p style={{ fontSize: 14, color: "#666" }}>Không có đơn hàng với trạng thái này</p>

                            <button onClick={() => navigate("/")} style={{ marginTop: 10, padding: "5px 10px", borderRadius: 6, color: "white", border: "none", background: "black" }}>Về trang chủ</button>
                        </div>
                    ) : (
                        listTrans.map((item, index) => (
                            <div
                                key={item.id}
                                ref={index === listTrans.length - 1 ? lastItemRef : null}
                            >
                                <CardOrder onSubmit={(status) => handleSubmit(item.id, status)} transaction={item} />
                            </div>
                        ))
                    )}

                </div>
            </div >
        </>
    )
}

const styles = {
    container: { padding: "30px 400px" },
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
    tabs: {
        display: "flex",
        gap: 0,
        marginBottom: 24,
        backgroundColor: "#e5e7eb",
        borderRadius: 8,
        padding: 4,
    },
    tab: {
        flex: 1,
        padding: "8px 20px",
        border: "none",
        background: "transparent",
        cursor: "pointer",
        fontSize: 14,
        fontWeight: 500,
        color: "#6b7280",
        borderRadius: 14,
        transition: "all 0.2s",
    },
    activeTab: {
        backgroundColor: "#fff",
        color: "#1f2937",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    },
    empty: {
        textAlign: 'center',
        padding: 30,
        border: "1px solid #eee",
        borderRadius: 8
    }

}