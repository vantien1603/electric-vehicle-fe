export default function Footer() {

    return (
        <>
            <footer style={styles.footer}>
                <div style={styles.footerColumn}>
                    <h4 style={{fontSize:16, fontWeight:700}}>EcoMarket</h4>
                    <p style={styles.text}>
                        Nền tảng mua bán xe máy điện và phụ kiện cũ hàng đầu Việt Nam.
                    </p>
                </div>
                <div style={styles.footerColumn}>
                    <h4 style={{fontSize:16, fontWeight:700}}>Sản phẩm</h4>
                    <p style={styles.text}>Xe máy điện</p>
                    <p style={styles.text}>Pin xe máy điện</p>
                    <p style={styles.text}>Phụ kiện</p>
                </div>
                <div style={styles.footerColumn}>
                    <h4 style={{fontSize:16, fontWeight:700}}>Hỗ trợ</h4>
                    <p style={styles.text}>Liên hệ</p>
                    <p style={styles.text}>Hướng dẫn</p>
                    <p style={styles.text}>Chính sách</p>
                </div>
                <div style={styles.footerColumn}>
                    <h4 style={{fontSize:16, fontWeight:700}}>Theo dõi</h4>
                    <p style={styles.text}>Facebook</p>
                    <p style={styles.text}>Instagram</p>
                    <p style={styles.text}>YouTube</p>
                </div>
            </footer>
            <div style={styles.copyRight}>
                © 2024 EcoMarket. Tất cả quyền được bảo lưu.
            </div>
        </>

    )
}

const styles = {
    footer: {
        display: "flex",
        flexDirection: 'row',
        justifyContent: 'space-around',
        // gridTemplateColumns: "repeat(4, 1fr)",
        // padding: "30px 80px",
        backgroundColor: "#ECECF0",
        borderTop: "1px solid #eee",
        fontSize:14
    },
    footerColumn: {
        flexDirection: "column",

    },
    copyRight: {
        textAlign: "center",
        fontSize: 13,
        padding: 10,
        color: "#888",
        borderTop: "1px solid #eee",
    },
    text: {
        color: '#717182'
    }
}