import { Toaster as Sonner } from "sonner";

export default function Toaster() {
  return (
    <Sonner
      position="bottom-right"
      toastOptions={{
        style: {
          background: "#fff",
          color: "#111",
          border: "1px solid #ddd",
          borderRadius: "8px",
          padding: "12px 16px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
          fontSize: "14px",
        },
      }}
    />
  );
}
