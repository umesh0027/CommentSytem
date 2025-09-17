

function PostSelectedButton({ sortOrder, setSortOrder,posts }) {
 const totalComments = posts.reduce(
  (acc, post) => acc + (post.comments?.length || 0) + 1,
  0
);
    
  return (
    <div className="flex flex-wrap justify-end mb-6 gap-3">
 

      <div className="text-gray-700 text-[16px] lg:text-3xl font-bold mt-2 sm:mt-0 text-left lg:text-right">
  Comments ({totalComments})
</div>


    
      <button
        onClick={() => setSortOrder("old")}
        className={`px-5 py-2.5 rounded-lg text-sm sm:text-base font-medium transition-colors duration-200 shadow-sm
          ${
            sortOrder === "old"
              ? "bg-blue-400 text-white hover:bg-gray-800"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
      >
        Old Posts
      </button>

     
      <button
        onClick={() => setSortOrder("new")}
        className={`px-5 py-2.5 rounded-lg text-sm sm:text-base font-medium transition-colors duration-200 shadow-sm
          ${
            sortOrder === "new"
              ? "bg-blue-400 text-white hover:bg-gray-800"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
      >
        New Posts
      </button>
    </div>
  );
}

export default PostSelectedButton;
