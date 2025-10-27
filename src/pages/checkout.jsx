import React, { useState } from "react";
import { ArrowLeft, CreditCard, MapPin, ShoppingCart } from "lucide-react";
import Header from "../components/ui/header";
import Footer from "../components/ui/footer";

export default function Checkout() {
    const [form, setForm] = useState({
        name: "Nguyễn Văn A",
        phone: "",
        address: "",
        city: "",
        district: "",
        ward: "",
        note: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const product = {
        name: "Xe máy điện",
        price: 35000000,
        quantity: 2,
        image: "https://via.placeholder.com/80x80?text=Xe+máy"
    };

    const subtotal = product.price * product.quantity;
    const shipping = 30000;
    const total = subtotal + shipping;
    const wallet = 10000000;
    const remaining = total - wallet;

    return (
        <>
            <Header />
            <div style={styles.page}>
                <div style={styles.container}>
                    <div style={styles.titleRow}>
                        <div>
                            <ArrowLeft size={18} style={{ marginRight: 8 }} />
                        </div>
                        <div style={styles.titleLeft}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                <ShoppingCart size={26} />
                                <span style={styles.pageTitle}>Thanh toán</span>
                            </div>
                            <span style={styles.subtitle}>Hoàn tất thông tin để đặt hàng</span>
                        </div>

                    </div>

                    <div style={styles.mainContent}>
                        <div style={styles.leftCol}>
                            <div style={styles.card}>
                                <div style={styles.cardTitle}>
                                    <MapPin size={18} style={{ marginRight: 8 }} />
                                    Thông tin giao hàng
                                </div>
                                <div style={styles.formGroupRow}>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Họ và tên *</label>
                                        <input
                                            name="name"
                                            value={form.name}
                                            onChange={handleChange}
                                            style={styles.input}
                                        />
                                    </div>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Số điện thoại *</label>
                                        <input
                                            name="phone"
                                            placeholder="Nhập số điện thoại"
                                            value={form.phone}
                                            onChange={handleChange}
                                            style={styles.input}
                                        />
                                    </div>
                                </div>

                                <div style={styles.formGroup}>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Địa chỉ chi tiết *</label>
                                        <input
                                            name="address"
                                            placeholder="Số nhà, tên đường..."
                                            value={form.address}
                                            onChange={handleChange}
                                            style={styles.input}
                                        />
                                    </div>

                                </div>

                                <div style={styles.formGroupRow}>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Tỉnh/Thành phố *</label>
                                        <select name="city" value={form.city} onChange={handleChange} style={styles.select}>
                                            <option>Chọn tỉnh/thành</option>
                                        </select>
                                    </div>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Quận/Huyện *</label>
                                        <select name="district" value={form.district} onChange={handleChange} style={styles.select}>
                                            <option>Chọn quận/huyện</option>
                                        </select>
                                    </div>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Phường/Xã *</label>
                                        <select name="ward" value={form.ward} onChange={handleChange} style={styles.select}>
                                            <option>Chọn phường/xã</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div style={styles.card}>
                                <div style={styles.cardTitle}>
                                    <CreditCard size={18} style={{ marginRight: 8 }} />
                                    Phương thức thanh toán
                                </div>

                                <div style={styles.paymentOptionActive}>
                                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                        <div style={styles.radioActive}></div>
                                        <div>
                                            <strong>Ví EcoMarket</strong>
                                            <p style={styles.paymentDesc}>Thanh toán nhanh chóng và an toàn</p>
                                        </div>
                                    </div>
                                    <div>
                                        <div style={styles.walletAmount}>Số dư: 10.000.000 ₫</div>
                                        <div style={styles.insufficient}>Không đủ số dư</div>
                                    </div>
                                </div>

                                <div style={styles.paymentOptionDisabled}>
                                    <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#9ca3af" }}>
                                        <div style={styles.radioDisabled}></div>
                                        <div>
                                            <strong>Thanh toán khi nhận hàng (COD)</strong>
                                            <p style={styles.paymentDesc}>Sắp ra mắt</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div style={styles.card}>
                                <div style={styles.cardTitle}>Ghi chú đơn hàng</div>
                                <textarea
                                    name="note"
                                    placeholder="Ghi chú cho người bán (tùy chọn)..."
                                    value={form.note}
                                    onChange={handleChange}
                                    style={styles.textarea}
                                />
                            </div>
                        </div>

                        <div style={styles.rightCol}>
                            <div style={styles.summaryCard}>
                                <div style={styles.summaryItem}>
                                    <img src={product.image} alt="product" style={styles.productImg} />
                                    <div>
                                        <div style={styles.productName}>{product.name}</div>
                                        <div style={styles.productPrice}>
                                            {product.quantity} x {product.price.toLocaleString()} ₫
                                        </div>
                                    </div>
                                </div>
                                <hr style={styles.divider} />
                                <div style={styles.summaryLine}>
                                    <span>Tạm tính:</span>
                                    <span>{subtotal.toLocaleString()} ₫</span>
                                </div>
                                {/* <div style={styles.summaryLine}>
                                    <span>Phí vận chuyển:</span>
                                    <span>{shipping.toLocaleString()} ₫</span>
                                </div> */}
                                <div style={styles.summaryTotal}>
                                    <span>Tổng cộng:</span>
                                    <strong>{total.toLocaleString()} ₫</strong>
                                </div>

                                <button style={styles.disabledBtn}>Đặt hàng = {total.toLocaleString()} ₫</button>

                                <div style={styles.warning}>
                                    Vui lòng nạp thêm <span style={{ color: "red", fontWeight: 600 }}>{remaining.toLocaleString()} ₫</span> để thanh toán
                                </div>

                                <button style={styles.topUpBtn}>Nạp tiền ngay</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}

const styles = {
    page: {
        backgroundColor: "#f9fafb",
        fontFamily: "Segoe UI, sans-serif",
        minHeight: "100vh",
        paddingBottom: 60,
    },
    container: {
        maxWidth: 1200,
        margin: "0 auto",
        padding: "32px 20px",
    },
    titleRow: {
        display: "flex",
        alignItems: "center",
        marginBottom: 24,
        gap: 10
    },
    titleLeft: {
        fontSize: 20,
        fontWeight: 600,
        marginBottom: 4,
    },
    pageTitle: {
        fontWeight: 600
    },
    subtitle: {
        color: "#6b7280",
        fontSize: 14
    },
    mainContent: {
        display: "flex",
        gap: 24,
        alignItems: "flex-start",
    },
    leftCol: {
        flex: 2,
        display: "flex",
        flexDirection: "column",
        ap: 20
    },
    rightCol: {
        flex: 1
    },
    card: {
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 20,
        boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
        border: "1px solid #e5e7eb",
    },
    cardTitle: {
        fontWeight: 600,
        fontSize: 16,
        display: "flex",
        alignItems: "center",
        marginBottom: 16,
    },
    formGroup: {
        marginBottom: 16
    },
    formGroupRow: {
        display: "flex",
        gap: 16,
        marginBottom: 16,
    },
    inputGroup: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        gap: 6
    },
    input: {
        padding: "10px 12px",
        borderRadius: 8,
        border: "1px solid #d1d5db",
        outline: "none",
        fontSize: 14,
    },
    select: {
        padding: "10px 12px",
        borderRadius: 8,
        border: "1px solid #d1d5db",
        fontSize: 14,
    },
    paymentOptionActive: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        border: "1px solid #2563eb",
        backgroundColor: "#eff6ff",
        borderRadius: 10,
        padding: "14px 16px",
        marginBottom: 12,
    },
    paymentOptionDisabled: {
        border: "1px solid #e5e7eb",
        borderRadius: 10,
        padding: "14px 16px",
        backgroundColor: "#f9fafb",
    },
    radioActive: {
        width: 16,
        height: 16,
        borderRadius: "50%",
        backgroundColor: "#2563eb",
    },
    radioDisabled: {
        width: 16,
        height: 16,
        borderRadius: "50%",
        border: "2px solid #d1d5db",
    },
    paymentDesc: {
        fontSize: 13,
        color: "#6b7280"
    },
    walletAmount: {
        fontSize: 14,
        fontWeight: 500
    },
    insufficient: {
        color: "red",
        fontSize: 13,
        textAlign: "right"
    },
    textarea: {
        width: "100%",
        minHeight: 80,
        borderRadius: 8,
        border: "1px solid #d1d5db",
        padding: 10,
        resize: "none",
        fontSize: 14,
    },
    summaryCard: {
        backgroundColor: "#fff",
        borderRadius: 12,
        border: "1px solid #e5e7eb",
        padding: 20,
        boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
    },
    summaryItem: {
        display: "flex",
        gap: 12,
        alignItems: "center",
        marginBottom: 12
    },
    productImg: {
        width: 60,
        height: 60,
        borderRadius: 8,
        objectFit: "cover"
    },
    productName: {
        fontWeight:
            500,
        fontSize: 15
    },
    productPrice: {
        color: "#6b7280",
        fontSize: 14
    },
    divider: {
        margin: "12px 0",
        borderColor: "#e5e7eb"
    },
    summaryLine: {
        display: "flex",
        justifyContent: "space-between",
        fontSize: 14,
        color: "#374151",
        marginBottom: 6,
    },
    summaryTotal: {
        display: "flex",
        justifyContent: "space-between",
        fontSize: 15,
        fontWeight: 600,
        margin: "12px 0 16px",
    },
    disabledBtn: {
        width: "100%",
        padding: "10px 0",
        backgroundColor: "#9ca3af",
        border: "none",
        borderRadius: 8,
        color: "#fff",
        cursor: "not-allowed",
        marginBottom: 10,
    },
    warning: {
        textAlign: "center",
        fontSize: 13,
        marginBottom: 8,
    },
    topUpBtn: {
        width: "100%",
        padding: "10px 0",
        backgroundColor: "#f3f4f6",
        border: "1px solid #d1d5db",
        borderRadius: 8,
        fontWeight: 500,
        cursor: "pointer",
    },
    label: {
        fontSize: "14px",
        fontWeight: "500",
        marginBottom: "6px",
        display: "block",
    },
};
