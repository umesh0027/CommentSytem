


function PostItem({ post }) {
  const FirstTwoLetterOfName = (post.name || "")
    .split(" ")
    .map((name) => name[0] || "")
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="p-4 border border-gray-200 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col sm:flex-row gap-4">
      
      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-r from-gray-800 to-gray-400 text-white font-bold text-lg flex-shrink-0 shadow-md">
        {FirstTwoLetterOfName}
      </div>

     
      <div className="flex flex-col w-full">
       
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0">
          <div className="flex flex-col">
            <span className="font-semibold text-gray-800 text-base sm:text-lg">
              {post.name}
            </span>
            <span className="text-sm text-gray-500 truncate max-w-full">
              {post.email}
            </span>
          </div>
          <span className="text-sm text-gray-500 font-medium truncate max-w-full sm:text-right mt-1 sm:mt-0">
            {post.company}
          </span>
        </div>

      
        <p className="text-gray-700 mt-2 text-sm sm:text-base leading-relaxed">
          {post.body}
        </p>
      </div>
    </div>
  );
}

export default PostItem;
