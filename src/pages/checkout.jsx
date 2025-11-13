import React, { useEffect, useState } from "react";
import { ArrowLeft, CreditCard, MapPin, ShoppingCart } from "lucide-react";
import Header from "../components/ui/header";
import Footer from "../components/ui/footer";
import axios from "axios";
import { useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { STATUS_MAP } from "../constants/mapping";
import { toast } from "sonner";
import api from "../api/axios";

export default function Checkout() {
    const { user } = useSelector((state) => state.auth);
    const [form, setForm] = useState({
        name: user.fullName,
        phone: "",
        address: "",
        city: "",
        district: "",
        ward: "",
        note: ""
    });
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [cities, setCities] = useState([]);
    const [districts, setDistricts] = useState([]);
    const [wards, setWards] = useState([]);
    const { balance } = useSelector((state) => state.wallet);
    const navigate = useNavigate();
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: false });
    };



    useEffect(() => {
        axios.get("https://provinces.open-api.vn/api/p/").then(res => setCities(res.data));
    }, []);

    const handleChangeAddress = async (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: selectedName }));
        setErrors(prev => ({ ...prev, [name]: false }));
        const selectedOption = e.target.options[e.target.selectedIndex];
        const selectedName = selectedOption.getAttribute("data-name");

        if (name === "city") {
            const res = await axios.get(`https://provinces.open-api.vn/api/p/${value}?depth=2`);
            setDistricts(res.data.districts);
            setWards([]);
        }

        if (name === "district") {
            const res = await axios.get(`https://provinces.open-api.vn/api/d/${value}?depth=2`);
            setWards(res.data.wards);
        }
    };

    const { state } = useLocation();
    const product = state?.product;
    console.log("aqe", product);

    const handleSubmit = async () => {
        let hasError = false;
        const newErrors = {
            name: false,
            phone: false,
            address: false,
            city: false,
            district: false,
            ward: false,
        };

        if (!form.name.trim()) {
            newErrors.name = true;
            hasError = true;
        }
        if (!form.phone.trim() || (!/^(0|\+84)\d{9}$/.test(form.phone.trim()))) {
            newErrors.phone = true;
            hasError = true;
        }
        if (!form.address.trim()) {
            newErrors.address = true;
            hasError = true;
        }
        if (!form.city.trim()) {
            newErrors.city = true;
            hasError = true;
        }
        if (!form.district.trim()) {
            newErrors.district = true;
            hasError = true;
        }
        if (!form.ward.trim()) {
            newErrors.ward = true;
            hasError = true;
        }

        setErrors(newErrors);

        if (hasError) {
            toast.error("Vui lòng điền đầy đủ thông tin nhận hàng.")
            return;
        }
        setIsLoading(true);
        try {
            const formData = {
                buyerId: Number(user.userId),
                sellerId: Number(product.user.id),
                newsId: Number(product.id),
                price: Number(product.price) || 0,
                commissionFee: Number((0.05 * product.price).toFixed(2)),
                netAmount: Number((product.price * 1.05).toFixed(2)),
                recipientName: form.name.trim(),
                recipientPhone: form.phone.trim(),
                address: form.address.trim(),
                ward: form.ward.trim(),
                district: form.district.trim(),
                city: form.city.trim(),
                note: form.note?.trim() || ""
            }

            console.log(formData)
            await api.post(`/api/v1/transaction`, formData);
            toast.success("Đặt hàng thành công!");
            navigate("/histories");
        } catch (err) {
            if (err.response.data.message ===
                "News is no longer available" &&
                err.response.status === 400) {
                toast.error("Bài đăng không còn hoặc đã được bán.");
                navigate("/")
            } else if (err.response.data.message === "Insufficient balance, please top up.") {
                toast.error("Số dư ví không đủ, vui lòng nạp thêm tiền vào ví.");
            }
        } finally {
            setIsLoading(false);
        }
    }


    return (
        <>
            <Header />
            <div style={styles.page}>
                <div style={styles.container}>
                    <div style={styles.titleRow}>
                        <div>
                            <ArrowLeft onClick={() => navigate(-1)} size={18} style={{ marginRight: 8, cursor: 'pointer' }} />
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
                                            style={{
                                                ...styles.input,
                                                ...(errors.name ? { borderColor: "red" } : {}),
                                            }}
                                        />
                                    </div>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Số điện thoại *</label>
                                        <input
                                            name="phone"
                                            placeholder="Nhập số điện thoại"
                                            value={form.phone}
                                            onChange={handleChange}
                                            style={{
                                                ...styles.input,
                                                ...(errors.phone ? { borderColor: "red" } : {}),
                                            }}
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
                                            style={{
                                                ...styles.input,
                                                ...(errors.address ? { borderColor: "red" } : {}),
                                            }}
                                        />
                                    </div>

                                </div>

                                <div style={styles.formGroupRow}>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Tỉnh/Thành phố *</label>
                                        <select name="city" value={form.city} onChange={handleChangeAddress} style={{
                                            ...styles.select,
                                            ...(errors.city ? { borderColor: "red" } : {}),
                                        }}>
                                            <option>Chọn tỉnh/thành</option>
                                            {cities.map(c => (
                                                <option key={c.code} data-name={c.name} value={c.code}>{c.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Quận/Huyện *</label>
                                        <select name="district" value={form.code} onChange={handleChangeAddress} style={{
                                            ...styles.select,
                                            ...(errors.district ? { borderColor: "red" } : {}),
                                        }}>
                                            <option>Chọn quận/huyện</option>
                                            {districts.map(c => (
                                                <option key={c.code} data-name={c.name} value={c.code}>{c.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div style={styles.inputGroup}>
                                        <label style={styles.label}>Phường/Xã *</label>
                                        <select name="ward" value={form.ward} onChange={handleChangeAddress} style={{
                                            ...styles.select,
                                            ...(errors.ward ? { borderColor: "red" } : {}),
                                        }}>
                                            <option>Chọn phường/xã</option>
                                            {wards.map(c => (
                                                <option key={c.code} data-name={c.name} value={c.code}>{c.name}</option>
                                            ))}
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
                                        <div style={styles.walletAmount}>Số dư: {balance.toLocaleString()} ₫</div>
                                        {balance < product.price && (
                                            <div style={styles.insufficient}>Không đủ số dư</div>
                                        )}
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
                                    <img src={product.imageUrls[0]} alt="product" style={styles.productImg} />
                                    <div>
                                        <div style={styles.productName}>{product.vehicleBrand} {product.vehicleModel} - {STATUS_MAP[product.vehicleStatus]}</div>
                                        <div style={styles.productPrice}>
                                            {product.price.toLocaleString()} ₫
                                        </div>
                                    </div>
                                </div>
                                <hr style={styles.divider} />
                                <div style={styles.summaryLine}>
                                    <span>Tạm tính:</span>
                                    <span>{product.price.toLocaleString()} ₫</span>
                                </div>
                                <div style={styles.summaryLine}>
                                    <span>Phí dịch vụ:</span>
                                    <span>{(0.05 * product.price).toLocaleString()} ₫</span>
                                </div>
                                <div style={styles.summaryTotal}>
                                    <span>Tổng cộng:</span>
                                    <strong>{(product.price + 0.05 * product.price).toLocaleString()} ₫</strong>
                                </div>
                                <button onClick={() => handleSubmit()} disabled={product.price > balance} style={product.price > balance ? styles.disabledBtn : styles.enableBtn}>Đặt hàng = {(product.price + 0.01 * product.price).toLocaleString()} ₫</button>
                                <div style={styles.warning}>
                                    Vui lòng nạp thêm <span style={{ color: "red", fontWeight: 600 }}>{((product.price + 0.05 * product.price) - balance).toLocaleString()} ₫</span> để thanh toán
                                </div>
                                <button onClick={() => navigate("/wallet")} style={styles.topUpBtn}>Nạp tiền ngay</button>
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
    enableBtn: {
        width: "100%",
        padding: "10px 0",
        backgroundColor: "#2563eb",
        border: "none",
        borderRadius: 8,
        color: "#fff",
        cursor: "pointer",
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
