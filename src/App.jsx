import "./App.css";
import Cart from "./components/Cart";
import CounterA from "./components/CounterA";
import CounterB from "./components/CounterB";
import TotalCounter from "./components/TotalCounter";
import UserList from "./components/UserList";

function App() {
  return (
    <>
      <h2 className="text-xl text-center font-bold mt-4">Redux toolkit</h2>
      <div>
        <CounterA />
        <CounterB />
      </div>
      <TotalCounter />

      <div>
        <Cart />
      </div>
      <div>
        <UserList />
      </div>
    </>
  );
}

export default App;
