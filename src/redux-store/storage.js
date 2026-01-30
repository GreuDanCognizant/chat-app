export default function createStore(reducer, initialState) {
  let state = initialState;
  const listeners = [];

  return {
    getState() {
      return state;
    },

    dispatch(action) {
      state = reducer(state, action);

      localStorage.setItem("appState", JSON.stringify(state));

      listeners.forEach(fn => fn());
    },

    subscribe(fn) {
      listeners.push(fn);
      fn();
    }
  };
}
