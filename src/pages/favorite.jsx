import React, { useState, useEffect } from "react";
import { Heart, Trash2, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import ProductCard from "../components/ui/productCard";
import Header from "../components/ui/header";
import { useDispatch } from "react-redux";
import { clearWishlist } from "../store/wishlistSlice";

export default function Wishlist() {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [activeFilter, setActiveFilter] = useState("all");
    const dispatch = useDispatch();
    useEffect(() => {
        fetchWishlist();
    }, []);

    const fetchWishlist = async () => {
        try {
            const res = await api.get("/api/v1/favorite", {
                params: {
                    sortBy: "createdAt"
                }
            });
            setProducts(res.data.content || []);
        } catch (err) {
            console.error(err);
        }
    };

    const clearList = async () => {
        try {
            const res = await api.delete("/api/v1/favorite/clear");
            setProducts([]);
            dispatch(clearWishlist());
        } catch (err) {
            console.error(err);
        }
    };

    const filteredProducts = products.filter((p) => {
        if (activeFilter === "all") return true;
        if (activeFilter === "bike") return p.news.categoryId === 2;
        if (activeFilter === "battery") return p.news.categoryId === 1;
        return true;
    });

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
                            <h2 style={styles.title}>Sản phẩm yêu thích</h2>
                            <p style={styles.subtitle}>{products.length} sản phẩm đã lưu</p>
                        </div>
                    </div>

                    {products.length > 0 && (
                        <button onClick={() => clearList()} style={styles.clearBtn}>
                            <Trash2 size={16} /> Xóa tất cả
                        </button>
                    )}
                </div>

                {products.length === 0 ? (
                    <div style={styles.emptyBox}>
                        <Heart size={36} strokeWidth={1.5} />
                        <h3 style={{ margin: "10px 0" }}>Chưa có sản phẩm yêu thích</h3>
                        <p style={{ color: "#666", marginBottom: 16 }}>
                            Hãy khám phá và thêm những sản phẩm bạn quan tâm vào danh sách yêu thích
                        </p>
                        <button style={styles.exploreBtn} onClick={() => navigate("/")}>
                            Khám phá sản phẩm
                        </button>
                    </div>
                ) : (
                    <>
                        <div style={styles.tabs}>
                            {[
                                { key: "all", label: `Tất cả (${products.length})` },
                                { key: "bike", label: "Xe máy điện" },
                                { key: "battery", label: "Pin" },
                            ].map((tab) => (
                                <button
                                    key={tab.key}
                                    onClick={() => setActiveFilter(tab.key)}
                                    style={{
                                        ...styles.tab,
                                        ...(activeFilter === tab.key ? styles.tabActive : {}),
                                    }}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        <div style={styles.grid}>
                            {filteredProducts.map((p) => (
                                <ProductCard key={p.id} product={p.news} />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </>

    );
}

const styles = {
    container: {
        padding: "40px 80px",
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
    subtitle: {
        color: "#666",
        fontSize: 14,
    },
    clearBtn: {
        background: "none",
        border: "1px solid #ccc",
        borderRadius: 8,
        padding: "6px 10px",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: 6,
    },
    tabs: {
        display: "flex",
        gap: 8,
        marginBottom: 20,
    },
    tab: {
        border: "1px solid #ccc",
        borderRadius: 20,
        padding: "6px 12px",
        cursor: "pointer",
        background: "#fff",
    },
    tabActive: {
        background: "#111",
        color: "#fff",
        border: "1px solid #111",
    },
    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
        gap: 20,
    },
    emptyBox: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "70vh",
        border: "1px solid #eee",
        borderRadius: 10,
        background: "#fff",
    },
    exploreBtn: {
        background: "#111",
        color: "#fff",
        border: "none",
        padding: "10px 16px",
        borderRadius: 6,
        cursor: "pointer",
    },
};
