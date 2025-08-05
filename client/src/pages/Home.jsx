import React, { useContext, useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { Context } from '../context/Context';
import '../App.css';
import { Link, useNavigate } from 'react-router-dom';

const Home = () => {
  const { allPosts,getAllPosts } = useContext(Context);
  const [expandedPosts, setExpandedPosts] = useState({});
  const navigate = useNavigate()

  const toggleExpand = (postId) => {
    setExpandedPosts((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
  };


  useEffect(()=>{
    getAllPosts()
  },[])
  return (
    <div className="w-full min-h-screen bg-gray-50 text-gray-800">
      <Navbar />

      {/* Hero Section */}
      <div className="flex items-center justify-center mt-10 sm:mt-40">
        <h1 className="text-4xl sm:text-5xl font-bold text-center font text-purple-600">
          Welcome to the <br />
          <span className="text-purple-800">Community Platform</span>
        </h1>
      </div>

      {/* Posts Section */}
      <div className="mt-40 px-4 sm:px-10 max-w-5xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6 text-gray-700">📢 What's new ???</h2>

        {allPosts?.length > 0 ? (
          <div className="grid sm:grid-cols-2 gap-6" >
            {allPosts.map((post) => {
              const isExpanded = expandedPosts[post._id];
              const content = isExpanded
                ? post.content
                : post.content.length > 100
                ? post.content.slice(0, 100) + '...'
                : post.content;

              return (
                <div
                onClick={()=>navigate(`/post/${post._id}`)}
                  key={post._id}
                  className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition duration-200"
                >
                  <h3 className="text-xl font-bold text-purple-700 mb-2">{post.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{content}</p>

                  {post.content.length > 100 && (
                    <button
                      onClick={() => toggleExpand(post._id)}
                      className="text-xs text-purple-600 hover:underline"
                    >
                      {isExpanded ? 'See Less' : 'See More'}
                    </button>
                  )}

                  <div className="text-xs text-gray-500 mt-2">
                    By: <span className="font-medium">{post.author?.fullName|| 'Unknown'}</span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-gray-600 text-lg">No posts yet. Be the first to share something!</p>
        )}
      </div>
    </div>
  );
};

export default Home;
