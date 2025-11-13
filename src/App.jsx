import { RouterProvider } from "react-router-dom";
import router from "./router";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import api from "./api/axios";
import { setWishlist } from "./store/wishlistSlice";

function App() {
  const dispatch = useDispatch();
  const user = useSelector(state => state.auth.user);

  const getWishlist = async () => {
    try {
      const res = await api.get("/api/v1/favorite");
      dispatch(setWishlist(res.data.content));
    } catch (err) {

    }
  }

  useEffect(() => {
    if (!user) return;
    getWishlist();

  }, []);

  return (
    <RouterProvider router={router} fallbackElement={<div>Loading...</div>} />
    // <RouterProvider router={router} fallbackElement={<div>Loading...</div>}>
    //   <Toaster /> 
    //  </RouterProvider>
  );
}


export default App;
