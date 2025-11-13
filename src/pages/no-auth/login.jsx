import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setCredentials } from "../../store/authSlice";
import { Mail, Lock, Leaf } from 'lucide-react';
import { toast } from "sonner";
import { ClipLoader } from "react-spinners";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isNotVerify, setIsNotVerify] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true)
    setIsNotVerify(false);
    setError("");
    try {
      const res = await axios.post("http://localhost:8080/no-auth/login", { email, password }, { withCredentials: true });
      dispatch(setCredentials({ token: res.data.access_token, refresh: res.data.refresh_token }));
      toast.success("Đăng nhập thành công")
      navigate("/");
    } catch (err) {
      // if (err.code === "ECONNABORTED") {
      //   toast.error("Kết nối quá lâu, vui lòng thử đăng nhập lại.");
      // }
      // else if (err.request && !err.response) {
      //   toast.error("Không thể kết nối đến máy chủ.");
      // }
      // else if (err.response) {
      //   if (
      //     err.response.data.message ===
      //     "Email is not verified. Please verify your email." &&
      //     err.response.status === 403
      //   ) {
      //     setIsNotVerify(true);
      //   } else if (err.response.data.message ===
      //     "Your account has been deleted." &&
      //     err.response.status === 403) {
      //     toast.error("Tài khoản của bạn đã bị xoá khỏi hệ thống.")
      //   } else if (err.response.status === 401) {
      //     setError("Email hoặc mật khẩu không đúng!");
      //   } else {
      //     toast.error("Đã xảy ra lỗi máy chủ (500).");
      //   }
      // }
      // else {
      //   toast.error("Đã xảy ra lỗi không xác định.");
      // }



      if (err.response) {
        if (
          err.response.data.message ===
          "Email is not verified. Please verify your email." &&
          err.response.status === 403
        ) {
          setIsNotVerify(true);
          console.log("asdasd")
        } else if (err.response.data.message ===
          "Your account has been deleted." &&
          err.response.status === 403) {
          toast.error("Tài khoản của bạn đã bị xoá khỏi hệ thống.")
        } else if (err.response.status === 401) {
          setError("Email hoặc mật khẩu không đúng!");
        } else {
          toast.error("Đã xảy ra lỗi máy chủ (500).");
        }
      }
    } finally {
      setIsLoading(false);
    }
  };



  return (
    <div style={styles.container}>
      <div style={styles.logo}>
        <Leaf size={28} color="#ffffffff" />
      </div>
      <h2 style={styles.title}>Đăng nhập vào EcoMarket</h2>
      <p style={styles.subtitle}>Mua bán xe máy điện và pin cũ thân thiện môi trường</p>

      <form style={styles.card} onSubmit={handleLogin}>
        <h3 style={styles.heading}>Chào mừng trở lại</h3>
        <p style={styles.text}>Nhập thông tin để đăng nhập vào tài khoản của bạn</p>

        <label style={styles.label}>Email</label>
        <div style={styles.inputWrapper}>
          <Mail size={16} style={{ marginRight: 5 }} />
          <input
            type="email"
            placeholder="your.email@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
            required
          />
        </div>

        <label style={styles.label}>Mật khẩu</label>
        <div style={styles.inputWrapper}>
          <Lock size={16} style={{ marginRight: 5 }} />
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            required
          />
        </div>

        <Link to="/forgot-password" style={styles.linkSmall}>Quên mật khẩu?</Link>

        <button disabled={isLoading} type="submit" style={styles.button}>{isLoading ? "Đang đăng nhập..." : "Đăng nhập"}</button>

        {(error || isNotVerify) && (
          <p style={{ color: "red", textAlign: "center", marginTop: "8px" }}>
            {isNotVerify ? (
              <>
                Tài khoản của bạn chưa được xác minh.{" "}
                <Link
                  to="/verify"
                  state={{ email: email }}
                  style={{ color: "#007bff", textDecoration: "underline", cursor: "pointer" }}
                >
                  Xác minh ngay
                </Link>
              </>
            ) : (
              error
            )}
          </p>
        )}
        <div style={styles.footer}>
          Chưa có tài khoản?{" "}
          <Link to="/register" style={{ color: "#007bff", textDecoration: "none" }}>
            Đăng ký ngay
          </Link>
        </div>

        <div style={styles.back}>
          ← <Link to="/" style={{ color: "#555", textDecoration: "none" }}>Quay lại trang chủ</Link>
        </div>
      </form>

      {isLoading && (
        <div style={styles.overlay}>
          <div style={styles.loaderBox}>
            <ClipLoader color="#ffffff" size={60} />
            <p style={{ color: "#fff", marginTop: 14, fontSize: 16 }}>
              Đang đăng nhập...
            </p>
          </div>
        </div>
      )}
    </div >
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
  title: {
    fontSize: "20px",
    fontWeight: "600",
    marginBottom: "4px",
  },
  subtitle: {
    color: "#555",
    fontSize: "14px",
    marginBottom: "32px",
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
  },
  text: {
    fontSize: "14px",
    color: "#666",
    marginBottom: "24px",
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
    marginBottom: "16px",
    backgroundColor: "#fafafa",
  },
  input: {
    border: "none",
    outline: "none",
    flex: 1,
    background: "transparent",
    fontSize: "14px",
  },
  linkSmall: {
    fontSize: "13px",
    color: "#007bff",
    textDecoration: "none",
    float: "right",
    marginBottom: "16px",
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
    marginTop: "4px",
    transition: "0.3s",
  },
  demoBox: {
    marginTop: "24px",
    backgroundColor: "#f8f8f8",
    borderRadius: "8px",
    padding: "12px",
    fontSize: "13px",
    color: "#555",
  },
  footer: {
    textAlign: "center",
    fontSize: "14px",
    marginTop: "24px",
  },
  back: {
    textAlign: "center",
    fontSize: "14px",
    marginTop: "16px",
    color: "#555",
  },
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