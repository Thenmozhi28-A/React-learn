import { combineReducers, createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: {
  value: 0
  },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    }
  }
});

const addSlice =createSlice({
    name:"Add",
    initialState:{
        value:2
    },
    reducers:{
        add:(state)=>{
            state.value +=2;
        }
    }
});

const userSlice = createSlice({
  name: "login",
  initialState: {
    isLogIn: false
  },
  reducers: {
    toggleLogin: (state) => {
      state.isLogIn = !state.isLogIn;
    }
  }
});

export const { toggleLogin } = userSlice.actions;
export const { increment, decrement } = counterSlice.actions;
export const {add} = addSlice.actions;
 
// export default counterSlice.reducer;
// export default addSlice.reducer;

const rootReducer = combineReducers({
    counter:counterSlice.reducer,
    add:addSlice.reducer,
    toggleLogin:userSlice.reducer
})

export default rootReducer;