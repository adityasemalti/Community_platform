import React, { useContext, useEffect, useState } from 'react';
import { Context } from '../context/Context';
import { Loader, X } from 'lucide-react';

const ProfilePage = () => {
  const { authUser, myPosts, createPost, logout, UpdateProfile } = useContext(Context);
  const [showModal, setShowModal] = useState(false);
  const [editModal, setEditModal] = useState(false);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const [profileData, setProfileData] = useState({
    fullName: '',
    email: '',
    bio: '',
  });

  // 🟢 Update form fields when authUser is available
  useEffect(() => {
    if (authUser) {
      setProfileData({
        fullName: authUser.fullName || '',
        email: authUser.email || '',
        bio: authUser.bio || '',
      });
    }
  }, [authUser]);

  const handlePostSubmit = async (e) => {
    e.preventDefault();
    if (!title || !content) return;
    await createPost({ title, content });
    setTitle('');
    setContent('');
    setShowModal(false);
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    await UpdateProfile(profileData);
    setEditModal(false);
  };

  if (!authUser) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-xl text-gray-500"><Loader className="animate-spin" /></p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      {/* Profile Card */}
      <div className="bg-white shadow-md rounded-xl p-8 max-w-md w-full mx-auto mb-10">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-purple-700 mb-1">{authUser.fullName}</h2>
          <p className="text-gray-600 text-lg font-semibold">{authUser.email}</p>
        </div>

        <div className="border-t border-gray-200 pt-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">About</h3>
          <p className="text-sm text-gray-600">
            {authUser.bio || "No bio provided. You can add one soon!"}
          </p>
        </div>

        <button
          onClick={() => setEditModal(true)}
          className="mt-6 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Edit Profile
        </button>
      </div>

      {/* My Posts Section */}
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-semibold text-purple-800">My Posts</h1>
          <div>
            <button
              onClick={() => setShowModal(true)}
              className="bg-purple-700 text-white px-4 py-2 rounded-lg hover:bg-purple-800"
            >
              Create Post +
            </button>

            <button
              onClick={() => logout()}
              className="bg-red-700 mx-3 text-white px-4 py-2 rounded-lg hover:bg-red-800"
            >
              Logout
            </button>
          </div>
        </div>

        {myPosts?.length === 0 ? (
          <p className="text-gray-500">You haven’t created any posts yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {myPosts.map((post) => (
              <div key={post._id} className="bg-white p-5 rounded-lg shadow">
                <h2 className="text-xl font-semibold text-gray-800">{post.title}</h2>
                <p className="text-sm text-gray-600 mt-2">{post.content}</p>
                <p className="text-xs text-gray-400 mt-3">
                  Posted on {new Date(post.createdAt).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create Post Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-[90%] max-w-lg relative">
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-red-500"
              onClick={() => setShowModal(false)}
            >
              <X size={24} />
            </button>
            <h2 className="text-2xl font-semibold mb-4 text-purple-700">Create a New Post</h2>
            <form onSubmit={handlePostSubmit}>
              <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border border-gray-300 p-2 rounded mb-4 focus:outline-purple-700"
              />
              <textarea
                placeholder="Content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={5}
                className="w-full border border-gray-300 p-2 rounded mb-4 resize-none focus:outline-purple-700"
              ></textarea>
              <button
                type="submit"
                className="bg-purple-700 text-white px-4 py-2 rounded hover:bg-purple-800"
              >
                Post
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Edit Profile Modal */}
      {editModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-[90%] max-w-lg relative">
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-red-500"
              onClick={() => setEditModal(false)}
            >
              <X size={24} />
            </button>
            <h2 className="text-2xl font-semibold mb-4 text-blue-700">Edit Profile</h2>
            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <input
                type="text"
                value={profileData.fullName}
                onChange={(e) => setProfileData({ ...profileData, fullName: e.target.value })}
                placeholder="Full Name"
                className="w-full border border-gray-300 p-2 rounded focus:outline-blue-700"
              />
              <input
                type="email"
                value={profileData.email}
                onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                placeholder="Email"
                className="w-full border border-gray-300 p-2 rounded focus:outline-blue-700"
              />
              <textarea
                value={profileData.bio}
                onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                placeholder="Bio"
                rows={4}
                className="w-full border border-gray-300 p-2 rounded resize-none focus:outline-blue-700"
              ></textarea>
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Update
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
