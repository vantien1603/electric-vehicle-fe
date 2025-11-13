import { Check, Eye, MessageSquare, X } from 'lucide-react';
import React from 'react';
import { STATUS_MAP } from '../../constants/mapping';
import { formatDate } from '../../constants/formatDate';

export default function CardApproval({ news, onAction }) {

    return (
        <div
            style={styles.cardContainer}
            onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 6px 14px rgba(0,0,0,0.1)";
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = styles.cardContainer.boxShadow;
            }}
        >
            <div style={styles.leftCard}>
                <img
                    style={styles.image}
                    src="https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSjUFU73hLL-7csxxiKHFh33XP2cHk4ffx0ZbcWRPm_RCP8XZaXBxVofQJn9qfz2TB8FEqd2XP8EiINB1i0NbnJK3MnX6ZpVFnZUc2fL6Wj_H0_7kn6qTDGew"
                />
                <div style={styles.info}>
                    <p style={styles.title}>{news.category.name} {news.vehicleBrand} {news.vehicleModel} {news.vehicleYear} - {STATUS_MAP[news.vehicleStatus]}</p>
                    <p style={styles.meta}>Đăng bởi : {news.user.name} • {formatDate(news.createdAt)}</p>
                    <p style={styles.status}>{news.status === "PENDING" ? "Chờ duyệt" : news.status === "APPROVED" ? "Đã duyệt" : "Từ chối"}</p>
                    {(news.status != "PENDING" && news.reason != null) && (
                        <div style={styles.noteContainer}>
                            <div style={styles.noteBox}>
                                <div style={styles.noteHeader}>
                                    <MessageSquare size={14} color="#4b5563" />
                                    <p style={styles.noteLabel}>Ghi chú:</p>
                                </div>
                                <p style={styles.noteContent}>
                                    {news.reason}
                                </p>
                            </div>
                        </div>
                    )}

                </div>
            </div>

            <div style={styles.rightCard}>
                <p style={styles.price}>{news.price.toLocaleString()} đ</p>
                <div style={styles.buttonContainer}>
                    <button
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = "#f0f0f0";
                            e.currentTarget.style.color = "#000";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = "none";
                        }}
                        style={styles.button}
                        onClick={() => onAction("view", news)}
                    >
                        <Eye size={16} /> Xem
                    </button>
                    {news.status === "PENDING" && (
                        <>
                            <button
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = "#baff9e";
                                    e.currentTarget.style.color = "#000";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = "none";
                                    e.currentTarget.style.color = "green";
                                }}
                                style={{ ...styles.button, borderColor: "green", color: "green" }}
                                onClick={() => onAction("approve", news)}
                            >
                                <Check size={16} />
                            </button>
                            <button
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = "#ffe3d8";
                                    e.currentTarget.style.color = "#000";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = "none";
                                    e.currentTarget.style.color = "red";
                                }}
                                style={{ ...styles.button, borderColor: "red", color: "red" }}
                                onClick={() => onAction("reject", news)}
                            >
                                <X size={16} />
                            </button>
                        </>
                    )}

                </div>
            </div>
        </div>
    );
}

const styles = {
    cardContainer: {
        border: '1px solid #d1d5db',
        borderRadius: 14,
        padding: "20px 22px",
        gap: 20,
        display: 'flex',
        alignItems: 'center',
        boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
        transition: "all 0.2s ease",
    },
    leftCard: {
        flex: 1,
        display: 'flex',
        gap: 20,
        alignItems: 'flex-start',
    },
    image: {
        width: 60,
        height: 60,
        borderRadius: 6,
        objectFit: 'cover',
    },
    info: {
        flex: 1,
    },
    title: {
        fontWeight: 600,
        fontSize: 16,
        marginBottom: 4,
    },
    meta: {
        color: '#666',
        fontSize: 12,
    },
    status: {
        color: '#666',
        fontSize: 12,
        marginTop: 4,
    },
    noteContainer: {
        marginTop: 10,
        marginLeft: 0,
    },
    noteBox: {
        border: '1px solid #d1d5db',
        borderRadius: 14,
        padding: "10px 20px",
        backgroundColor: '#f9fafb',
    },
    noteHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        marginBottom: 4,
    },
    noteLabel: {
        fontSize: 12,
        color: '#666',
        margin: 0,
    },
    noteContent: {
        fontSize: 12,
        color: '#555',
        paddingLeft: 20,
    },
    rightCard: {
        textAlign: 'right',
        lineHeight: 2,
    },
    price: {
        fontWeight: 600,
    },
    buttonContainer: {
        display: 'flex',
        gap: 10,
        justifyContent: 'flex-end',
    },
    button: {
        border: '1px solid #d1d5db',
        borderRadius: 14,
        padding: "4px 10px",
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        cursor: 'pointer',
        background: 'none',
        fontSize: 13,
        transition: 'all 0.2s ease',
    },
};
