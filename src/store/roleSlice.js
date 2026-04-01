import { createSlice } from "@reduxjs/toolkit";

const LS_KEY = "finflow_role";

function loadRole() {
  try { return localStorage.getItem(LS_KEY) || "admin"; } catch { return "admin"; }
}
function saveRole(r) {
  try { localStorage.setItem(LS_KEY, r); } catch {}
}

const roleSlice = createSlice({
  name: "role",
  initialState: { current: "admin" },  // hydrated client-side
  reducers: {
    setRole(state, action) {
      state.current = action.payload;
      saveRole(action.payload);
    },
    hydrateRole(state, action) {
      state.current = action.payload;
    },
  },
});

export const { setRole, hydrateRole } = roleSlice.actions;
export default roleSlice.reducer;

export const selectRole    = (s) => s.role.current;
export const selectIsAdmin = (s) => s.role.current === "admin";
