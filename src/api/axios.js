// src/config/api.js
import axios from "axios";
import { store } from "../store/index";
import { logout, setCredentials } from "../store/authSlice";
import { toast } from "sonner";

// const api = axios.create({
//   baseURL: "http://localhost:8080/api/v1",
//   withCredentials: true,
// });

// api.interceptors.request.use(
//   (config) => {
//     const state = store.getState(); 
//     const token = state.auth?.token;

//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }

//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// export default api;


const api = axios.create({
  baseURL: "http://localhost:8080",
  headers: {
    'Content-Type': 'application/json',
  },
});

let isRefreshing = false;
let failedQueue = [];
const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

api.interceptors.request.use(
  (config) => {
    const state = store.getState();
    const token = state.auth.token;
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    // if (
    //   error.response &&
    //   error.response.status === 401 &&
    //   !originalRequest._retry
    // ) {
    //   if (isRefreshing) {
    //     return new Promise((resolve, reject) => {
    //       failedQueue.push({ resolve, reject });
    //     }).then((token) => {
    //       originalRequest.headers['Authorization'] = `Bearer ${token}`;
    //       return api(originalRequest);
    //     });
    //   }
    //   originalRequest._retry = true;
    //   isRefreshing = true;

    //   try {
    //     const state = store.getState();
    //     const refreshToken = state.data.refresh;

    //     const res = await api.post(`/no-auth/refreshToken`, {
    //       refreshToken: refreshToken,
    //     });

    //     const newAccessToken = res.data.access_token;
    //     const newRefreshToken = res.data.refresh_token

    //     store.dispatch(
    //       setCredentials({
    //         token: newAccessToken,
    //         refresh: newRefreshToken
    //       })
    //     );

    //     processQueue(null, newAccessToken);
    //     originalRequest.headers['Authorization'] = `Bearer ${newAccessToken}`;
    //     return api(originalRequest);
    //   } catch (error) {
    //     processQueue(error, null);
    //     store.dispatch(logout());
    //     return Promise.reject(error);
    //   } finally {
    //     isRefreshing = false
    //   }
    // }

    return Promise.reject(error);
  }
)


api.interceptors.response.use(
  (response) => response,
  async (err) => {
    if (err.code === "ECONNABORTED") {
      toast.error("Kết nối quá lâu, vui lòng thử đăng nhập lại.");
    }
    else if (err.request && !err.response) {
      toast.error("Không thể kết nối đến máy chủ.");
    }
    return Promise.reject(err);
  }
);

export default api;