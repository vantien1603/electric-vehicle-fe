import { useState } from "react";

export default function ApproveModal({ news, onClose, onSubmit }) {
    const [note, setNote] = useState("");
    const handleSubmit = () => {
        onSubmit(note);
        onClose();
    };

    return (
        <div style={styles.overlay}>
            <div style={styles.modal}>
                <p style={{ fontSize: 16, fontWeight: 600 }}>Phê duyệt tin đăng</p>
                <p style={{ fontSize: 14, color: "#666" }}>Xác nhận phê duyệt tin đăng này để hiển thị công khai</p>
                <p style={{ fontSize: 14, fontWeight: 600, marginTop: 10 }}>{news.title}</p>
                <p style={{ fontSize: 14, color: "#666" }}>Đăng bởi: {news.user.name}</p>
                <p style={{ fontSize: 14, fontWeight: 600, marginTop: 10 }}>Ghi chú (tuỳ chọn)</p>
                <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Tin đăng đã được phê duyệt..."
                    style={styles.textarea}
                />
                <div style={styles.actions}>
                    <button
                        onMouseEnter={(e) => e.currentTarget.style.background = "#f0f0f0"}
                        onMouseLeave={(e) => e.currentTarget.style.background = "none"}
                        variant="outline"
                        onClick={onClose}
                        style={styles.cancelButton}>Hủy</button>
                    <button
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#017901ff"}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = styles.approvalButton.background}
                        onClick={handleSubmit}
                        style={styles.approvalButton}>
                        Phê duyệt
                    </button>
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
        padding: 24,
        width: 600,
    },
    textarea: {
        width: "100%",
        marginTop: 10,
        border: "1px solid #ccc",
        borderRadius: 8,
        padding: 10,
        height: 80,
    },
    actions: {
        marginTop: 20,
        display: "flex",
        justifyContent: "flex-end",
        gap: 10,
    },
    approvalButton: {
        background: "#16a34a",
        borderRadius: 8,
        color: 'white',
        padding: '8px 12px',
        border: 'none',
        cursor: 'pointer'
    },
    cancelButton: {
        background: 'none',
        borderRadius: 8,
        color: 'black',
        padding: '8px 12px',
        border: '1px solid #eee',
        cursor: 'pointer'
    }
};
