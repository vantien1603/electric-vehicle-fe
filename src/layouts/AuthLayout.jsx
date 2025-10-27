import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  const styles = {
    container: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#f3f4f6", 
      fontFamily: "Segoe UI, sans-serif",
    },
    box: {
      width: "100%",
      maxWidth: "420px",
      backgroundColor: "#fff",
      padding: "24px",
      borderRadius: "16px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <Outlet />
      </div>
    </div>
  );
}
