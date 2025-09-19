// import { createSlice } from "@reduxjs/toolkit";

// let userFromStorage = null;
// try {
//   const storedUser = localStorage.getItem("user");
//   if (storedUser) {
//     userFromStorage = JSON.parse(storedUser);
//   }
// } catch (error) {
//   console.error("Error parsing user from localStorage:", error);
//   localStorage.removeItem("user");
// }

// const initialState = {
//   loggedInUser: userFromStorage, 

// };

// const authSlice = createSlice({
//   name: "auth",
//   initialState,
//   reducers: {
//     loggedInUser: (state, action) => {
//       state.loggedInUser = action.payload;
//       localStorage.setItem("user", JSON.stringify(action.payload)); 
//     },
//     logoutUser: (state) => {
//       state.loggedInUser = null;
//       localStorage.removeItem("user"); 
//     },
   
//   },
// });

// export const { loggedInUser, logoutUser } =
//   authSlice.actions;
// export default authSlice.reducer;


import { createSlice } from "@reduxjs/toolkit";

// Load user from localStorage safely
let userFromStorage = null;
try {
  const storedUser = localStorage.getItem("user");
  if (storedUser) {
    userFromStorage = JSON.parse(storedUser);
  }
} catch (error) {
  console.error("Error parsing user from localStorage:", error);
  localStorage.removeItem("user");
}

const initialState = {
  loggedInUser: userFromStorage, // Holds the current user object or null
   registeredUser: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  
  reducers: {
    // Save user to Redux + localStorage
    loggedInUser: (state, action) => {
      state.loggedInUser = action.payload;
      try {
        localStorage.setItem("user", JSON.stringify(action.payload));
      } catch (error) {
        console.error("Failed to save user to localStorage:", error);
      }
    },
     registerUser: (state, action) => {
      state.registeredUser = action.payload;
    },

    // Remove user completely (logout)
    logoutUser: (state) => {
      state.loggedInUser = null;
      try {
        localStorage.removeItem("user");
      } catch (error) {
        console.error("Failed to remove user from localStorage:", error);
      }
    },

    // Just clear Redux state (keep localStorage intact)
    clearUser: (state) => {
      state.loggedInUser = null;
    },
  },
});

export const { loggedInUser, logoutUser, clearUser, registerUser } = authSlice.actions;
export default authSlice.reducer;
