import { useReducer } from "react";
import Counter from "./Counter";

const initialState = {
  a: 0,
  b: 0,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "incrementA":
      return { ...state, a: state.a + 1 };

    case "decrementA":
      return { ...state, a: state.a - 1 };

    case "incrementB":
      return { ...state, b: state.b + 1 };

    case "decrementB":
      return { ...state, b: state.b - 1 };

    case "reset":
      return initialState;

    default:
      return state;
  }
};

const App = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <h1>Double Counter</h1>

      <Counter
        title="A"
        count={state.a}
        onIncrement={() => dispatch({ type: "incrementA" })}
        onDecrement={() => dispatch({ type: "decrementA" })}
      />

      <Counter
        title="B"
        count={state.b}
        onIncrement={() => dispatch({ type: "incrementB" })}
        onDecrement={() => dispatch({ type: "decrementB" })}
      />

      <button onClick={() => dispatch({ type: "reset" })}>
        Reset Both
      </button>
    </div>
  );
};

export default App;