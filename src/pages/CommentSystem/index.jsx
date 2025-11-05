import { useEffect, useState } from "react";
import Loading from "../../components/Loading";

const CommentSystem = () => {
  const [comments, setComments] = useState([]);
  const [cmt, setCmt] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/comments?postId=1")
      .then((res) => res.json())
      .then((posts) => {
        setComments(posts);
        setLoading(false);
      });
  }, []);
  const handleComment = (value) => {
    setComments([
      {
        postId: 1,
        id: Math.random().toString(36).substring(2, 10),
        name: "Bmin",
        email: "abc@gmail.com",
        body: value,
      },
      ...comments,
    ]);
    setCmt("");
  };
  const handleKeyDown = (event, value) => {
    if (event.key === "Enter" && value) {
      setComments([
        {
          postId: 1,
          id: Math.random().toString(36).substring(2, 10),
          name: "Bmin",
          email: "abc@gmail.com",
          body: value,
        },
        ...comments,
      ]);
      setCmt("");
    }
  };
  return (
    <>
      <div className="fixed inset-0 -z-10 bg-[url('https://rayhsublog.wordpress.com/wp-content/uploads/2016/02/planet-2-solved.gif')] bg-no-repeat bg-cover bg-center" />
      <div className="relative z-10">
        <div className="flex items-center justify-center min-h-[calc(100vh-100px)]">
          <div className="bg-white shadow-lg rounded-2xl p-8 w-auto inline-block text-center opacity-90">
            <h2 className="text-5xl font-bold mb-4">Comment system</h2>
            <input
              type="text"
              placeholder="Nhập nội dung..."
              value={cmt}
              onChange={(e) => setCmt(e.target.value)}
              onKeyDown={(e) => handleKeyDown(e, cmt)}
              className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 w-80"
            />
            <button
              className="p-3 bg-blue-500 ml-1 rounded-lg text-white hover:bg-blue-600"
              onClick={() => {
                handleComment(cmt);
              }}
            >
              Comment
            </button>
            <ul className="max-w-2xl mx-auto mt-8 space-y-4 text-left">
              {loading ? (
                <Loading/>
              ) : (
                comments.map((value) => (
                  <li className="flex items-start space-x-4 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition">
                    <img
                      src={`https://ui-avatars.com/api/?name=${value.name}&background=random`}
                      alt="Avatar"
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-gray-800">
                          {value.name}
                        </h3>
                        <span className="text-sm text-gray-500">
                          2 giờ trước
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mb-1">
                        {value.email}
                      </p>
                      <p className="text-gray-700 leading-relaxed">
                        {value.body}
                      </p>
                    </div>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default CommentSystem;
