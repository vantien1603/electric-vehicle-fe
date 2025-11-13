import { useState } from "react";

export default function SidebarFilter({ onFilterChange }) {
    const [filters, setFilters] = useState({
        category: [],
        maxPrice: 0,
        vehicleStatus: [],
        location: "",
    });

    const updateFilter = (key, value) => {
        const newFilters = { ...filters, [key]: value };
        setFilters(newFilters);
        onFilterChange(newFilters);
    };

    const handleCheckbox = (key, option) => {
        const newList = filters[key].includes(option)
            ? filters[key].filter((item) => item !== option)
            : [...filters[key], option];
        updateFilter(key, newList);
    };

    return (
        <aside style={styles.sidebar}>
            <div style={styles.sectionBox}>
                <label style={styles.title}>Danh mục</label>
                <label>
                    <input
                        type="checkbox"
                        checked={filters.category.includes("2")}
                        onChange={() => handleCheckbox("category", "2")}
                    />
                    Xe máy điện
                </label>
                <label>
                    <input
                        type="checkbox"
                        checked={filters.category.includes("1")}
                        onChange={() => handleCheckbox("category", "1")}
                    />
                    Pin xe máy điện
                </label>
            </div>

            <hr style={{ margin: "16px 0" }} />

            <div style={styles.sectionBox}>
                <label style={styles.title}>Khoảng giá</label>
                <input
                    type="range"
                    min={0}
                    max={100000000}
                    step={5000000}
                    value={filters.maxPrice}
                    onChange={(e) => updateFilter("maxPrice", Number(e.target.value))}
                    style={{ width: "100%" }}
                />
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        textAlign: "center",
                        marginTop: 6,
                        color: "#333",
                        fontWeight: 500,
                    }}
                >
                    <p>0 đ</p>
                    <p>{filters.maxPrice.toLocaleString()} đ</p>
                </div>
            </div>

            <hr style={{ margin: "16px 0" }} />

            <div style={styles.sectionBox}>
                <label style={styles.title}>Tình trạng</label>
                <label>
                    <input
                        type="checkbox"
                        checked={filters.vehicleStatus.includes("NeedRepair")}
                        onChange={() => handleCheckbox("vehicleStatus", "NeedRepair")}
                    />
                    Cần sửa chữa
                </label>
                <label>
                    <input
                        type="checkbox"
                        checked={filters.vehicleStatus.includes("Old")}
                        onChange={() => handleCheckbox("vehicleStatus", "Old")}
                    />
                    Cũ
                </label>
                <label>
                    <input
                        type="checkbox"
                        checked={filters.vehicleStatus.includes("OldBeauty")}
                        onChange={() => handleCheckbox("vehicleStatus", "OldBeauty")}
                    />
                    Cũ đẹp
                </label>
                <label>
                    <input
                        type="checkbox"
                        checked={filters.vehicleStatus.includes("LikeNew")}
                        onChange={() => handleCheckbox("vehicleStatus", "LikeNew")}
                    />
                    Như mới
                </label>
            </div>

            <hr style={{ margin: "16px 0" }} />

            <div style={styles.sectionBox}>
                <label style={styles.title}>Địa điểm</label>
                <select
                    value={filters.location}
                    onChange={(e) => updateFilter("location", e.target.value)}
                    style={styles.selectBox}
                >
                    <option>Tất cả địa điểm</option>
                    <option value={"hcm"}>TP.HCM</option>
                    <option>Hà Nội</option>
                    <option>Đà Nẵng</option>
                </select>
            </div>
        </aside>
    );
}

const styles = {
    sidebar: {
        width: "22%",
        display: "flex",
        flexDirection: "column",
        gap: 10,
        fontSize: 14,
        position: "sticky",
        top: 100,
        height: "fit-content",
    },
    sectionBox: {
        padding: "16px 10px",
        display: "flex",
        flexDirection: "column",
        gap: 10,
        border: "1px solid #F3F3F5",
        borderRadius: 10,
    },
    selectBox: {
        width: "100%",
        padding: 8,
        borderRadius: 6,
        border: "1px solid #ccc",
    },
    title: { fontSize: 18, fontWeight: 700 },
};
