import { useState } from "react";

export default function RejectModal({ news, onClose, onSubmit }) {
  const [reason, setReason] = useState("");
  const handleSubmit = () => {
    onSubmit(reason);
    onClose();
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <p style={{ fontSize: 16, fontWeight: 600 }}>Từ chối tin đăng</p>
        <p style={{ fontSize: 14, color: "#666" }}>Từ chối tin đăng này và ghi rõ lý do</p>
        <p style={{ fontSize: 14, fontWeight: 600, marginTop: 10 }}>{news.title}</p>
        <p style={{ fontSize: 14, color: "#666" }}>Đăng bởi: {news.user.name}</p>
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Lý do từ chối: Thông tin không đầy đủ..."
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
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#aa0000ff"}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = styles.rejectButton.background}
            onClick={handleSubmit}
            style={styles.rejectButton}
          >
            Từ chối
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
  rejectButton: {
    background: "#fc1414ff",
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
