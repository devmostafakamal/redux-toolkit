import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrementA, incrementA } from "../features/counter/counterSlice";

function CounterA() {
  const dispatch = useDispatch();
  const countA = useSelector((state) => state.counter.countA);
  return (
    <div className="max-w-sm mx-auto mt-10 p-6 bg-white rounded-2xl shadow-lg text-center">
      <h2 className="text-2xl font-bold text-gray-700 mb-4">
        Counter A: <span className="text-blue-600">{countA}</span>
      </h2>

      <div className="flex justify-center items-center gap-6">
        <button
          onClick={() => dispatch(decrementA())}
          className="bg-red-500 hover:bg-red-600 text-white text-xl font-bold w-12 h-12 rounded-full shadow transition-transform active:scale-95"
        >
          −
        </button>

        <button
          onClick={() => dispatch(incrementA())}
          className="bg-blue-500 hover:bg-blue-600 text-white text-xl font-bold w-12 h-12 rounded-full shadow transition-transform active:scale-95"
        >
          +
        </button>
      </div>
    </div>
  );
}

export default CounterA;
