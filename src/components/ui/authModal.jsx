import React, { useState } from "react";
import { Eye, EyeOff, X } from "lucide-react";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { setCredentials } from "../../store/authSlice";
import { Link } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import api from "../../api/axios";

export default function AuthModal({ mode, onClose }) {
    const dispatch = useDispatch();
    const [type, setType] = useState(mode);
    const [formData, setFormData] = useState({ name: "", email: "", password: "" });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [isNotVerify, setIsNotVerify] = useState(false);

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

    const handleLogin = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setIsNotVerify(false);
        setErrors({});
        try {
            const res = await api.post("/no-auth/login", {
                email: formData.email,
                password: formData.password,
            });
            dispatch(setCredentials({ user: res.data.fullName, token: res.data.access_token }));
            toast.success("Đăng nhập thành công!");
            onClose();
        } catch (err) {
            // if (err.code === "ECONNABORTED") {
            //     toast.error("Kết nối quá lâu, vui lòng thử đăng nhập lại.");
            // }
            // else if (err.request && !err.response) {
            //     toast.error("Không thể kết nối đến máy chủ.");
            // }
            // else 
            if (err.response) {
                console.log(err.response);
                if (err.response.status === 401) {
                    toast.error("Email hoặc mật khẩu không đúng!");
                }
                else if (
                    err.response.data.message ===
                    "Email is not verified. Please verify your email." &&
                    err.response.status === 403
                ) {
                    setIsNotVerify(true);
                } else if (err.response.data.message ===
                    "Your account has been deleted." &&
                    err.response.status === 403) {
                    toast.error("Tài khoản của bạn đã bị xoá khỏi hệ thống.")
                } else {
                    toast.error("Đã xảy ra lỗi máy chủ (500).");
                }
            }
            // else {
            //     toast.error("Đã xảy ra lỗi không xác định.");
            // }
        } finally {
            setIsLoading(false);
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        setIsLoading(true);

        try {
            const res = await api.post("/no-auth/signup", {
                name: formData.name,
                email: formData.email,
                password: formData.password,
            });

            if (res.status === 201) {
                toast.success("Đăng ký thành công!");
                navigate("/verify", { state: { email: formData.email } });
            }
        } catch (err) {
            if (err.response) {
                if (
                    err.response.data.message ===
                    "Email is already exist!" &&
                    err.response.status === 400
                ) {
                    toast.error("Tạo tài khoản không thành công");
                    setErrors({ ...errors, email: "Email đã được sử dụng cho một tài khoản khác." })
                } else {
                    toast.error("Đã xảy ra lỗi máy chủ (500).");
                }
            }
        } finally {
            setIsLoading(false);
        }
    };


    return (
        <div style={styles.overlay} onClick={onClose}>
            <div style={styles.modalOverlay} onClick={() => setShowLoginModal(false)}>
                <div
                    style={styles.modalContent}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <X
                            size={16}
                            style={{ cursor: "pointer" }}
                            onClick={() => setShowLoginModal(false)}
                        />
                    </div>

                    <div style={styles.modalHeader}>
                        <h2>{type === "login" ? "Đăng nhập" : "Đăng ký"}</h2>
                        {type === "login" ? (
                            <p style={{ color: '#717182' }}>Đăng nhập vào tài khoản EcoMarket của bạn</p>
                        ) : (
                            <p style={{ color: '#717182' }}>Tạo tài khoản EcoMarket mới</p>
                        )}
                    </div>
                    {isLoading ? (
                        <div style={styles.loaderBox}>
                            <ClipLoader color="#000" size={60} />
                            {/* <p style={{ color: "#000", marginTop: 14, fontSize: 16 }}>
                                {type === "login" ? "Đăng nhập..." : "Đăng ký..."}
                            </p> */}
                        </div>
                    ) : (
                        <>
                            {type === "login" ? (
                                <form onSubmit={handleLogin} style={styles.form}>
                                    <label style={styles.label}>Email</label>
                                    <div style={styles.inputWrapper}>
                                        <input
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            type="email"
                                            placeholder="Email"
                                            style={styles.input}
                                        />
                                    </div>
                                    <label style={styles.label}>Mật khẩu</label>
                                    <div style={styles.inputWrapper}>
                                        <input
                                            value={formData.password}
                                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                            type={showPassword ? "text" : "password"}
                                            placeholder="Mật khẩu"
                                            style={styles.input}
                                        />
                                        <button type="button" style={{ border: 'none' }}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                setShowPassword(!showPassword);
                                            }}>
                                            {!showPassword ? (
                                                <Eye size={16} />
                                            ) : (
                                                <EyeOff size={16} />
                                            )}
                                        </button>
                                    </div>
                                    <div style={{ textAlign: "right" }}>
                                        <Link
                                            to="/forgot-password"
                                            style={{
                                                ...styles.linkSmall,
                                                display: "inline",
                                            }}
                                        >
                                            Quên mật khẩu?
                                        </Link>
                                    </div>
                                    <button disabled={isLoading} type="submit" style={styles.submitBtn}>
                                        Đăng nhập
                                    </button>

                                    {(errors.login || isNotVerify) &&
                                        <p style={{ color: "red", textAlign: "center", marginTop: "8px" }}>
                                            {isNotVerify ? (
                                                <>
                                                    Tài khoản của bạn chưa được xác minh.{" "}
                                                    <Link
                                                        to="/verify"
                                                        state={{ email: formData.email }}
                                                        style={{ color: "#007bff", textDecoration: "underline", cursor: "pointer" }}
                                                    >
                                                        Xác minh ngay
                                                    </Link>
                                                </>
                                            ) : (
                                                errors.login
                                            )}
                                        </p>
                                    }
                                    {/* <p style={styles.error}>{errors.login}</p>} */}
                                    <div style={styles.footer}>
                                        Chưa có tài khoản?{" "}
                                        <Link onClick={(e) => {
                                            e.preventDefault();
                                            setType('signup');
                                        }}
                                            style={{ color: "#007bff", textDecoration: "none" }}>
                                            Đăng ký ngay
                                        </Link>
                                    </div>
                                </form>
                            ) : (
                                <form onSubmit={handleRegister} style={styles.form}>
                                    <label style={styles.label}>Họ và tên</label>
                                    <div style={{ ...styles.inputWrapper, borderColor: errors.name && "red" }}>
                                        <input
                                            value={formData.name}
                                            onChange={(e) => {
                                                setFormData({ ...formData, name: e.target.value })
                                                if (errors.name) {
                                                    setErrors({ ...errors, name: "" });
                                                }
                                            }
                                            } type="text"
                                            placeholder="Họ và tên"
                                            style={styles.input} />
                                    </div>
                                    {errors.name && <p style={styles.error}>{errors.name}</p>}

                                    <label style={styles.label}>Email</label>
                                    <div style={{ ...styles.inputWrapper, borderColor: errors.email && "red" }}>
                                        <input
                                            value={formData.email}
                                            onChange={(e) => {
                                                setFormData({ ...formData, email: e.target.value })
                                                if (errors.name) {
                                                    setErrors({ ...errors, email: "" });
                                                }
                                            }
                                            } type="email"
                                            placeholder="Email"
                                            style={styles.input} />
                                    </div>
                                    {errors.email && <p style={styles.error}>{errors.email}</p>}

                                    <label style={styles.label}>Mật khẩu</label>
                                    <div style={{ ...styles.inputWrapper, borderColor: errors.password && "red" }}>
                                        <input
                                            value={formData.password}
                                            onChange={(e) => {
                                                setFormData({ ...formData, password: e.target.value })
                                                if (errors.name) {
                                                    setErrors({ ...errors, password: "" });
                                                }
                                            }
                                            }
                                            type={showPassword ? "text" : "password"}
                                            placeholder="Mật khẩu"
                                            style={styles.input} />
                                        <button type="button" style={{ border: 'none' }} onClick={(e) => {
                                            e.preventDefault();
                                            setShowPassword(!showPassword);
                                        }}>
                                            {!showPassword ? (
                                                <Eye size={16} />
                                            ) : (
                                                <EyeOff size={16} />
                                            )}
                                        </button>
                                    </div>
                                    {errors.password && <p style={styles.error}>{errors.password}</p>}

                                    <label style={styles.label}>Xác nhận mật khẩu</label>
                                    <div style={{ ...styles.inputWrapper, borderColor: errors.confirmPassword && "red" }}>
                                        <input
                                            value={formData.confirmPassword}
                                            onChange={(e) => {
                                                setFormData({ ...formData, confirmPassword: e.target.value })
                                                if (errors.name) {
                                                    setErrors({ ...errors, confirmPassword: "" });
                                                }
                                            }
                                            } type={showConfirmPassword ? "text" : "password"}
                                            placeholder="Xác nhận mật khẩu"
                                            style={styles.input} />
                                        <button type="button" style={{ border: 'none' }} onClick={(e) => {
                                            e.preventDefault();
                                            setShowConfirmPassword(!showConfirmPassword);
                                        }}>
                                            {!showConfirmPassword ? (
                                                <Eye size={16} />
                                            ) : (
                                                <EyeOff size={16} />
                                            )}
                                        </button>
                                    </div>
                                    {errors.confirmPassword && <p style={styles.error}>{errors.confirmPassword}</p>}

                                    <button type="submit" style={styles.submitBtn}>
                                        Đăng ký
                                    </button>
                                    <div style={styles.footer}>
                                        Đã có tài khoản?{" "}
                                        <Link onClick={(e) => {
                                            e.preventDefault();
                                            setType('login');
                                        }}
                                            style={{ color: "#007bff", textDecoration: "none" }}>
                                            Đăng nhập ngay
                                        </Link>
                                    </div>
                                </form>

                            )}
                        </>
                    )}

                </div>
            </div >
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
    modalOverlay: {
        position: "fixed",
        top: 0, left: 0, right: 0, bottom: 0,
        background: "rgba(0, 0, 0, 0.4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 999,
    },
    modalContent: {
        background: "#fff",
        borderRadius: 12,
        width: 400,
        padding: "24px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
        animation: "fadeIn 0.2s ease",
    },
    modalHeader: {
        alignItems: "center",
        textAlign: 'center',
        marginBottom: 30,
    },
    form: {
        display: "flex",
        flexDirection: "column",
        gap: 12
    },
    label: {
        fontSize: "14px",
        fontWeight: "600",
        marginBottom: "6px",
        display: "block",
    },
    inputWrapper: {
        display: "flex",
        alignItems: "center",
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "10px 12px",
        // marginBottom: "16px",
        backgroundColor: "#f3f3f5",
    },
    input: {
        border: "none",
        outline: "none",
        flex: 1,
        background: "transparent",
        fontSize: "14px",
    },
    submitBtn: {
        marginTop: 8,
        backgroundColor: "#0d0d0f",
        color: "#fff",
        padding: "10px 14px",
        borderRadius: 6,
        border: "none",
        fontWeight: 500,
        cursor: "pointer",
    },
    linkSmall: {
        fontSize: "13px",
        color: "#007bff",
        textDecoration: "none",
        marginBottom: "16px",
        textAlign: "right",
    },

    footer: {
        textAlign: "center",
        fontSize: "14px",
        marginTop: "24px",
    },
    error: {
        color: "red",
        fontSize: "13px",
        marginTop: "4px",
        marginBottom: "12px",
    },
};
