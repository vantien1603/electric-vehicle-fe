import { MapPin, MessageSquare, Package, Phone, User } from "lucide-react"
import { formatDate } from "../../constants/formatDate"
import { STATUS_TRANS_MAP } from "../../constants/mapping"

export default function CardOrder({ transaction, onSubmit }) {

    return (
        <div style={styles.contentContainer}>
            <div style={styles.header}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Package size={16} />
                    <div>
                        <p>Đơn hàng #{transaction.id}</p>
                        <p style={{ color: "#666", fontSize: 12 }}>Đặt lúc: {formatDate(transaction.createdAt)}</p>
                    </div>
                </div>
                <p style={{ display: 'inline-block', padding: "2px 8px", border: "1px solid #565657ff", borderRadius: 20, fontSize: 12 }}>{STATUS_TRANS_MAP[transaction.status]}</p>
            </div>
            <div style={styles.userContainer}>
                <p style={{ fontWeight: 600, fontSize: 14 }}>Thông tin người mua</p>
                <div style={styles.row}>
                    <User color="#666" size={14} />
                    <p style={{ color: "#666", fontSize: 14 }}>{transaction.news.user.name}</p>
                </div>
                <div style={styles.row}>
                    <Phone color="#666" size={14} />
                    <p style={{ color: "#666", fontSize: 14 }}>{transaction.news.contactPhone}</p>
                </div>
                <div style={styles.row}>
                    <MapPin color="#666" size={14} />
                    <div>
                        <p style={{ color: "#666", fontSize: 14 }}>{transaction.address}</p>
                        <p style={{ color: "#666", fontSize: 14 }}>{transaction.ward} {transaction.district} {transaction.city}</p>
                    </div>
                </div>
            </div>
            <div style={styles.newsContainer} >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <img src="https://res.cloudinary.com/dsagnmodk/image/upload/v1761594465/i5afodeytmoao7larfrf.jpg" style={{ width: 60, height: 60, objectFit: 'cover' }} />
                        <div>
                            <p>{transaction.news.category.name} - {transaction.news.vehicleBrand} {transaction.news.vehicleModel} </p>
                            <p style={{ color: "#666", fontSize: 12, overflow: "hidden", textOverflow: "ellipsis" }}>{transaction.news.description}</p>
                        </div>
                    </div>
                    <p style={{ fontSize: 12 }}>{transaction.price.toLocaleString()} ₫</p>
                </div>
            </div>
            <div style={styles.infoContainer}>
                <div>
                    <p style={{ color: "#666", fontSize: 14 }}>Phương thức thanh toán: Ví EcoMarket</p>
                    <p style={{ color: "#666", fontSize: 14 }}>Ghi chú: {transaction.note != "" ? transaction.note : "Không"}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <p style={{ color: "#666", fontSize: 14 }}>Doanh thu:</p>
                    <p>{transaction.sellerAmount.toLocaleString()} ₫</p>
                </div>
            </div>
            <div style={styles.buttonContainer}>
                <button style={styles.button}><MessageSquare size={12} /> Liên hệ</button>
                {transaction.status === "PAID" ? (
                    <button onClick={() => onSubmit("IN_DELIVERY")} style={styles.submitButton}>Bắt đầu giao hàng</button>
                ) : transaction.status === "IN_DELIVERY" && (
                    <button onClick={() => onSubmit("SHIPPED")} style={styles.submitButton}>Đã giao</button>
                )}
            </div>
        </div>
    )
}
const styles = {
    contentContainer: {
        borderRadius: 12,
        padding: 24,
        marginBottom: 20,
        border: "1px solid #e5e7eb",
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10
    },
    newsContainer: {
        padding: "20px 0px",
        marginBottom: 20,
        borderBottom: "1px solid #e5e7eb",
    },
    infoContainer: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    buttonContainer: {
        marginTop: 10,
        display: 'flex',
        justifyContent: 'flex-end',
        gap: 10
    },
    button: {
        padding: "4px 10px",
        borderRadius: 8,
        border: '1px solid #d1d5db',
        background: '#fff',
        cursor: 'pointer'
    },
    cancelButton: {
        padding: "4px 10px",
        borderRadius: 8,
        border: 'none',
        background: 'red',
        color: 'white',
        cursor: 'pointer'
    },
    row: {
        display: 'flex',
        gap: 10,
        alignItems: 'center'
    },
    userContainer: {
        padding: 20,
        backgroundColor: "#ececf0",
        borderRadius: 8
    },
    submitButton: {
        padding: "4px 10px",
        borderRadius: 8,
        border: 'none',
        background: 'black',
        color: 'white',
        cursor: 'pointer'
    }
}