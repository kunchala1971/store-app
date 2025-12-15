const initialState = {
  count: 0,
  company: "KKCC INFO SYSTEMS",
  items: [
    { id: 1, name: "Shirt", price: 2000 },
    { id: 2, name: "Pants", price: 2500 },
    { id: 3, name: "Jeans", price: 4500 },
    { id: 4, name: "Jerkin", price: 1000 },
  ],
};
const reducer = (state = initialState, action) => {
  switch (action.type) {
    case "INCREMENT":
      return { ...state, count: state.count + 1 };
    case "DCREMENT":
      return { ...state, count: state.count - 1 };
    case "RESET":
      return { ...state, count: 0 };
    default:
      return state;
  }
};
export default reducer;
