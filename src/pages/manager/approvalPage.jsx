import React, { useState } from 'react';
import Header from '../../components/ui/header';
import { Filter, Search } from 'lucide-react';
import CardApproval from '../../components/ui/cardApproval';
import { useInfiniteScroll } from '../../components/hooks/useInfiniteScroll'
import { toast } from 'sonner';
import api from '../../api/axios';
import ApproveModal from '../../components/ui/ApproveModal';
import RejectModal from '../../components/ui/RejectModal';
import ViewModal from '../../components/ui/ViewModal';
import Loading from '../../components/ui/loading';

export default function ApprovalPage() {
    const [keyword, setKeyword] = useState("");
    const [keywordInput, setKeywordInput] = useState("");
    const [filters, setFilters] = useState("");
    const [selectedNews, setSelectedNews] = useState(null);
    const [modalType, setModalType] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const { data: listNews, loading, lastItemRef, setData } = useInfiniteScroll({
        apiUrl: "/api/v1/news",
        params: { keyWord: keyword, status: filters },
        pageSize: 5,
        resetTrigger: `${keyword}-${filters}`,
    });

    const handleSearchKeyDown = (e) => {
        if (e.key === "Enter") {
            setKeyword(keywordInput.trim());
        }
    };

    const handleAction = (action, news) => {
        setSelectedNews(news);
        console.log("selected", news)
        if (action === "approve") setModalType("approve");
        else if (action === "reject") setModalType("reject");
        else if (action === "view") setModalType("view");
    };
    const handleReasonChange = (value) => {
        setReason(value);
    };

    const handleSubmit = async (id, status, reason) => {
        let previousData = null;
        setData(prev => {
            previousData = prev;
            return prev.map(item =>
                item.id === id
                    ? { ...item, status, reason }
                    : item
            );
        });

        setIsLoading(true);

        try {
            await api.put(`/api/v1/news/status/${id}`, { status, reason });
            toast.success("Cập nhật trạng thái thành công!");
        } catch (error) {
            console.error("Update failed:", error);
            setData(previousData);
            toast.error("Cập nhật thất bại, đã khôi phục dữ liệu cũ!");
        } finally {
            setIsLoading(false);
            setModalType(null);
        }
    };


    return (
        <>
            <Header />
            <Loading onLoading={loading || isLoading} />
            <div style={styles.container}>
                <div style={styles.searchContainer}>
                    <div style={styles.inputWrapper}>
                        <Search size={16} style={{ marginRight: 5 }} />
                        <input
                            type="text"
                            placeholder="Tìm kiếm..."
                            value={keywordInput}
                            onChange={(e) => setKeywordInput(e.target.value)}
                            onKeyDown={handleSearchKeyDown}
                            style={styles.input}
                        />
                    </div>
                    <div style={styles.filterContainer}>
                        <Filter size={16} />
                        <select
                            name="filter"
                            style={styles.select}
                            value={filters}
                            onChange={(e) => setFilters(e.target.value)}
                        >
                            <option value="">Tất cả</option>
                            <option value="PENDING">Chờ duyệt</option>
                            <option value="APPROVED">Đã duyệt</option>
                            <option value="REJECTED">Từ chối</option>
                        </select>
                    </div>
                </div>

                <div style={styles.mainContent}>
                    {listNews.map((item, index) => (
                        <div
                            key={item.id}
                            ref={index === listNews.length - 1 ? lastItemRef : null}
                        >
                            <CardApproval news={item} onAction={handleAction} />
                        </div>
                    ))}
                    {loading && <p>Đang tải...</p>}
                </div>
            </div>

            {modalType === "approve" && (
                <ApproveModal
                    news={selectedNews}
                    onClose={() => setModalType(null)}
                    onSubmit={(reason) => handleSubmit(selectedNews.id, "APPROVED", reason)}
                />
            )}
            {modalType === "reject" && (
                <RejectModal
                    news={selectedNews}
                    onClose={() => setModalType(null)}
                    onReasonChange={handleReasonChange}
                    onSubmit={(reason) => handleSubmit(selectedNews.id, "REJECTED", reason)}
                />
            )}
            {modalType === "view" && (
                <ViewModal
                    news={selectedNews}
                    onClose={() => setModalType(null)}
                />
            )}
        </>
    );
}

const styles = {
    container: {
        padding: "40px 80px"
    },
    searchContainer: {
        display: 'flex',
        alignItems: 'center',
        gap: 10
    },
    inputWrapper: {
        display: "flex",
        alignItems: "center",
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "10px 12px",
        backgroundColor: "#fafafa",
        flex: 1,
    },
    input: {
        border: "none",
        outline: "none",
        flex: 1,
        background: "transparent",
        fontSize: "14px"
    },
    filterContainer: {
        display: 'flex',
        alignItems: 'center',
        backgroundColor: "#fafafa",
        borderRadius: 8,
        border: "1px solid #d1d5db",
        padding: "10px 12px",
        gap: 6,
    },
    select: {
        fontSize: 14,
        backgroundColor: "#fafafa",
        border: 'none'
    },
    mainContent: {
        marginTop: 20
    },
};
