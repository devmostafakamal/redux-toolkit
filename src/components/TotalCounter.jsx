import { useSelector } from "react-redux";

function TotalCounter() {
  const { countA, countB } = useSelector((state) => state.counter);
  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl shadow-lg text-center">
      <h2 className="text-2xl font-bold text-gray-700">
        Total Count:{" "}
        <span className="text-indigo-600 font-extrabold">
          {countA + countB}
        </span>
      </h2>

      <p className="text-sm text-gray-500 mt-2">
        (Sum of Counter A & Counter B)
      </p>
    </div>
  );
}

export default TotalCounter;
