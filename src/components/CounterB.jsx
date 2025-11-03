import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrementB, incrementB } from "../features/counter/counterSlice";

function CounterB() {
  const dispath = useDispatch();
  const countB = useSelector((state) => state.counter.countB);
  return (
    <div className="max-w-sm mx-auto mt-10 p-6 bg-white rounded-2xl shadow-lg text-center">
      <h2 className="text-2xl font-bold text-gray-700 mb-4">
        Counter B: <span className="text-green-600">{countB}</span>
      </h2>

      <div className="flex justify-center items-center gap-6">
        <button
          onClick={() => dispath(decrementB())}
          className="bg-red-500 hover:bg-red-600 text-white text-xl font-bold w-12 h-12 rounded-full shadow transition-transform active:scale-95"
        >
          −
        </button>

        <button
          onClick={() => dispath(incrementB())}
          className="bg-green-500 hover:bg-green-600 text-white text-xl font-bold w-12 h-12 rounded-full shadow transition-transform active:scale-95"
        >
          +
        </button>
      </div>
    </div>
  );
}

export default CounterB;
