import axios from "axios";
import { Leaf, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";


export default function Verify() {

    const location = useLocation();
    const email = location.state?.email || "";
    const [verifyCode, setVerifyCode] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const [seconds, setSeconds] = useState(60);
    const [canResend, setCanResend] = useState(false);

    useEffect(() => {
        if (seconds > 0) {
            const timer = setTimeout(() => setSeconds(seconds - 1), 1000);
            return () => clearTimeout(timer);
        } else {
            setCanResend(true);
        }
    }, [seconds]);


    const handleChange = (e) => {
        const value = e.target.value;
        if (/^\d{0,4}$/.test(value)) {
            setVerifyCode(value);
        }
    };

    const handleResend = async () => {
        if (!canResend) return;
        try {
            const res = await axios.post(
                "http://localhost:8080/no-auth/resend",
                {},
                { params: { email } }
            );

            if (res.status === 200) {
                toast.success("Gửi lại mã xác minh thành công")
            }
        } catch (err) {
            toast.error(res.response.data.message);
        } finally {
            setCanResend(false);
            setSeconds(60);
        }

    }

    const handleVerify = async () => {
        setIsLoading(true);
        try {
            const res = await axios.post("http://localhost:8080/no-auth/verify", {
                email: email,
                verificationCode: verifyCode
            });
            if (res.status === 200) {
                toast.success("Xác minh thành công, vui lòng đăng nhập lại.");
                navigate("/login");
            }
        } catch (err) {
            toast.error(err.response.data.message)
        } finally {
            setIsLoading(false);
        }
    }
    return (
        <div style={styles.container}>
            {/* <div style={styles.logo}>
                <Leaf size={28} color="#00ff55" />
            </div>


            <h2 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "8px" }}>
                Xác minh email
            </h2>
            <p style={{ color: "#555", fontSize: "14px", marginBottom: "32px" }}>
                Vui lòng kiểm tra hộp thư của bạn
            </p> */}
            <div style={styles.card}>
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}
                >
                    <div
                        style={{
                            width: '60px',
                            height: '60px',
                            borderRadius: '50%',
                            backgroundColor: '#bebebeff',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                        }}
                    >
                        <Mail size={30} />
                    </div>
                    <h3 style={styles.heading}>Kiểm tra email của bạn</h3>
                    <p style={styles.text}>Chúng tôi đã gửi một email xác minh đến</p>
                    <div style={{ textAlign: 'center' }}>
                        <span style={{ backgroundColor: '#bebebeff', padding: 5, borderRadius: 6, }}>
                            {email}
                        </span>
                    </div>
                </div>


                <p style={styles.text}>Vui lòng kiểm tra hộp thư đến (và cả thư spam) để tìm email từ EcoMarket</p>
                <p style={styles.text}>Mã xác minh sẽ hết hạn sau 15 phút</p>
                <div style={{ textAlign: 'center' }}>
                    <input
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        placeholder="Mã xác minh"
                        style={styles.input}
                        value={verifyCode}
                        onChange={handleChange}
                    />
                </div>
                <button onClick={handleVerify} style={styles.button}>Xác minh</button>
                <button onClick={handleResend} disabled={!canResend} style={styles.subButton}>{canResend ? "Gửi lại mã xác minh" : `Gửi lại sau ${seconds}s`}
                </button>

            </div>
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
    heading: {
        fontSize: "18px",
        fontWeight: "600",
        marginBottom: "4px",
        textAlign: "center",
    },
    card: {
        width: "380px",
        backgroundColor: "#fff",
        borderRadius: "16px",
        padding: "32px",
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
    },
    input: {
        border: "1px solid #ddd",
        borderRadius: "8px",
        backgroundColor: "#fafafa",
        fontSize: "14px",
        padding: "10px 12px",
        alignItems: "center",
        textAlign: 'center',
        marginBottom: 20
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
    text: {
        fontSize: "14px",
        color: "#666",
        marginBottom: "24px",
    },
    subButton: {
        width: "100%",
        backgroundColor: "#ffffffff",
        color: "#111",
        border: "1px solid #222",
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