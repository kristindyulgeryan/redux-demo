const redux = require("redux");

const countReducer = (state = { counter: 0 }, action) => {
  if (action.type === "increment") {
    return {
      counter: state.counter + 1,
    };
  }

  if (action.type === "decrement") {
    return {
      counter: state.counter - 1,
    };
  }

  return state;
};

const store = redux.createStore(countReducer);

const counterSubsciber = () => {
  const latestState = store.getState();
  console.log(latestState);
};

store.subscribe(counterSubsciber);

store.dispatch({ type: "increment" }); // action of dispatch is increment with type

store.dispatch({ type: "decrement" });
