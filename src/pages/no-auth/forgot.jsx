import axios from "axios";
import { ArrowLeft, Eye, EyeOff, Leaf, Lock, Mail } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ClipLoader } from "react-spinners";

export default function ForgotPassword() {

    const [email, setEmail] = useState("");
    const [verifyCode, setVerifyCode] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [isCorrectEmail, setIsCorrectEmail] = useState(false);
    const [errors, setErrors] = useState({});
    const handleChange = (e) => {
        const value = e.target.value;
        if (/^\d{0,4}$/.test(value)) {
            setVerifyCode(value);
        }
    };

    const validatePassword = () => {
        const newErrors = {};
        if (!password) {
            newErrors.password = "Vui lòng nhập mật khẩu";
        } else if (password.length < 6) {
            newErrors.password = "Mật khẩu phải có ít nhất 6 ký tự";
        } else if (!/(?=.*[a-z])(?=.*[A-Z])/.test(password)) {
            newErrors.password = "Mật khẩu phải có cả chữ hoa và chữ thường";
        }

        if (!confirmPassword) {
            newErrors.confirmPassword = "Vui lòng nhập lại mật khẩu";
        } else if (password !== confirmPassword) {
            newErrors.confirmPassword = "Mật khẩu không khớp";
        }
        if (!verifyCode) {
            newErrors.token = "Vui lòng nhập mã xác minh"
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }

    const handleForgot = async () => {
        try {
            if (!email.trim()) {
                toast.error("Vui lòng nhập email")
                return;
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                toast.error("Email không hợp lệ")
                return;
            }
            setIsLoading(true);
            const res = await axios.post("http://localhost:8080/no-auth/forgot-password", {}, {
                params: { email }
            });
            if (res.status === 200) {
                setIsCorrectEmail(true);
            }
        } catch (err) {
            console.log(err)
            toast.error(err.response.data.message);
        } finally {
            setIsLoading(false);
        }
    }

    const handleResetPassword = async () => {
        if (!validatePassword()) return;
        try {
            setIsLoading(true);
            const res = await axios.post("http://localhost:8080/no-auth/reset-password", {
                email: email,
                newPassword: password,
                token: verifyCode
            });
            if (res.status === 200) {
                toast.success("Đặt lại mật khẩu thành công");
                navigate("/login");
            }
        } catch (err) {
            toast.error(err.response.data.message);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div style={styles.container}>
            <div style={styles.logo}>
                <Leaf size={28} color="#ffffffff" />
            </div>
            <h2 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "8px" }}>
                Quên mật khẩu?
            </h2>
            <p style={{ color: "#555", fontSize: "16px", marginBottom: "32px" }}>
                Nhập email để tiến hành đặt lại mật khẩu
            </p>
            <div style={styles.card}>
                <p style={styles.heading}>Khôi phục mật khẩu</p>
                {!isCorrectEmail ? (
                    <>
                        <p style={styles.text}>Chúng tôi sẽ gửi hướng dẫn đặt lại mật khẩu đến email của bạn</p>
                        <p style={styles.label}>Email</p>
                        <div style={styles.inputWrapper}>
                            <Mail size={16} />
                            <input style={styles.input}
                                placeholder="your.email@gmail.com"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)} />
                        </div>
                        <button disabled={isLoading} onClick={() => handleForgot()} style={styles.button}>
                            {isLoading ? (
                                <ClipLoader color="#ffffffff" size={13} loading={isLoading} />
                            ) :
                                "Gửi mã xác nhận"
                            }
                        </button>
                    </>
                ) : (
                    <>
                        <p style={styles.text}>Hãy nhập mã xác minh được gửi trong email để đặt lại mật khẩu của bạn</p>

                        <p style={styles.label}>Mật khẩu mới</p>
                        <div style={styles.inputWrapper}>
                            <Lock size={16} />
                            <input value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                type={showPassword ? "text" : "password"}
                                style={styles.input} />
                            <button onClick={() => setShowPassword(!showPassword)} style={{ backgroundColor: "transparent", border: 'none' }}>
                                {!showPassword ? (<Eye size={16} />) : (<EyeOff size={16} />)}
                            </button>
                        </div>
                        {errors.password && <p style={styles.error}>{errors.password}</p>}
                        <p style={styles.label}>Nhập lại mật khẩu mới</p>
                        <div style={styles.inputWrapper}>
                            <Lock size={16} />
                            <input value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="••••••••"
                                type={showConfirmPassword ? "text" : "password"}
                                style={styles.input} />
                            <button onClick={() => setShowConfirmPassword(!showConfirmPassword)} style={{ backgroundColor: "transparent", border: 'none' }}>
                                {!showConfirmPassword ? (<Eye size={16} />) : (<EyeOff size={16} />)}
                            </button>
                        </div>
                        {errors.confirmPassword && <p style={styles.error}>{errors.confirmPassword}</p>}
                        <p style={styles.label}>Mã xác minh</p>
                        <div style={styles.inputWrapper}>
                            <input
                                type="text"
                                inputMode="numeric"
                                pattern="[0-9]*"
                                placeholder="1234"
                                value={verifyCode}
                                onChange={handleChange}
                                style={styles.input}
                            />
                        </div>
                        {errors.token && <p style={styles.error}>{errors.token}</p>}
                        <button disabled={isLoading} onClick={() => handleResetPassword()} style={styles.button}>
                            {isLoading ? (
                                <ClipLoader color="#ffffffff" size={13} loading={isLoading} />
                            ) :
                                "Đặt lại mật khẩu"
                            }</button>
                    </>
                )}

                <button onClick={(e) => navigate("/login")} style={styles.subButton}><ArrowLeft size={16} /> Quay lại đăng nhập</button>
            </div>
        </div>
    )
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
        // textAlign: "center",
    },
    text: {
        fontSize: "14px",
        color: "#666",
        marginBottom: "24px",
        // textAlign: "center",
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

    subButton: {
        width: "100%",
        display: 'flex',
        gap: 10,
        backgroundColor: "#ffffffff",
        color: "#111",
        border: "none",
        borderRadius: "8px",
        padding: "12px",
        fontSize: "15px",
        fontWeight: "500",
        cursor: "pointer",
        marginTop: "8px",
        transition: "background-color 0.3s",
        alignItems: 'center',
        justifyContent: 'center'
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
    error: {
        color: "red",
        fontSize: "13px",
        marginTop: "4px",
        marginBottom: "12px",
    },
};