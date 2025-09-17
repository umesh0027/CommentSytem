


import React, { useState } from "react";
import { postsData, usersData } from "./data";
import PostSelectedButton from "./Component/PostSelectedButton";
import UserSelection from "./Component/UserSelection";
import AllPost from "./Component/AllPost";

function App() {

   const postsWithCompany = postsData.map((post) => {
    const user = usersData.find((u) => u.email === post.email);
    return {
      ...post,
      company: user ? user.company.name : "Unknown",
      comments: [],
    };
  });
  const [posts, setPosts] = useState(postsWithCompany);
  const [users] = useState(usersData);
  const [selectedUser, setSelectedUser] = useState(null);
  const [newComment, setNewComment] = useState("");
  const [sortOrder, setSortOrder] = useState("old");

  const handlePost = () => {
    if (!selectedUser || !newComment.trim()) return;

    
    const newPost = {
      id: posts.length + 1,
      postId: 1,
      name: selectedUser.name,
      email: selectedUser.email,
      body: newComment,
      company: selectedUser.company.name ,
      comments: []
    };
    setPosts([...posts, newPost]);
    setNewComment("");
  };

  const sortedPosts = [...posts].sort((a, b) => {
    if (sortOrder === "old") {
      return a.id - b.id;
    } else {
      return b.id - a.id;
    }
  });

  return (
    <div className="min-h-screen bg-gray-50">
     
      <header className="text-center pt-10 px-4">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-3">
          Comment System
        </h1>
        <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
          Share your thoughts and engage with the community. Join the
          conversation below!
        </p>
      </header>

      
      <main className="mt-8 flex justify-center px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-3xl space-y-6">
         
          <UserSelection
            users={users}
            selectedUser={selectedUser}
            setSelectedUser={setSelectedUser}
            newComment={newComment}
            setNewComment={setNewComment}
            handlePost={handlePost}
          />

        
          <PostSelectedButton
            sortOrder={sortOrder}
            setSortOrder={setSortOrder}
            posts={posts}
          />

      
          <AllPost sortedPosts={sortedPosts}  />
        </div>
      </main>
    </div>
  );
}

export default App;
