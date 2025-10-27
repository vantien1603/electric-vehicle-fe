import { Recycle, Shield, UsersRound, Zap, MapPin, Heart } from "lucide-react";
import Header from "../components/ui/header";
import Footer from "../components/ui/footer";
import { useEffect, useState } from "react";
import api from "../api/axios";
import Sidebar from "../components/ui/sidebar";
import { useNavigate } from "react-router-dom";
import ProductCard from "../components/ui/productCard";

function timeAgo(dateString) {
    const createdDate = new Date(dateString);
    const now = new Date();
    const diffMs = now - createdDate;

    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMinutes / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffDays > 0) return `${diffDays} ngày trước`;
    if (diffHours > 0) return `${diffHours} giờ trước`;
    if (diffMinutes > 0) return `${diffMinutes} phút trước`;
    return "Vừa xong";
}

export default function Home() {
    const navigate = useNavigate();
    const [filters, setFilters] = useState({});
    const [news, setNews] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [keyWord, setKeyword] = useState("");
    const fetchNews = async (filters = {}) => {
        setIsLoading(true);
        try {
            const params = new URLSearchParams();
            if (keyWord) params.append("keyWord", keyWord);
            if (filters.category) params.append("category", filters.category);
            if (filters.maxPrice) params.append("maxPrice", filters.maxPrice);
            if (filters.status) params.append("status", filters.status);
            if (filters.location && filters.location !== "all")
                params.append("location", filters.location);

            const res = await api.get(`/api/v1/news?${params.toString()}`);
            setNews(res.data.content);
            console.log(res.data.content)
        } catch (err) {
            toast.error("Không thể tải dữ liệu tin tức");
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };




    useEffect(() => {
        const timeout = setTimeout(() => fetchNews(filters), 500);
        return () => clearTimeout(timeout);
    }, [filters, keyWord]);

    useEffect(() => {
        fetchNews();
    }, []);

    return (
        <>
            <Header onSearch={setKeyword} />

            <div style={styles.heroSection}>
                <div style={styles.heroContent}>
                    <h1 style={styles.heroTitle}>
                        Nền tảng mua bán xe máy điện và phụ kiện cũ
                    </h1>
                    <p style={styles.heroSubtitle}>
                        Kết nối người mua và người bán xe máy điện, pin cũ một cách an toàn
                        và hiệu quả. Góp phần bảo vệ môi trường thông qua việc tái sử dụng.
                    </p>

                    <div style={styles.features}>
                        <div style={styles.iconWithText}>
                            <Zap size={16} /> Giao dịch nhanh chóng
                        </div>
                        <div style={styles.iconWithText}>
                            <Recycle size={16} /> Thân thiện môi trường
                        </div>
                        <div style={styles.iconWithText}>
                            <Shield size={16} /> An toàn bảo mật
                        </div>
                        <div style={styles.iconWithText}>
                            <UsersRound size={16} /> Cộng đồng tin cậy
                        </div>
                    </div>

                    <div style={styles.heroButtons}>
                        <button style={styles.primaryBtn}>Bắt đầu mua bán</button>
                        <button style={styles.secondaryBtn}>Tìm hiểu thêm</button>
                    </div>
                </div>

                <img
                    style={styles.heroImage}
                    src="https://cdn.hstatic.net/200000694643/file/xe-may-dien-halim-k9_62c3955835184e97998d3e2f93581103.jpg"
                    alt="Xe máy điện"
                />
            </div>

            <div style={styles.mainContent}>
                <Sidebar onFilterChange={setFilters} />

                <div style={styles.productList}>
                    <h2>Tìm thấy {news.length} sản phẩm</h2>

                    <div style={styles.grid}>
                        {news.map((p, i) => (
                            <ProductCard product={p} />
                            // <div onClick={() => navigate(`/product/` + p.id)} key={i} style={styles.card}>
                            //     <div style={{ position: "relative" }}>
                            //         <img src={p.imageUrls[0]} style={styles.cardImage} alt={p.title} />
                            //         {p.tag && (
                            //             <div style={styles.tag}>
                            //                 {p.tag}
                            //             </div>
                            //         )}
                            //         <Heart size={18} style={styles.heartIcon} />
                            //     </div>

                            //     <div style={styles.cardBody}>
                            //         <p style={styles.cardTitle}>{p.title}</p>
                            //         <p style={styles.cardPrice}>{p.price.toLocaleString()} đ</p>
                            //         <div style={styles.cardFooter}>
                            //             <div style={{ display: 'flex', gap: 10 }}>
                            //                 <span>{p.vehicleYear}</span>
                            //                 <span>{timeAgo(p.createdAt)}</span>
                            //             </div>
                            //             <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                            //                 <MapPin size={14} /> {p.location}
                            //             </div>
                            //         </div>
                            //     </div>
                            // </div>
                        ))}
                    </div>
                </div>
            </div>

            <Footer />


        </>
    );
}



const styles = {
    heroSection: {
        display: "flex",
        justifyContent: "space-between",
        // alignItems: "center",
        backgroundColor: "#EFF6FF",
        padding: "30px 50px",
        borderRadius: 10,
        // marginTop: 30,
    },
    heroContent: {
        flex: 1,
        maxWidth: "50%",
    },
    heroTitle: {
        fontSize: 36,
        fontWeight: 700,
        marginBottom: 12
    },
    heroSubtitle: {
        color: "#555",
        marginBottom: 24,
        lineHeight: 1.6
    },
    features: {
        display: "flex",
        flexWrap: "wrap",
        gap: 20,
        marginBottom: 30
    },
    iconWithText: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        color: "#333"
    },
    heroButtons: {
        display: "flex",
        gap: 16
    },
    primaryBtn: {
        backgroundColor: "#111",
        color: "#fff",
        border: "none",
        padding: "10px 18px",
        borderRadius: 8,
        cursor: "pointer"
    },
    secondaryBtn: {
        backgroundColor: "#fff",
        color: "#111",
        border: "1px solid #ccc",
        padding: "10px 18px",
        borderRadius: 8,
        cursor: "pointer"
    },
    heroImage: {
        width: "30%",
        borderRadius: 10
    },
    mainContent: {
        display: "flex",
        padding: "40px 100px",
        gap: 40,
    },
    sidebar: {
        width: "22%",
        display: "flex",
        flexDirection: "column",
        gap: 10,
        fontSize: 14,
    },

    sectionBox: {
        padding: "16px 10px",
        flexDirection: "column",
        gap: 10,
        fontSize: 14,
        flexDirection: 'column',
        display: 'flex',
        border: '1px solid #F3F3F5',
        borderRadius: 10
    },

    selectBox: {
        width: "100%",
        padding: 8,
        borderRadius: 6,
        border: "1px solid #ccc",
    },
    productList: { flex: 1 },
    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
        gap: 20,
        marginTop: 20,
    },
    card: {
        border: "1px solid #e5e7eb",
        borderRadius: 10,
        overflow: "hidden",
        background: "#fff",
        boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
    },
    cardImage: { width: "100%", height: 160, objectFit: "cover" },
    tag: {
        position: "absolute",
        top: 8,
        left: 8,
        background: "#0d6efd",
        color: "#fff",
        padding: "2px 8px",
        borderRadius: 6,
        fontSize: 12,
    },
    heartIcon: {
        position: "absolute",
        top: 10,
        right: 10,
        color: "#333",
        cursor: "pointer",
    },
    cardBody: { padding: 10 },
    cardTitle: {
        fontSize: 16,
        fontWeight: 700,
        marginBottom: 6
    },
    cardPrice: { fontWeight: 600, color: "#111" },
    cardFooter: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontSize: 12,
        color: "#777",
        marginTop: 8,
    },
};
