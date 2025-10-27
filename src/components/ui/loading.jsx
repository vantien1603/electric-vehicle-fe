import { ClipLoader } from "react-spinners";

export default function Loading({ onLoading }) {
    if (!onLoading) return null;

    return (
        <div style={styles.overlay}>
            <div style={styles.loaderBox}>
                <ClipLoader color="#ffffff" size={60} />
                {/* <p style={{ color: "#fff", marginTop: 14, fontSize: 16 }}>Đang tải...</p> */}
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
    loaderBox: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
    },
};
