import { useState, useEffect } from "react";
import Loading from "../../components/Loading";
const Modal = ({ post }) => {
  const [isOpen, setIsOpen] = useState(false);
  const styles = {
    overlay: {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      background: "rgba(0, 0, 0, 0.6)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    modal: {
      background: "#fff",
      padding: "20px",
      borderRadius: "10px",
      width: "300px",
      textAlign: "center",
    },
  };
  return (
    <div>
      <button
        className="mt-2 px-4 py-2 bg-blue-500 rounded-xl shadow-xs text-white"
        onClick={() => setIsOpen(true)}
      >
        More
      </button>
      {isOpen && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
            <button
              className="mt-2 px-4 py-2 bg-red-500 rounded-xl shadow-xs text-white"
              onClick={() => setIsOpen(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
const ProductList = () => {
  const [posts, setPost] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=12")
      .then((res) => res.json())
      .then((posts) => {
        setPost(posts);
        setLoading(false);
      });
  }, []);
  return (
    <div className="relative z-10">
      <div className="flex items-center justify-center">
        <div className="bg-black shadow-lg p-8 w-auto h-auto inline-block text-center">
          <h2 className="text-6xl font-bold text-white mb-10">Product List</h2>
          <div className="text-left"></div>
          <div className="grid grid-cols-2 gap-4">
            {loading ? (
              <Loading />
            ) : (
              posts.map((value) => (
                <div className="p-4 rounded-2xl bg-white text-[#371313] shadow-2xs">
                  <div className="text-left text-sm">ID: {value.id}</div>
                  <hr />
                  <div className="text-2xl font-bold">{value.title}</div>
                  <p>{value.body.split(" ").slice(0, 15).join(" ") + " ..."}</p>
                  <Modal post={value} />
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductList;
