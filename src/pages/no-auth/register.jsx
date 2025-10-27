import { useState } from "react";
import { Eye, EyeOff, Leaf, Mail, Lock, User } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";

export default function Register() {


    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Vui lòng nhập họ tên";
        } else if (formData.name.trim().length < 2) {
            newErrors.name = "Họ tên phải có ít nhất 2 ký tự";
        }

        if (!formData.email) {
            newErrors.email = "Vui lòng nhập email";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Email không hợp lệ";
        }

        if (!formData.password) {
            newErrors.password = "Vui lòng nhập mật khẩu";
        } else if (formData.password.length < 6) {
            newErrors.password = "Mật khẩu phải có ít nhất 6 ký tự";
        } else if (!/(?=.*[a-z])(?=.*[A-Z])/.test(formData.password)) {
            newErrors.password = "Mật khẩu phải có cả chữ hoa và chữ thường";
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword = "Vui lòng nhập lại mật khẩu";
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = "Mật khẩu không khớp";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        setIsLoading(true);

        try {
            const res = await axios.post("http://localhost:8080/no-auth/signup", {
                name: formData.name,
                email: formData.email,
                password: formData.password,
            });

            if (res.status === 201) {
                toast.success("Đăng ký thành công!");
                navigate("/verify", { state: { email: formData.email } });
            }
        } catch (err) {
            toast.error("Email đã được sử dụng hoặc có lỗi xảy ra!");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.logo}>
                <Leaf size={28} color="#ffffffff" />
            </div>
            <h2 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "8px" }}>
                Tạo tài khoản EcoMarket
            </h2>
            <p style={{ color: "#555", fontSize: "14px", marginBottom: "32px" }}>
                Mua bán xe máy điện và pin cũ thân thiện môi trường
            </p>

            <form style={styles.card} onSubmit={handleRegister}>
                <h3 style={styles.heading}>Đăng ký tài khoản</h3>
                <p style={styles.text}>Nhập thông tin của bạn để tạo tài khoản mới</p>

                <label style={styles.label}>Họ và tên</label>
                <div style={{ ...styles.inputWrapper, borderColor: errors.name && "red" }}>
                    <User size={16} color="#888" />
                    <input
                        type="text"
                        placeholder="Nguyễn Văn A"
                        value={formData.name}
                        onChange={(e) => {
                            setFormData({ ...formData, name: e.target.value })
                            if (errors.name) {
                                setErrors({ ...errors, name: "" });
                            }
                        }
                        }
                        style={styles.input}
                    />
                </div>
                {errors.name && <p style={styles.error}>{errors.name}</p>}

                <label style={styles.label}>Email</label>
                <div style={{ ...styles.inputWrapper, borderColor: errors.email && "red" }}>
                    <Mail size={16} color="#888" />
                    <input
                        type="email"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={(e) => {
                            setFormData({ ...formData, email: e.target.value })
                            if (errors.name) {
                                setErrors({ ...errors, email: "" });
                            }
                        }
                        }
                        style={styles.input}
                    />
                </div>
                {errors.email && <p style={styles.error}>{errors.email}</p>}

                <label style={styles.label}>Mật khẩu</label>
                <div style={{ ...styles.inputWrapper, borderColor: errors.password && "red" }}>
                    <Lock size={16} color="#888" />
                    <input
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={(e) => {
                            setFormData({ ...formData, password: e.target.value })
                            if (errors.name) {
                                setErrors({ ...errors, password: "" });
                            }
                        }
                        }

                        style={styles.input}
                    />
                    <button
                        type="button"
                        style={styles.toggleBtn}
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                </div>
                {errors.password && <p style={styles.error}>{errors.password}</p>}

                <label style={styles.label}>Xác nhận mật khẩu</label>
                <div style={{ ...styles.inputWrapper, borderColor: errors.confirmPassword && "red" }}>
                    <Lock size={16} color="#888" />
                    <input
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="••••••••"
                        value={formData.confirmPassword}
                        onChange={(e) => {
                            setFormData({ ...formData, confirmPassword: e.target.value })
                            if (errors.name) {
                                setErrors({ ...errors, confirmPassword: "" });
                            }
                        }
                        }
                        style={styles.input}
                    />
                    <button
                        type="button"
                        style={styles.toggleBtn}
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                        {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                </div>
                {errors.confirmPassword && (
                    <p style={styles.error}>{errors.confirmPassword}</p>
                )}

                <button type="submit" style={styles.button} disabled={isLoading}>
                    {isLoading ? "Đang tạo tài khoản..." : "Tạo tài khoản"}
                </button>

                <div style={styles.footer}>
                    Đã có tài khoản?{" "}
                    <Link
                        to="/login"
                        style={{ color: "#007bff", textDecoration: "none" }}
                    >
                        Đăng nhập ngay
                    </Link>
                </div>
            </form>
        </div>
    );
}
const styles = {
    container: {
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Segoe UI, sans-serif",
        color: "#111",
        padding: "40px 0",
    },
    card: {
        width: "380px",
        backgroundColor: "#fff",
        borderRadius: "16px",
        padding: "32px",
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
    },
    heading: {
        fontSize: "18px",
        fontWeight: "600",
        marginBottom: "4px",
        textAlign: "center",
    },
    text: {
        fontSize: "14px",
        color: "#666",
        marginBottom: "24px",
        textAlign: "center",
    },
    label: {
        fontSize: "14px",
        fontWeight: "500",
        marginBottom: "6px",
        display: "block",
    },
    inputWrapper: {
        display: "flex",
        alignItems: "center",
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "10px 12px",
        backgroundColor: "#fafafa",
        marginBottom: "16px",
    },
    input: {
        border: "none",
        outline: "none",
        flex: 1,
        background: "transparent",
        fontSize: "14px",
        marginLeft: "8px",
    },
    button: {
        width: "100%",
        backgroundColor: "#111",
        color: "#fff",
        border: "none",
        borderRadius: "8px",
        padding: "12px",
        fontSize: "15px",
        fontWeight: "500",
        cursor: "pointer",
        marginTop: "8px",
        transition: "background-color 0.3s",
    },
    error: {
        color: "red",
        fontSize: "13px",
        marginTop: "4px",
        marginBottom: "12px",
    },
    footer: {
        textAlign: "center",
        fontSize: "14px",
        marginTop: "20px",
    },
    toggleBtn: {
        border: "none",
        background: "transparent",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        padding: "0 4px",
    },
    logo: {
        width: "60px",
        height: "60px",
        borderRadius: "50%",
        backgroundColor: "#111",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "28px",
        marginBottom: "16px",
    },
};