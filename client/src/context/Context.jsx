import { createContext, useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import axios from "axios";
import { useNavigate } from "react-router-dom";

axios.defaults.baseURL = "http://localhost:3000";

export const Context = createContext();


export const ContextProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [authUser, setAuthUser] = useState(null);
  const navigate = useNavigate()
  const [allPosts, setAllPosts] = useState([]);
  const [myPosts, setMyPosts] = useState([]);

  // ✅ Auth check
  const checkAuth = async () => {
    try {
      const { data } = await axios.get("/api/auth/check");
      if (data.success) {
        setAuthUser(data.user);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log("CheckAuth error:", error);
    }
  };

  // ✅ Login
  const login = async ({ email, password }) => {
    try {
      const { data } = await axios.post("/api/auth/login", { email, password });
      if (data.success) {
        setAuthUser(data.userdata);
        axios.defaults.headers.common["token"] = data.token;
        setToken(data.token);
        localStorage.setItem("token", data.token);
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  // ✅ Signup
  const signup = async ({ name, email, password }) => {
    try {
      const { data } = await axios.post("/api/auth/signup", {
        fullName: name,
        email,
        password,
      });
      if (data.success) {
        setAuthUser(data.userData);
        axios.defaults.headers.common["token"] = data.token;
        setToken(data.token);
        localStorage.setItem("token", data.token);
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  // ✅ Logout
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setAuthUser(null);
    axios.defaults.headers.common["token"] = null;
    toast.success("Logged out successfully!");
    navigate('/')
    
  };

  const UpdateProfile = async (body) => {
  try {

    const { data } = await axios.put(
      "/api/auth/update-profile",
      body,
      {
        headers: {token }
      }
    );

    if (data.success) {
      setAuthUser(data.user); // Update context/local state
      toast.success("Profile updated successfully!");
    }
  } catch (error) {
    console.error("Update failed:", error.response?.data?.msg || error.message);
    toast.error(error.response?.data?.msg || "Something went wrong");
  }
};


  // ✅ Create Post
  const createPost = async (body) => {
  try {
    const { data } = await axios.post("/api/post/create", body, {
      headers: { token },
    });
    if (data.success) {
      await getAllPosts(); // this line ensures fresh fetch
      await getMyPosts()
      toast.success("Post created!");
    }
  } catch (error) {
    toast.error(error.response?.data?.msg || "Could not create post");
  }
};


  // ✅ Get all posts
  const getAllPosts = async () => {
    try {
      const { data } = await axios.get("/api/post/all");
      if (data.success) {
        setAllPosts(data.posts);
      }
    } catch (error) {
      toast.error("Failed to fetch all posts");
    }
  };

  // ✅ Get my posts
  const getMyPosts = async () => {
    try {
      const { data } = await axios.get("/api/post/myposts", {
        headers: { token },
      });
      if (data.success) {
        setMyPosts(data.myPosts);
      }
    } catch (error) {
      toast.error("Failed to fetch your posts");
    }
  };

  // ✅ useEffect: run on token change
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["token"] = token;
      checkAuth();
      getAllPosts();
      getMyPosts();
    }
  }, [token]);

  // ✅ Export context value
  const value = {
    token,
    authUser,
    checkAuth,
    login,
    signup,
    logout,
    createPost,
    getAllPosts,
    getMyPosts,
    allPosts,
    myPosts,
    UpdateProfile
  };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};
