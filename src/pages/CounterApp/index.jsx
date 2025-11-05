import { useState } from "react";

const CounterApp = () => {
  const [number, setNumber] = useState(0);
  return (
    <>
      <div className="fixed inset-0 -z-10 bg-[url(https://i.pinimg.com/originals/0d/66/d5/0d66d535b703213826a7a14fa14876d9.gif)]" />
      <div className="relative z-10">
        <div className="flex items-center justify-center h-[calc(100vh-100px)]">
          <div className="bg-white shadow-lg rounded-2xl p-8 w-auto inline-block text-center">
            <h2 className="text-5xl font-bold mb-4">Counter App</h2>
            <p
              className={`text-2xl font-semibold ${
                number > 0
                  ? "text-green-600"
                  : number < 0
                  ? "text-red-600"
                  : "text-gray-600"
              }`}
            >
              {number}
            </p>
            <button
              className="m-4 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
              onClick={() => setNumber(number + 1)}
            >
              Tăng
            </button>
            <button
              className="m-4 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
              onClick={() => setNumber(number - 1)}
            >
              Giảm
            </button>
            <button
              className="m-4 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition"
              onClick={() => setNumber(0)}
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
export default CounterApp;
