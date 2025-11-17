const redux = require("redux");
const actionsType = {
  INCREMENT: "INCREMENT",
  DECREMENT: "DECREMENT",
};
const defaultState = { counter: 0 };
const counterReducer = (state = defaultState, action) => {
  switch (action.type) {
    case actionsType.INCREMENT:
      return { ...state, counter: state.counter + 1 };
    case actionsType.DECREMENT:
      return { ...state, counter: state.counter - 1 };
  }
  return state;
};

const store = redux.createStore(counterReducer);

const counterSubscriber = () => {
  const latestState = store.getState();
  console.log("LatestState: ", latestState);
};

store.subscribe(counterSubscriber);

console.log("initial state: ", store.getState());

store.dispatch({ type: actionsType.INCREMENT });
store.dispatch({ type: actionsType.INCREMENT });
store.dispatch({ type: actionsType.INCREMENT });
store.dispatch({ type: actionsType.INCREMENT });
store.dispatch({ type: actionsType.DECREMENT });
