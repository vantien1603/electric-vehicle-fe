import { MapPin, Phone, MessageSquare } from "lucide-react";

export default function ViewModal({ news, onClose }) {
  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <p style={styles.title}>Xe máy điện {news.title}</p>
          <button onClick={onClose} style={styles.closeButton}>×</button>
        </div>

        <div style={styles.container}>
          <div style={styles.imageContainer}>
            <img
              src={news.imageUrls?.[0] || "https://via.placeholder.com/400x300"}
              alt=""
              style={styles.mainImage}
            />
            <div style={styles.thumbnailContainer}>
              {news.imageUrls?.slice(1).map((url, i) => (
                <img key={i} src={url} alt="" style={styles.thumbnail} />
              ))}
            </div>
          </div>

          <div style={styles.details}>
            <p style={styles.price}>{news.price?.toLocaleString()} đ</p>
            <p style={styles.location}><MapPin size={14} /> {news.location}</p>

            <p style={styles.category}>{news.category.name}</p>

            <div style={styles.section}>
              <p style={styles.sectionTitle}>Mô tả</p>
              <p style={styles.text}>{news.description}</p>
            </div>

            <p style={styles.sectionTitle}>Thông số kỹ thuật</p>
            <div style={styles.techSection}>
              <div style={styles.row}><span>Thương hiệu:</span> <span>{news.vehicleBrand}</span></div>
              <div style={styles.row}><span>Model:</span> <span>{news.vehicleModel}</span></div>
              <div style={styles.row}><span>Quãng đường:</span> <span>{news.distanceTraveled} km</span></div>
              <div style={styles.row}><span>Tốc độ tối đa:</span> <span>{news.topSpeed} km/h</span></div>
              <div style={styles.row}><span>Dung lượng pin:</span> <span>{news.vehicleBatteryCapacity}</span></div>
            </div>

            <div style={styles.section}>
              <p style={styles.sectionTitle}>Người bán</p>
              <div style={styles.seller}>
                <div style={styles.avatar}>
                  <img src={news.user.avatarUrl} />
                </div>
                <p style={{ fontWeight: 500 }}>{news.user.name}</p>
              </div>
            </div>

            <div style={styles.actionButtons}>
              <button style={styles.callButton}>
                <Phone size={16} /> Gọi điện
              </button>
              <button style={styles.msgButton}>
                <MessageSquare size={16} /> Nhắn tin
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(0,0,0,0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modal: {
    background: "#fff",
    borderRadius: 12,
    width: 800,
    padding: 24,
    position: "relative",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  title: {
    fontWeight: 600,
    fontSize: 18,
  },
  closeButton: {
    border: "none",
    background: "none",
    fontSize: 22,
    cursor: "pointer",
  },
  container: {
    display: "flex",
    gap: 20,
  },
  imageContainer: {
    flex: 1,
  },
  mainImage: {
    width: "100%",
    height: 300,
    borderRadius: 8,
    objectFit: "cover",
  },
  thumbnailContainer: {
    display: "flex",
    gap: 6,
    marginTop: 8,
  },
  thumbnail: {
    width: 70,
    height: 70,
    borderRadius: 6,
    objectFit: "cover",
    border: "1px solid #ddd",
  },
  details: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },
  price: {
    fontSize: 20,
    fontWeight: 600,
    color: "#000",
  },
  location: {
    color: "#6b7280",
    fontSize: 14,
    display: "flex",
    alignItems: "center",
    gap: 4,
  },
  category: {
    display: "inline-block",
    border: "1px solid #eee",
    borderRadius: 8,
    padding: "4px 8px",
    fontSize: 13,
    color: "#444",
    width: "fit-content",
  },
  section: {
    marginTop: 10,
  },
  techSection: {
    marginTop: 10,
    display: 'flex',
    flexWrap: 'wrap',
    gap: 8,
    justifyContent: 'space-between'
  },
  sectionTitle: {
    fontWeight: 600,
    marginBottom: 4,
  },
  text: {
    fontSize: 14,
    color: "#444",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 14,
    color: "#444",
  },
  seller: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: "50%",
    backgroundColor: "#eee",
  },
  actionButtons: {
    display: "flex",
    gap: 10,
    marginTop: 16,
  },
  callButton: {
    flex: 1,
    backgroundColor: "#000",
    color: "#fff",
    border: "none",
    padding: "8px 0",
    borderRadius: 8,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  msgButton: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    border: "none",
    padding: "8px 0",
    borderRadius: 8,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
};
