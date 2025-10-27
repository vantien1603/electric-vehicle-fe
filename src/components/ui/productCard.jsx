import React, { useState } from "react";
import { Heart, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

function timeAgo(dateString) {
    const d = new Date(dateString);
    const diff = (Date.now() - d) / 1000;
    if (diff < 60) return "Vừa xong";
    if (diff < 3600) return `${Math.floor(diff / 60)} phút trước`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} giờ trước`;
    return `${Math.floor(diff / 86400)} ngày trước`;
}

export default function ProductCard({ product, onWishlist }) {
    const navigate = useNavigate();
    const [liked, setLiked] = useState(false);

    const toggleLike = (e) => {
        e.stopPropagation();
        const newLiked = !liked;
        setLiked(newLiked);
        if (onWishlist) onWishlist(product.id, newLiked);
        toast.success(newLiked ? "Đã thêm vào wishlist ❤️" : "Đã xóa khỏi wishlist 💔");
    };

    return (
        <div style={styles.card} onClick={() => navigate(`/product/${product.id}`)}>
            <div style={{ position: "relative" }}>
                <img
                    src={product.imageUrls?.[0] || "/placeholder.jpg"}
                    alt={product.title}
                    style={styles.cardImage}
                />
                <Heart
                    size={18}
                    style={{
                        ...styles.heartIcon,
                        color: liked ? "red" : "#333",
                        fill: liked ? "red" : "transparent",
                    }}
                    onClick={toggleLike}
                />
            </div>

            <div style={styles.cardBody}>
                <p style={styles.cardTitle}>{product.title}</p>
                <p style={styles.cardPrice}>{product.price.toLocaleString()} đ</p>
                <div style={styles.cardFooter}>
                    <div style={{ display: "flex", gap: 10 }}>
                        <span>{product.vehicleYear}</span>
                        <span>{timeAgo(product.createdAt)}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                        <MapPin size={14} /> {product.location}
                    </div>
                </div>
            </div>
        </div>
    );
}

const styles = {
    card: {
        border: "1px solid #e5e7eb",
        borderRadius: 10,
        overflow: "hidden",
        background: "#fff",
        boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
        cursor: "pointer",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
    },
    cardImage: { width: "100%", height: 180, objectFit: "cover" },
    heartIcon: {
        position: "absolute",
        top: 10,
        right: 10,
        cursor: "pointer",
        transition: "all 0.2s ease",
    },
    cardBody: { padding: 10 },
    cardTitle: { fontSize: 16, fontWeight: 700, marginBottom: 6 },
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
