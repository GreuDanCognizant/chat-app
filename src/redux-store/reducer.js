export default function reducer(state, action) {
  switch (action.type) {

    case "TOGGLE_BUTTON":
      return {
        ...state,
        buttonActive: !state.buttonActive
    };

    case "ADD_SESSION": 
        return {
         ...state,
        historySessions: [...state.historySessions, action.payload] 
    };

    default:
      return state;
  }
}
