import { ArrowLeft, Upload, X } from "lucide-react";
import Header from "../components/ui/header";
import { useRef, useState } from "react";
import api from "../api/axios";
import { toast } from "sonner";
import { ClipLoader } from "react-spinners";

export default function PostNews() {
    const fileInputRef = useRef(null);
    const [images, setImages] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        price: "",
        categoryId: "",
        vehicleStatus: "",
        location: "",
        contactPhone: "",
        vehicleBrand: "",
        vehicleModel: "",
        vehicleYear: "",
        color: "",
        vehicleBatteryCapacity: "",
        topSpeed: "",
        distanceTraveled: "",
    });

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);
        const newImages = files.slice(0, 10 - images.length);
        setImages((prev) => [...prev, ...newImages]);
    };

    const handleRemoveImage = (index) => {
        setImages((prev) => prev.filter((_, i) => i !== index));
    };

    const handleUploadClick = () => {
        fileInputRef.current.click();
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async () => {
        console.log("Form Data:", { ...formData, files: images });
        setIsLoading(true);
        try {
            const res = await api.post("/api/v1/news", { ...formData, files: images }, {
                headers: {
                    "Content-Type": "multipart/form-data",
                }
            });
            if (res.status === 201) {
                toast.success("Đăng tin thành công. Bài đăng của bạn đang chờ phê duyệt.");
            }

        } catch (err) {
            toast.error(err.response.data.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <Header />
            {isLoading && (
                <div style={styles.overlay}>
                    <div style={styles.loaderBox}>
                        <ClipLoader color="#ffffff" size={60} />
                        <p style={{ color: "#fff", marginTop: 14, fontSize: 16 }}>
                            Đang xử lý...
                        </p>
                    </div>
                </div>
            )}
            <div style={styles.page}>
                <div style={styles.container}>
                    <div style={styles.titleRow}>
                        <ArrowLeft size={18} style={{ marginRight: 8, flexShrink: 0 }} />
                        <div style={styles.titleLeft}>
                            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                <span style={styles.pageTitle}>Đăng tin bán sản phẩm</span>
                            </div>
                            <span style={styles.subtitle}>
                                Tạo tin đăng để đăng bán xe điện hoặc pin của bạn
                            </span>
                        </div>
                    </div>

                    <div style={styles.mainContent}>
                        <div style={styles.card}>
                            <div style={styles.cardTitle}>Thông tin cơ bản</div>

                            <div style={styles.formGroupRow}>
                                <div style={styles.inputGroup}>
                                    <label>Tiêu đề tin đăng *</label>
                                    <input
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        type="text"
                                        placeholder="VD: VinFast Evo200 - Xe máy điện cao cấp"
                                        style={styles.input}
                                    />
                                </div>
                            </div>

                            <div style={styles.formGroupRow}>
                                <div style={styles.inputGroup}>
                                    <label>Mô tả chi tiết *</label>
                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        placeholder="Mô tả chi tiết sản phẩm, tình trạng, lí do bán..."
                                        style={styles.textarea}
                                    />
                                </div>
                            </div>

                            <div style={styles.formGroupRow}>
                                <div style={styles.inputGroup}>
                                    <label>Giá bán *</label>
                                    <input
                                        name="price"
                                        value={formData.price}
                                        onChange={handleChange}
                                        type="text"
                                        inputMode="numeric"
                                        placeholder="0"
                                        style={styles.input}
                                    />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label>Danh mục *</label>
                                    <select
                                        name="categoryId"
                                        value={formData.categoryId}
                                        onChange={handleChange}
                                        style={styles.select}
                                    >
                                        <option value="">Chọn danh mục</option>
                                        <option value="2">Xe máy điện</option>
                                        <option value="1">Pin xe máy điện</option>
                                    </select>
                                </div>
                            </div>

                            <div style={styles.formGroupRow}>
                                <div style={styles.inputGroup}>
                                    <label>Tình trạng *</label>
                                    <select
                                        name="vehicleStatus"
                                        value={formData.vehicleStatus}
                                        onChange={handleChange}
                                        style={styles.select}
                                    >
                                        <option value="">Chọn tình trạng</option>
                                        <option value="NeedRepair">Cần sửa chữa</option>
                                        <option value="Old">Cũ</option>
                                        <option value="OldBeautiful">Cũ đẹp</option>
                                        <option value="LikeNew">Như mới</option>
                                    </select>
                                </div>
                                <div style={styles.inputGroup}>
                                    <label>Địa điểm *</label>
                                    <select
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        style={styles.select}
                                    >
                                        <option value="">Chọn địa điểm</option>
                                        <option value="hcm">TP. Hồ Chí Minh</option>
                                        <option value="hn">Hà Nội</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {formData.categoryId === "2" && (
                            <div style={styles.card}>
                                <div style={styles.cardTitle}>Thông số kỹ thuật</div>

                                <div style={styles.formGroupRow}>
                                    <div style={styles.inputGroup}>
                                        <label>Hãng xe</label>
                                        <input
                                            name="vehicleBrand"
                                            value={formData.vehicleBrand}
                                            onChange={handleChange}
                                            type="text"
                                            placeholder="VD: VinFast"
                                            style={styles.input}
                                        />
                                    </div>
                                    <div style={styles.inputGroup}>
                                        <label>Dòng xe</label>
                                        <input
                                            name="vehicleModel"
                                            value={formData.vehicleModel}
                                            onChange={handleChange}
                                            type="text"
                                            placeholder="VD: Evo200"
                                            style={styles.input}
                                        />
                                    </div>
                                </div>

                                <div style={styles.formGroupRow}>
                                    <div style={styles.inputGroup}>
                                        <label>Năm sản xuất</label>
                                        <input
                                            name="vehicleYear"
                                            value={formData.vehicleYear}
                                            onChange={handleChange}
                                            type="text"
                                            inputMode="numeric"
                                            placeholder="VD: 2023"
                                            style={styles.input}
                                        />
                                    </div>
                                    <div style={styles.inputGroup}>
                                        <label>Màu sắc</label>
                                        <input
                                            name="color"
                                            value={formData.color}
                                            onChange={handleChange}
                                            type="text"
                                            inputMode="text"
                                            placeholder="VD: Red"
                                            style={styles.input}
                                        />
                                    </div>
                                </div>

                                <div style={styles.formGroupRow}>
                                    <div style={styles.inputGroup}>
                                        <label>Tốc độ tối đa (km/h)</label>
                                        <input
                                            name="topSpeed"
                                            value={formData.topSpeed}
                                            onChange={handleChange}
                                            type="text"
                                            inputMode="numeric"
                                            placeholder="VD: 50"
                                            style={styles.input}
                                        />
                                    </div>
                                    <div style={styles.inputGroup}>
                                        <label>Dung lượng pin (Ah)</label>
                                        <input
                                            name="vehicleBatteryCapacity"
                                            value={formData.vehicleBatteryCapacity}
                                            onChange={handleChange}
                                            type="text"
                                            inputMode="decimal"
                                            placeholder="VD: 30"
                                            style={styles.input}
                                        />
                                    </div>
                                </div>
                                <div style={styles.formGroupRow}>
                                    <div style={styles.inputGroup}>
                                        <label>Quãng đường di chuyển (km)</label>
                                        <input
                                            name="distanceTraveled"
                                            value={formData.distanceTraveled}
                                            onChange={handleChange}
                                            type="text"
                                            inputMode="numeric"
                                            placeholder="VD: 80"
                                            style={styles.input}
                                        />
                                    </div>
                                    <div style={styles.inputGroup}>
                                    </div>
                                </div>

                            </div>
                        )}

                        <div style={styles.card}>
                            <div style={styles.cardTitle}>Hình ảnh sản phẩm</div>
                            <span style={{ fontSize: 13, color: "#666" }}>
                                Tải lên tối đa 10 hình ảnh. Hình đầu tiên sẽ được hiển thị đại diện.
                            </span>

                            <div style={styles.uploadBox}>
                                {images.length === 0 ? (
                                    <div style={styles.uploadInner} onClick={handleUploadClick}>
                                        <Upload size={26} color="#666" />
                                        <span style={{ fontSize: 14, color: "#666" }}>Thêm ảnh</span>
                                    </div>
                                ) : (
                                    <div style={styles.imageGrid}>
                                        {images.map((img, idx) => (
                                            <div key={idx} style={styles.imagePreview}>
                                                <img
                                                    src={URL.createObjectURL(img)}
                                                    alt={`preview-${idx}`}
                                                    style={styles.image}
                                                />
                                                {idx === 0 && (
                                                    <div style={styles.coverTag}>Ảnh đại diện</div>
                                                )}
                                                <button
                                                    onClick={() => handleRemoveImage(idx)}
                                                    style={styles.removeBtn}
                                                >
                                                    <X size={14} color="#fff" />
                                                </button>
                                            </div>
                                        ))}
                                        {images.length < 10 && (
                                            <div style={styles.addMore} onClick={handleUploadClick}>
                                                +
                                            </div>
                                        )}
                                    </div>
                                )}

                                <input
                                    type="file"
                                    accept="image/png,image/jpeg,image/webp"
                                    multiple
                                    ref={fileInputRef}
                                    onChange={handleFileChange}
                                    style={{ display: "none" }}
                                />
                            </div>

                            <ul style={styles.fileNoteList}>
                                <li>Định dạng: JPG, PNG, WebP</li>
                                <li>Kích thước tối đa: 5MB/ảnh</li>
                                <li>Số lượng: {images.length}/10 ảnh</li>
                            </ul>
                        </div>

                        <div style={styles.card}>
                            <div style={styles.cardTitle}>Thông tin liên hệ</div>
                            <div style={styles.inputGroup}>
                                <label>Số điện thoại liên hệ *</label>
                                <input
                                    type="tel"
                                    name="contactPhone"
                                    value={formData.contactPhone}
                                    onChange={handleChange}
                                    placeholder="0123456789"
                                    style={styles.input}
                                />
                                <span style={{ fontSize: 13, color: "#666" }}>
                                    Số điện thoại sẽ được hiển thị công khai cho người mua liên hệ
                                </span>
                            </div>
                        </div>

                        <div style={styles.buttonRow}>
                            <button style={styles.cancelBtn}>Huỷ</button>
                            <button style={styles.submitBtn} onClick={handleSubmit}>Đăng tin</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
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
        gap: 10,
        flexWrap: "wrap",
    },
    titleLeft: {
        fontSize: 20,
        fontWeight: 600,
        display: "flex",
        flexDirection: "column",
        gap: 6,
    },
    pageTitle: { fontWeight: 600 },
    subtitle: { color: "#6b7280", fontSize: 14 },
    mainContent: {
        display: "flex",
        flexDirection: "column",
        gap: 24,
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
        marginBottom: 16,
    },
    formGroupRow: {
        display: "flex",
        gap: 16,
        marginBottom: 16,
        flexWrap: "wrap",
    },
    inputGroup: {
        flex: "1 1 250px",
        display: "flex",
        flexDirection: "column",
        gap: 6,
        minWidth: 0,
    },
    input: {
        padding: "10px 12px",
        borderRadius: 8,
        border: "1px solid #d1d5db",
        outline: "none",
        fontSize: 14,
        width: "100%",
        boxSizing: "border-box",
    },
    textarea: {
        padding: "10px 12px",
        borderRadius: 8,
        border: "1px solid #d1d5db",
        outline: "none",
        fontSize: 14,
        minHeight: 80,
        resize: "vertical",
        width: "100%",
        boxSizing: "border-box",
    },
    select: {
        padding: "10px 12px",
        borderRadius: 8,
        border: "1px solid #d1d5db",
        fontSize: 14,
        width: "100%",
        boxSizing: "border-box",
    },
    uploadBox: {
        border: "1px dashed #ccc",
        borderRadius: 10,
        minHeight: 160,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#fafafa",
        cursor: "pointer",
        marginBottom: 14,
        marginTop: 14,
    },
    uploadInner: {
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 6,
    },
    imageGrid: {
        display: "flex",
        flexWrap: "wrap",
        gap: 10,
        padding: 10,
        width: "100%",
    },
    imagePreview: {
        position: "relative",
    },
    image: {
        width: 100,
        height: 100,
        borderRadius: 8,
        objectFit: "cover",
        border: "1px solid #ddd",
    },
    coverTag: {
        position: "absolute",
        bottom: 6,
        left: 6,
        fontSize: 10,
        background: "rgba(0,0,0,0.6)",
        color: "white",
        padding: "2px 6px",
        borderRadius: 4,
    },
    removeBtn: {
        position: "absolute",
        top: 4,
        right: 4,
        background: "rgba(0,0,0,0.5)",
        border: "none",
        borderRadius: "50%",
        width: 22,
        height: 22,
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    },
    addMore: {
        width: 100,
        height: 100,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        border: "2px dashed #ccc",
        borderRadius: 8,
        fontSize: 26,
        color: "#888",
        cursor: "pointer",
    },
    fileNoteList: {
        fontSize: 13,
        color: "#666",
        listStyle: "none",
        margin: 0,
        paddingLeft: 0,
        lineHeight: 1.6,
    },
    buttonRow: {
        display: "flex",
        justifyContent: "flex-end",
        gap: 10,
        flexWrap: "wrap",
    },
    cancelBtn: {
        padding: "10px 20px",
        borderRadius: 6,
        border: "1px solid #ccc",
        background: "white",
        cursor: "pointer",
        fontSize: 14,
    },
    submitBtn: {
        padding: "10px 24px",
        borderRadius: 6,
        border: "none",
        background: "#0c0c16",
        color: "white",
        cursor: "pointer",
        fontSize: 14,
    },
};
