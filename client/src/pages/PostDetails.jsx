import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const PostDetails = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [morePosts, setMorePosts] = useState([]);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const { data } = await axios.get(`/api/post/${id}`);
        if (data.success) {
          setPost(data.post);
          setMorePosts(data.morePosts); // ⬅️ Set more posts
        }
      } catch (error) {
        console.error("Error fetching post:", error);
      }
    };

    fetchPost();
  }, [id]);

  if (!post) return <div className="p-10 text-gray-600">Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto p-6">

      {/* 👤 Author Profile */}
      <div className="bg-gray-100 p-6 rounded-lg shadow-md mb-8">
        <div className="flex items-center gap-4">
          {/* Avatar */}
          <div className="w-14 h-14 bg-purple-300 text-white flex items-center justify-center rounded-full text-xl font-bold">
            {post.author?.fullName?.charAt(0) || "U"}
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-800">{post.author?.fullName || "Unknown"}</h2>
            <p className="text-sm text-gray-600">{post.author?.bio || "No bio available"}</p>
          </div>
        </div>
      </div>

      {/* 📝 Post Content */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h1 className="text-3xl font-bold text-purple-700 mb-4">{post.title}</h1>
        <p className="text-base text-gray-700 whitespace-pre-line">{post.content}</p>
        <p className="text-xs text-gray-500 mt-4">
          Posted on: {new Date(post.createdAt).toLocaleDateString()}
        </p>
      </div>

      {/* 📚 More Posts by Author */}
      {morePosts?.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            More posts by {post.author?.fullName}
          </h2>

          <div className="space-y-4">
            {morePosts.map((p) => (
              <div
                key={p._id}
                className="bg-gray-50 p-4 rounded shadow-sm border border-gray-200"
              >
                <h3 className="font-bold text-purple-600 text-lg">{p.title}</h3>
                <p className="text-sm text-gray-700">
                  {p.content.length > 100 ? p.content.slice(0, 100) + '...' : p.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PostDetails;
