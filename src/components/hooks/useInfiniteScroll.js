import { useState, useEffect, useRef } from "react";
import api from "../../api/axios";

export function useInfiniteScroll({ apiUrl, params = {}, pageSize = 10, resetTrigger }) {
  const [data, setData] = useState([]);
  const [pageNo, setPageNo] = useState(0);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const observer = useRef();

  const lastItemRef = (node) => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasMore) {
        setPageNo((prev) => prev + 1);
      }
    });

    if (node) observer.current.observe(node);
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await api.get(apiUrl, {
        params: { ...params, pageNo, pageSize },
      });
      const newItems = res.data?.content || res.data || [];
      setData((prev) => (pageNo === 0 ? newItems : [...prev, ...newItems]));
      if (newItems.length < pageSize) setHasMore(false);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setData([]);
    setPageNo(0);
    setHasMore(true);
  }, [resetTrigger]);

  useEffect(() => {
    fetchData();
  }, [pageNo, apiUrl, resetTrigger]);

  const reload = () => {
    setData([]);
    setPageNo(0);
    setHasMore(true);
  };

  return { data, loading, lastItemRef, setData, reload };
}
