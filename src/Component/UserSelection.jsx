

import { useState } from "react";
import { MessageSquare, Send } from "lucide-react";
import toast from "react-hot-toast";

function UserSelection({
  users,
  selectedUser,
  setSelectedUser,
  newComment,
  setNewComment,
  handlePost,
}) {
  const [isOpen, setIsOpen] = useState(false);

  const onSubmit = () => {
    if (!selectedUser) {
      toast.error("Please select a user!");
      return;
    }
    if (!newComment.trim()) {
      toast.error("Please write a comment before posting!");
      return;
    }
    handlePost();
    toast.success("Your comment has been posted 🎉");
    setNewComment("");
  };

  return (
    <div className="mx-auto bg-white p-6 rounded-xl shadow-md max-w-2xl">
      
      <div className="flex items-center gap-2 mb-4">
        <MessageSquare className="w-5 h-5 text-blue-600" />
        <h2 className="text-xl font-semibold text-gray-800">Add a Comment</h2>
      </div>

      
      <div className=" flex-col gap-4">
       
        <div className="relative">
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Select User
          </label>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-left flex justify-between items-center focus:outline-none"
          >
            {selectedUser ? selectedUser.name : "Choose a user to comment as..."}
            <span className="text-gray-500">▾</span>
          </button>

          {isOpen && (
            <div className="absolute mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto">
              {users.map((user) => {
                const FirstTwoLetterOfName = user.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase();

                return (
                  <div
                    key={user.id}
                    onClick={() => {
                      setSelectedUser(user);
                      setIsOpen(false);
                    }}
                    className="flex items-center gap-3 px-3 py-2 hover:bg-gray-100 cursor-pointer"
                  >
                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-r from-gray-800 to-gray-400 text-white font-bold">
                      {FirstTwoLetterOfName}
                    </div>

                  
                    <div className="flex flex-col">
                      <span className="font-medium text-gray-800">{user.name}</span>
                      <span className="text-sm text-gray-500">{user.company.name}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

     
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Your Comment
          </label>
          <input
            type="text"
            placeholder="Write your comment here..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="w-full h-[100px] border border-gray-300 rounded-lg px-3 py-4 text-sm sm:text-base focus:outline-none"
          />
        </div>

     <button
  onClick={onSubmit}
  className="inline-flex mt-4 mx-auto items-center gap-2 bg-blue-300 text-white px-3 py-3 rounded-md text-sm font-medium hover:bg-blue-400 transition-colors duration-200 shadow-sm"
>
  <Send className="w-4 h-4" />
  Post Comment
</button>


      </div>
    </div>
  );
}

export default UserSelection;
