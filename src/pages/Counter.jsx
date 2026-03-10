import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, add, toggleLogin } from "../features/counterSlice";

function App() {
  const count = useSelector((state) => state.counter.value);
  const addValue = useSelector((state) => state.add.value);
  const log = useSelector((state) => state.toggleLogin.isLogIn);

  const dispatch = useDispatch();

  return (
    <div className="flex flex-col justify-center items-center min-h-screen">
      <h1 className="text-2xl font-bold">Count: {count}</h1>
      <div className="flex gap-4 mt-8">
        <button className="border p-2 w-30" onClick={() => dispatch(increment())}>+</button>
        <button className="border p-2 w-30" onClick={() => dispatch(decrement())}>-</button>
      </div>
      <div>
        <p className="text-2xl font-bold mt-10">Increment: {addValue}</p>
        <button className="border p-2 w-30 mt-3" onClick={() => dispatch(add())}>Add</button>
      </div>
      <div>
        <p className="text-2xl font-bold mt-10">
          Status: {log ? "Logged In" : "Logged Out"}
        </p>

        <button
          className="border p-2 w-30 mt-3"
          onClick={() => dispatch(toggleLogin())}
        >
          {log ? "Logout" : "Login"}
        </button>

      </div>
    </div>
  );
}

export default App;
