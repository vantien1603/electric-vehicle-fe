import { useState } from "react"
import Header from "../components/ui/header"
import Loading from "../components/ui/loading"
import { useNavigate } from "react-router-dom";
import { useInfiniteScroll } from "../components/hooks/useInfiniteScroll";
import { ArrowLeft, Package } from "lucide-react";
import TransactionCard from "../components/ui/transactionCard";

export default function Transaction() {
    const [isLoading, setIsLoading] = useState(false);
    const [filters, setFilters] = useState("");
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState("all");
    const { data: listTrans, loading, lastItemRef, setData } = useInfiniteScroll({
        apiUrl: "/api/v1/transaction/buyer",
        params: { status: filters },
        pageSize: 5,
        resetTrigger: `${filters}`,
    });


    return (
        <>
            <Header />
            <Loading onLoading={loading} />
            <div style={styles.container}>
                <div style={styles.header}>
                    <div style={styles.titleWrap}>
                        <ArrowLeft
                            style={{ cursor: "pointer", marginRight: 10 }}
                            onClick={() => navigate(-1)}
                        />
                        <div>
                            <h2 style={styles.title}>Đơn hàng của tôi</h2>
                            <p style={{ color: "#666" }}>Theo dõi trạng thái và lịch sử đơn hàng</p>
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
                        Đã thanh toán

                    </button>
                    <button
                        style={{
                            ...styles.tab,
                            ...(activeTab === "in_delivery" ? styles.activeTab : {}),
                        }}
                        onClick={() => {
                            setActiveTab("in_delivery")
                            setFilters("IN_DELIVERY")
                        }}
                    >
                        Đang vận chuyển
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
                    {listTrans.map((item, index) => (
                        <div
                            key={item.id}
                            ref={index === listTrans.length - 1 ? lastItemRef : null}
                        >
                            <TransactionCard transaction={item} />
                        </div>
                    ))}
                </div>

                {/* {activeTab === "all" ? (
                    <div>
                        <TransactionCard />
                    </div>
                ) : activeTab === "paid" ? (
                    <div>

                    </div>
                ) : activeTab === (
                    <div>

                    </div>
                )} */}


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

}