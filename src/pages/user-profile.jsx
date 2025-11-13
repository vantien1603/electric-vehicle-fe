import { ArrowLeft, Camera, Edit, Eye, EyeOff } from "lucide-react";
import { use, useEffect, useState } from "react";
import Header from "../components/ui/header";
import api from "../api/axios";
import { toast } from "sonner";
import { logout, updateUser } from "../store/authSlice";
import { useDispatch } from "react-redux";
import Loading from "../components/ui/loading";
import { persistor } from "../store";
import { useNavigate } from "react-router-dom";

export default function UserProfile() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [activeTab, setActiveTab] = useState("info");
    const [userData, setUserData] = useState({
        name: "",
        email: "",
        phone: "",
        address: "",
        avatarUrl: ""
    });

    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState({});
    const [previewImage, setPreviewImage] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false)

    const [changePassword, setChangePassword] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    const [showPassword, setShowPassword] = useState({
        currentPassword: false,
        newPassword: false,
        confirmPassword: false
    });

    const [isChangePassword, setIsChangePassword] = useState(false);

    const getProfile = async () => {
        setIsLoading(true);
        try {
            const res = await api.post("/api/v1/user/profile");
            setUserData(res.data);
            setEditData(res.data);
        } catch (err) {
            if (err.code === "ECONNABORTED") {
                toast.error("Kết nối quá lâu, vui lòng thử đăng nhập lại.");
            }
            else if (err.request && !err.response) {
                toast.error("Không thể kết nối đến máy chủ.");
            }
            else if (err.response.status === 400) {
                toast.error("Xảy ra lỗi khi lấy thông tin người dùng");
            } else if (err.response.status === 404) {
                toast.error("Không tìm thấy thông tin người dùng");
            } else {
                toast.error("Đã xảy ra lỗi máy chủ (500).");
            }
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        getProfile();
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setEditData((prev) => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedImage(file);
            setPreviewImage(URL.createObjectURL(file));
        }
    };

    const handleSave = async () => {
        try {
            setIsLoading(true);
            const formData = new FormData();
            formData.append("name", editData.name);
            formData.append("phone", editData.phone);
            formData.append("address", editData.address);
            if (selectedImage) formData.append("file", selectedImage);

            const res = await api.put("/api/v1/user", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            console.log(res.data);

            toast.success("Cập nhật thành công!");
            dispatch(updateUser({
                fullName: res.data.name,
                avatarUrl: res.data.avatarUrl
            }));
            setUserData(res.data);
            setIsEditing(false);
            setSelectedImage(null);
            setPreviewImage(null);
        } catch (err) {
            if (err.code === "ECONNABORTED") {
                toast.error("Kết nối quá lâu, vui lòng thử đăng nhập lại.");
            }
            else if (err.request && !err.response) {
                toast.error("Không thể kết nối đến máy chủ.");
            }
            else if (err.response.status === 400) {
                toast.error("Cập nhật thất bại");
            } else if (err.response.status === 404) {
                toast.error("Không tìm thấy thông tin người dùng");
            } else {
                toast.error("Đã xảy ra lỗi máy chủ (500).");
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancel = () => {
        setEditData(userData);
        setPreviewImage(null);
        setSelectedImage(null);
        setIsEditing(false);
        setChangePassword({
            currentPassword: "",
            newPassword: "",
            confirmPassword: ""
        });
        setShowPassword({
            currentPassword: false,
            newPassword: false,
            confirmPassword: false
        });
        setIsChangePassword(false)
    };

    const handleChangePassword = async () => {
        setIsLoading(true);
        try {
            console.log(changePassword);
            await api.put("/api/v1/user/change-password", changePassword);
            toast.success("Đổi mật khẩu thành công");
            setIsChangePassword(false);
            setChangePassword({
                currentPassword: "",
                newPassword: "",
                confirmPassword: ""
            });
            setShowPassword({
                currentPassword: false,
                newPassword: false,
                confirmPassword: false
            });
        } catch (err) {
            if (err.code === "ECONNABORTED") {
                toast.error("Kết nối quá lâu, vui lòng thử đăng nhập lại.");
            }
            else if (err.request && !err.response) {
                toast.error("Không thể kết nối đến máy chủ.");
            }
            else if (err.response.status === 400) {
                toast.error(err.response.data.message);
            } else if (err.response.status === 404) {
                toast.error("Không tìm thấy thông tin người dùng");
            } else {
                toast.error("Đã xảy ra lỗi máy chủ (500).");
            }
        } finally {
            setIsLoading(false);
        }
    }

    const handleDelete = async () => {
        setIsLoading(true);
        try {
            await api.delete("/api/v1/user");
            dispatch(logout());
            persistor.purge();
            navigate("/");
        } catch (err) {
            if (err.code === "ECONNABORTED") {
                toast.error("Kết nối quá lâu, vui lòng thử đăng nhập lại.");
            }
            else if (err.request && !err.response) {
                toast.error("Không thể kết nối đến máy chủ.");
            }
            else if (err.response.status === 400) {
                toast.error(err.response.data.message);
            } else if (err.response.status === 404) {
                toast.error("Không tìm thấy thông tin người dùng");
            } else {
                toast.error("Đã xảy ra lỗi máy chủ (500).");
            }
        } finally {
            setIsLoading(false)
        }

    }

    return (
        <>
            <Header />
            <Loading onLoading={isLoading} />
            <div style={styles.container}>
                {/* <button style={styles.backBtn} onClick={() => window.history.back()}>
                    <ArrowLeft size={18} />
                    <span style={{ fontWeight: 600, fontSize: 20 }}>Thông tin cá nhân</span>
                </button> */}
                <div style={styles.header}>
                    <div style={styles.titleWrap}>
                        <ArrowLeft
                            style={{ cursor: "pointer", marginRight: 10 }}
                            onClick={() => navigate(-1)}
                        />
                        <div>
                            <h2 style={styles.title}>Thông tin cá nhân</h2>
                        </div>
                    </div>
                </div>

                <div style={styles.tabs}>
                    <button
                        style={{
                            ...styles.tab,
                            ...(activeTab === "info" ? styles.activeTab : {}),
                        }}
                        onClick={() => setActiveTab("info")}
                    >
                        Thông tin
                    </button>
                    <button
                        style={{
                            ...styles.tab,
                            ...(activeTab === "security" ? styles.activeTab : {}),
                        }}
                        onClick={() => setActiveTab("security")}
                    >
                        Bảo mật
                    </button>
                </div>

                {activeTab === "info" ? (
                    <>
                        <div style={styles.userCard}>
                            <div style={styles.userInfo}>
                                <div style={styles.avatarWrapper}>
                                    <div style={styles.avatar}>
                                        <img
                                            src={
                                                previewImage ||
                                                userData?.avatarUrl ||
                                                "https://via.placeholder.com/80"
                                            }
                                            alt="avatar"
                                            style={{
                                                width: "100%",
                                                height: "100%",
                                                borderRadius: "50%",
                                                objectFit: "cover",
                                            }}
                                        />
                                    </div>

                                    {isEditing && (
                                        <>
                                            <label htmlFor="avatar-upload" style={styles.cameraBtn}>
                                                <Camera size={14} color="#666" />
                                            </label>
                                            <input
                                                id="avatar-upload"
                                                type="file"
                                                accept="image/*"
                                                onChange={handleFileChange}
                                                style={{ display: "none" }}
                                            />
                                        </>
                                    )}
                                </div>

                                <div style={styles.userDetails}>
                                    <div style={styles.nameRow}>
                                        <h3 style={styles.userName}>{userData?.name}</h3>
                                    </div>
                                    <p style={styles.userEmail}>{userData?.email}</p>
                                </div>

                                {!isEditing && (
                                    <button
                                        style={styles.editBtn}
                                        onClick={() => setIsEditing(true)}
                                    >
                                        <Edit size={16} />
                                        Chỉnh sửa
                                    </button>
                                )}
                            </div>
                        </div>

                        <div style={styles.detailCard}>
                            <h4 style={styles.cardTitle}>Thông tin chi tiết</h4>

                            <div style={styles.formGrid}>
                                <div style={styles.formGroup}>
                                    <label style={styles.label}>Họ và tên</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={editData?.name || ""}
                                        onChange={handleInputChange}
                                        disabled={!isEditing}
                                        style={{
                                            ...styles.input,
                                            ...(isEditing ? styles.inputEditing : styles.inputDisabled),
                                        }}
                                    />
                                </div>

                                <div style={styles.formGroup}>
                                    <label style={styles.label}>Email</label>
                                    <input
                                        type="email"
                                        value={editData?.email || ""}
                                        disabled
                                        style={{
                                            ...styles.input,
                                            ...styles.inputDisabled,
                                        }}
                                    />
                                </div>

                                <div style={styles.formGroup}>
                                    <label style={styles.label}>Số điện thoại</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={editData?.phone || ""}
                                        onChange={handleInputChange}
                                        disabled={!isEditing}
                                        style={{
                                            ...styles.input,
                                            ...(isEditing ? styles.inputEditing : styles.inputDisabled),
                                        }}
                                    />
                                </div>

                                <div style={styles.formGroup}>
                                    <label style={styles.label}>Địa chỉ</label>
                                    <input
                                        type="text"
                                        name="address"
                                        value={editData?.address || ""}
                                        onChange={handleInputChange}
                                        disabled={!isEditing}
                                        style={{
                                            ...styles.input,
                                            ...(isEditing ? styles.inputEditing : styles.inputDisabled),
                                        }}
                                    />
                                </div>
                            </div>

                            {isEditing && (
                                <div style={styles.buttonRow}>
                                    <button style={styles.cancelBtn} onClick={handleCancel}>
                                        Hủy
                                    </button>
                                    <button style={styles.saveBtn} onClick={handleSave}>
                                        Lưu thay đổi
                                    </button>
                                </div>
                            )}
                        </div>
                    </>
                ) : (
                    <>
                        <div style={{ flexDirection: 'column', gap: 20, display: 'flex' }}>
                            <div style={styles.detailCard}>
                                <p style={{ ...styles.label, fontWeight: 700 }}>Đổi mật khẩu</p>
                                <div style={{ alignItems: 'center', justifyContent: 'space-between' }}>
                                    {isChangePassword ? (
                                        <div>
                                            <label style={styles.label}>Mật khẩu hiện tại</label>
                                            <div style={styles.inputWrapper}>
                                                <input
                                                    value={changePassword.currentPassword}
                                                    onChange={(e) => setChangePassword({ ...changePassword, currentPassword: e.target.value })}
                                                    type={showPassword.currentPassword ? "text" : "password"}
                                                    style={styles.inputPassword}
                                                />
                                                <button onClick={() => setShowPassword({
                                                    ...showPassword,
                                                    currentPassword: !showPassword.currentPassword
                                                })}
                                                    style={{ border: 'none', background: 'none' }}>
                                                    {!showPassword.currentPassword ? (
                                                        <Eye size={16} />
                                                    ) : (
                                                        <EyeOff size={16} />
                                                    )}
                                                </button>

                                            </div>
                                            <label style={styles.label}>Mật khẩu mới</label>
                                            <div style={styles.inputWrapper}>
                                                <input
                                                    value={changePassword.newPassword}
                                                    onChange={(e) => setChangePassword({ ...changePassword, newPassword: e.target.value })}
                                                    type={showPassword.newPassword ? "text" : "password"}
                                                    style={styles.inputPassword}
                                                />
                                                <button onClick={() => setShowPassword({
                                                    ...showPassword,
                                                    newPassword: !showPassword.newPassword
                                                })}
                                                    style={{ border: 'none', background: 'none' }}>
                                                    {!showPassword.newPassword ? (
                                                        <Eye size={16} />
                                                    ) : (
                                                        <EyeOff size={16} />
                                                    )}
                                                </button>

                                            </div>
                                            <label style={styles.label}>Xác nhận mật khẩu mới</label>
                                            <div style={styles.inputWrapper}>
                                                <input
                                                    value={changePassword.confirmPassword}
                                                    onChange={(e) => setChangePassword({ ...changePassword, confirmPassword: e.target.value })}
                                                    type={showPassword.confirmPassword ? "text" : "password"}
                                                    style={styles.inputPassword}
                                                />
                                                <button onClick={() => setShowPassword({
                                                    ...showPassword,
                                                    confirmPassword: !showPassword.confirmPassword
                                                })}
                                                    style={{ border: 'none', background: 'none' }}>
                                                    {!showPassword.confirmPassword ? (
                                                        <Eye size={16} />
                                                    ) : (
                                                        <EyeOff size={16} />
                                                    )}
                                                </button>
                                            </div>
                                            {isChangePassword && (
                                                <div style={{
                                                    display: "flex",
                                                    justifyContent: "flex-start",
                                                    gap: 10,
                                                }}>
                                                    <button style={styles.cancelBtn} onClick={handleCancel}>
                                                        Hủy
                                                    </button>
                                                    <button onClick={() => handleChangePassword()} style={{ border: 'none', padding: 8, borderRadius: 6, backgroundColor: '#000', color: '#fff' }}>Đổi mật khẩu</button>
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                            <div >
                                                <p style={styles.label}>Mật khẩu</p>
                                                <span style={{ color: "#717182", fontSize: 13 }}>Đổi mật khẩu để bảo vệ tài khoản của bạn</span>
                                            </div>
                                            <button onClick={() => setIsChangePassword(true)} style={{ border: 'none', padding: 8, borderRadius: 10, backgroundColor: '#000', color: '#fff' }}>Đổi mật khẩu</button>
                                        </div>

                                    )}

                                </div>
                            </div>
                            <div style={styles.detailCard}>
                                <p style={{ ...styles.label, fontWeight: 700 }}>Xoá tài khoản</p>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                    <div>
                                        <p style={styles.label}>Xoá tài khoản vĩnh viễn</p>
                                        <span style={{ color: "#717182", fontSize: 13 }}>Hành động này không thể hoàn tác</span>
                                    </div>
                                    <button onClick={() => setShowConfirm(true)} style={{ border: 'none', padding: 8, borderRadius: 10, backgroundColor: 'red', color: '#fff' }}>Xoá tài khoản</button>
                                </div>
                            </div>
                            {showConfirm && (
                                <div style={styles.overlay}>
                                    <div style={styles.modal}>
                                        <h3>Bạn có chắc muốn xoá tài khoản không?</h3>
                                        <p style={{ color: "#555", marginTop: 4 }}>Hành động này không thể hoàn tác.</p>
                                        <div style={{ marginTop: 16, display: "flex", justifyContent: "flex-end", gap: 10 }}>
                                            <button
                                                onClick={() => setShowConfirm(false)}
                                                style={{ padding: "8px 14px", borderRadius: 6, border: "1px solid #ccc" }}
                                                disabled={isLoading}
                                            >
                                                Huỷ
                                            </button>
                                            <button
                                                onClick={handleDelete}
                                                style={{ padding: "8px 14px", borderRadius: 6, background: "red", color: "#fff", border: "none" }}
                                                disabled={isLoading}
                                            >
                                                {isLoading ? "Đang xoá..." : "Xoá"}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}

                        </div>

                    </>
                )
                }
            </div >

        </>
    );
}

const styles = {
    container: { padding: "30px 400px" },
    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 24,
    },
    titleWrap: {
        display: "flex",
        alignItems: "center",
    },
    title: {
        fontSize: 22,
        fontWeight: 700,
        margin: 0,
    },
    tabs: {
        display: "flex",
        gap: 0,
        marginBottom: 24,
        backgroundColor: "#e5e7eb",
        borderRadius: 8,
        padding: 4,
    },
    tab: {
        flex: 1,
        padding: "10px 20px",
        border: "none",
        background: "transparent",
        cursor: "pointer",
        fontSize: 14,
        fontWeight: 500,
        color: "#6b7280",
        borderRadius: 6,
        transition: "all 0.2s",
    },
    activeTab: {
        backgroundColor: "#fff",
        color: "#1f2937",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    },
    userCard: {
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 24,
        marginBottom: 20,
        border: "1px solid #e5e7eb",
    },
    userInfo: {
        display: "flex",
        gap: 20,
        alignItems: "center",
        position: "relative",
    },
    avatarWrapper: { position: "relative" },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: "50%",
        overflow: "hidden",
        backgroundColor: "#f3f4f6",
    },
    cameraBtn: {
        position: "absolute",
        bottom: 0,
        right: 0,
        width: 28,
        height: 28,
        borderRadius: "50%",
        backgroundColor: "#fff",
        border: "1px solid #d1d5db",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
    },
    editBtn: {
        position: "absolute",
        top: 0,
        right: 0,
        padding: "8px 16px",
        borderRadius: 6,
        border: "1px solid #d1d5db",
        backgroundColor: "#fff",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: 6,
    },
    detailCard: {
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 24,
        border: "1px solid #e5e7eb",
    },
    cardTitle: { fontSize: 16, fontWeight: 600, marginBottom: 20 },
    formGrid: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 16,
        marginBottom: 20,
    },
    formGroup: { display: "flex", flexDirection: "column", gap: 6 },
    // label: { fontSize: 14, fontWeight: 500, color: "#374151" },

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
        padding: "5px 12px",
        marginBottom: "16px",
        backgroundColor: "#fafafa",
    },
    inputPassword: {
        border: "none",
        outline: "none",
        flex: 1,
        background: "transparent",
        fontSize: "14px",
    },
    input: {
        padding: "10px 12px",
        borderRadius: 8,
        border: "1px solid #d1d5db",
        fontSize: 14,
    },
    inputDisabled: { backgroundColor: "#f9fafb", color: "#6b7280" },
    inputEditing: { backgroundColor: "#fff", color: "#1f2937" },
    buttonRow: {
        display: "flex",
        justifyContent: "flex-end",
        gap: 10,
        marginTop: 20,
        paddingTop: 20,
        borderTop: "1px solid #f3f4f6",
    },
    cancelBtn: {
        padding: "10px 20px",
        borderRadius: 6,
        border: "1px solid #d1d5db",
        backgroundColor: "#fff",
        cursor: "pointer",
    },
    saveBtn: {
        padding: "5px 20px",
        borderRadius: 6,
        border: "none",
        backgroundColor: "#0c0c16",
        color: "#fff",
        cursor: "pointer",
    },
    modal: {
        backgroundColor: "#fff",
        padding: 24,
        borderRadius: 10,
        width: 360,
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
    },
    overlay: {
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
    }

};
