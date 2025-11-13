import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowLeft, Heart, MapPin, MessageCircle, Phone, ShoppingBag } from "lucide-react";
import api from "../api/axios";
import Header from "../components/ui/header";
import Footer from "../components/ui/footer";
import { ClipLoader } from "react-spinners";
import Loading from "../components/ui/loading";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { addWishlistItem, removeWishlistItem } from "../store/wishlistSlice";

export default function ProductDetail() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [selectedImage, setSelectedImage] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const dispatch = useDispatch();
    const { items: wishlist } = useSelector((state) => state.wishlist || { items: [] })
    const isInWishlist = wishlist?.some(item => item.news.id === product?.id);
    const { isAuthenticated } = useSelector((state) => state.auth);
    const navigate = useNavigate();

    useEffect(() => {
        setIsLoading(true);
        api.get(`api/v1/news/${id}`).then((res) => setProduct(res.data)).catch((err) => console.error(err)).finally(() => setIsLoading(false));
    }, [id]);


    if (isLoading) {
        return (
            <>
                <Header />
                <div style={styles.centerBox}>
                    <ClipLoader color="#00a76f" size={55} />
                </div>
            </>

        );
    }
    if (!isLoading && !product) {
        return (
            <>
                <Header />
                <div style={styles.emptyBox}>
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/4076/4076503.png"
                        alt="empty"
                        style={styles.emptyIcon}
                    />
                    <p style={styles.emptyText}>Không tìm thấy sản phẩm này</p>
                </div>
            </>

        );
    }

    const toggleWishlist = async () => {
        if (!isAuthenticated) return toast.error("Vui lòng đăng nhập để thực hiện chức năng này!");

        try {
            if (isInWishlist) {
                dispatch(removeWishlistItem(product.id));
                await api.delete(`/api/v1/favorite/${product.id}`);
                toast.success("Đã xoá khỏi wishlist.");
            } else {
                dispatch(addWishlistItem({ news: product }));
                const res = await api.post(`/api/v1/favorite/${product.id}`);
                toast.success("Đã thêm vào wishlist.");

            }
        } catch (err) {
            console.error(err);
            toast.error("Có lỗi xảy ra khi cập nhật wishlist.");
            if (isInWishlist) {
                dispatch(addWishlistItem({ news: product }));
            } else {
                dispatch(removeWishlistItem(product.id));
            }
        }
    };

    return (
        <>
            <Header />
            <Loading onLoading={isLoading} />
            {(!isLoading && !product) && (
                <div style={styles.emptyBox}>
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/4076/4076503.png"
                        alt="empty"
                        style={styles.emptyIcon}
                    />
                    <p style={styles.emptyText}>Không tìm thấy sản phẩm này</p>
                </div>
            )}
            <div style={styles.container}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex' }}>
                        <button style={styles.backBtn} onClick={() => navigate(-1)}>
                            <ArrowLeft size={18} />
                        </button>
                        Chi tiết sản phẩm
                    </div>
                    <Heart style={{
                        cursor: 'pointer',
                        color: isInWishlist ? "red" : "#333",
                        fill: isInWishlist ? "red" : "transparent",
                    }} size={18} onClick={() => toggleWishlist()} />

                </div>


                <div style={styles.mainContent}>
                    {product?.imageUrls?.length > 0 && (
                        <div style={styles.imageSection}>
                            <img
                                src={selectedImage || product.imageUrls[0]}
                                alt={product.title || "Sản phẩm"}
                                style={styles.mainImage}
                            />
                            <div style={styles.thumbnailRow}>
                                {product.imageUrls.map((img, i) => (
                                    <img
                                        key={i}
                                        src={img}
                                        alt={`thumb-${i}`}
                                        onClick={() => setSelectedImage(img)}
                                        style={{
                                            ...styles.thumbnail,
                                            border:
                                                selectedImage === img
                                                    ? "2px solid #007bff"
                                                    : "1px solid #ddd",
                                            opacity: selectedImage === img ? 1 : 0.7,
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    )}


                    <div style={styles.infoSection}>
                        <div style={styles.sectionCard}>
                            <p style={{ fontSize: 24 }}>{product.vehicleBrand} {product.vehicleModel} {product.vehicleYear}</p>
                            <div style={{ display: "flex", gap: 8, margin: "8px 0" }}>
                                <span style={styles.badge}>{product.vehicleStatus}</span>
                                <span style={styles.badgeGray}>{product.status}</span>
                            </div>
                            <h3 style={styles.price}>{product.price.toLocaleString()} đ</h3>

                            <div style={styles.meta}>
                                <MapPin size={16} /> {product.user?.address || "Không rõ địa điểm"} ·
                                <span style={{ marginLeft: 4 }}>{new Date(product.createdAt).toLocaleDateString()}</span>
                            </div>
                        </div>


                        <div style={styles.sectionCard}>
                            <p style={{ fontSize: 18, fontWeight: 700 }}>Liên hệ người bán</p>
                            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                <div >
                                    <img style={styles.avatar} src={product.user?.avatarUrl} />
                                </div>
                                <div>
                                    <p>{product.user?.name}</p>
                                </div>
                            </div>
                            <button
                                disabled={!isAuthenticated || isLoading}
                                style={{
                                    ...styles.chatBtn,
                                    backgroundColor: (!isAuthenticated || isLoading) ? '#a0a0a0ff' : styles.chatBtn.background,
                                }}
                            >
                                <Phone size={20} /> Gọi điện {isAuthenticated && product.contactPhone}
                            </button>
                            <button onClick={() => navigate("/checkout", { state: { product } })} disabled={!isAuthenticated || isLoading} style={styles.buyBtn}><ShoppingBag size={20} /> Mua xe</button>
                            <button disabled={!isAuthenticated || isLoading} style={styles.buyBtn}><MessageCircle size={20} /> Nhắn tin</button>
                        </div>

                        {/* <div style={styles.sectionCard}>
                            <p style={{ fontSize: 18, fontWeight: 700 }}>Thông tin nhanh</p>
                            <p style={styles.quickInfo}><b style={styles.label}>Danh mục:</b> {product.category.name}</p>
                            <p style={styles.quickInfo}><b style={styles.label}>Tình trạng:</b> {product.vehicleStatus}</p>
                            <p style={styles.quickInfo}><b style={styles.label}>Thương hiệu:</b> {product.vehicleBrand}</p>
                            <p style={styles.quickInfo}><b style={styles.label}>Model:</b> {product.vehicleModel}</p>
                            <p style={styles.quickInfo}><b style={styles.label}>Năm sản xuất:</b> {product.vehicleYear}</p>
                        </div> */}
                    </div>
                </div>

                <div style={styles.detailSection}>
                    <h3 style={styles.sectionTitle}>Mô tả chi tiết</h3>
                    <p style={styles.description}>{product.description}</p>

                    <h3 style={styles.sectionTitle}>Thông số kỹ thuật</h3>
                    <div style={styles.specsGrid}>
                        <div style={styles.specRow}>
                            <span style={styles.specLabel}>Hãng xe</span>
                            <span style={styles.specValue}>{product.vehicleBrand}</span>
                            <span style={styles.specLabel}>Dòng xe</span>
                            <span style={styles.specValue}>{product.vehicleModel}</span>
                        </div>

                        <div style={styles.specRow}>
                            <span style={styles.specLabel}>Năm sản xuất</span>
                            <span style={styles.specValue}>{product.vehicleYear}</span>
                            <span style={styles.specLabel}>Quãng đường đã đi</span>
                            <span style={styles.specValue}>{product.distanceTraveled}km</span>
                        </div>

                        <div style={styles.specRow}>
                            <span style={styles.specLabel}>Tốc Độ Tối Đa</span>
                            <span style={styles.specValue}>{product.topSpeed}</span>
                            <span style={styles.specLabel}>Màu sắc</span>
                            <span style={styles.specValue}>{product.color}</span>
                        </div>

                        <div style={styles.specRow}>
                            <span style={styles.specLabel}>Dung lượng pin</span>
                            <span style={styles.specValue}>{product.vehicleBatteryCapacity}</span>
                            <span style={styles.specLabel}></span>
                            <span style={styles.specValue}></span>
                        </div>
                    </div>
                </div>
            </div >
            <Footer />
        </>
    );
}

const styles = {
    container: {
        padding: "30px 80px"
    },
    backBtn: {
        background: "none",
        border: "none",
        color: "#333",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: 6
    },
    mainContent: {
        display: "flex",
        gap: 40,
        marginTop: 20
    },
    imageSection: {
        flex: 2
    },
    mainImage: {
        maxHeight: 500,
        width: "100%",
        borderRadius: 10,
        objectFit: "cover"
    },
    thumbnailRow: {
        display: "flex",
        gap: 10,
        marginTop: 10
    },
    thumbnail: {
        width: 100,
        height: 80,
        objectFit: "cover",
        borderRadius: 8,
        cursor: "pointer",
        border: "1px solid #ddd"
    },
    infoSection: {
        flex: 1,
        borderRadius: 10,
    },
    badge: {
        background: "#e6f4ea",
        color: "#0a8f08",
        padding: "4px 10px",
        borderRadius: 6,
        fontSize: 13
    },
    badgeGray: {
        background: "#f2f3f4",
        color: "#555",
        padding: "4px 10px",
        borderRadius: 6,
        fontSize: 13
    },
    price: {
        color: "#d0021b",
        fontSize: 24,
        fontWeight: 700,
        marginTop: 8
    },
    meta: {
        color: "#777",
        fontSize: 13,
        display: "flex",
        alignItems: "center",
        gap: 4,
        marginTop: 8
    },
    sectionCard: {
        border: '1px solid #eee',
        borderRadius: 10,
        padding: "0px 20px 20px 20px",
        marginBottom: 20
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: "50%",
        background: "#ccc",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 600
    },
    chatBtn: {
        marginTop: 10,
        width: "100%",
        padding: 10,
        borderRadius: 8,
        border: "none",
        background: "#111",
        color: "#fff",
        cursor: "pointer",
        display: 'flex',
        alignItems: "center",
        justifyContent: 'center',
        gap: 10,

    },
    buyBtn: {
        gap: 10,
        display: 'flex',
        alignItems: "center",
        justifyContent: 'center',
        marginTop: 8,
        width: "100%",
        padding: 10,
        borderRadius: 8,
        border: "1px solid #ccc",
        background: "#fff",
        cursor: "pointer"
    },
    detailSection: {
        background: "#fff",
        padding: 30,
        borderRadius: 10,
        border: "1px solid #eee",
        marginTop: 40,
        marginBottom: 20
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 600,
        marginBottom: 16,
        marginTop: 0,
        color: "#1f2937"
    },
    description: {
        fontSize: 14,
        lineHeight: 1.7,
        color: "#4b5563",
        marginBottom: 30,
        marginTop: 0
    },
    specsGrid: {
        display: "flex",
        flexDirection: "column",
        gap: 0
    },
    specRow: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr 1fr",
        gap: 20,
        padding: "12px 0",
        borderBottom: "1px solid #f3f4f6",
        alignItems: "center"
    },
    specLabel: {
        fontSize: 14,
        color: "#6b7280",
        fontWeight: 400
    },
    specValue: {
        fontSize: 14,
        color: "#1f2937",
        fontWeight: 500
    },
    label: {
        color: '#6b7280',
        fontSize: 14,
        fontWeight: 400,

    },
    quickInfo: {
        display: 'flex',
        justifyContent: 'space-between'
    },
    centerBox: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "70vh",
    },
    emptyBox: {
        textAlign: "center",
        marginTop: 120,
        color: "#666",
    },
    emptyIcon: {
        width: 120,
        opacity: 0.8,
        marginBottom: 12,
    },
    emptyText: {
        fontSize: 16,
    },
};
