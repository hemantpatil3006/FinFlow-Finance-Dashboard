import { createSlice } from "@reduxjs/toolkit";

const LS = "finflow_theme";
function load() { try { return localStorage.getItem(LS) || "dark"; } catch { return "dark"; } }
function save(t) { try { localStorage.setItem(LS, t); } catch {} }

const themeSlice = createSlice({
  name: "theme",
  initialState: { mode: "dark" },
  reducers: {
    toggleTheme(state) {
      state.mode = state.mode === "dark" ? "light" : "dark";
      save(state.mode);
      if (typeof document !== "undefined") {
        document.documentElement.setAttribute("data-theme", state.mode);
      }
    },
    hydrateTheme(state, action) {
      state.mode = action.payload;
      if (typeof document !== "undefined") {
        document.documentElement.setAttribute("data-theme", action.payload);
      }
    },
  },
});

export const { toggleTheme, hydrateTheme } = themeSlice.actions;
export default themeSlice.reducer;
export const selectTheme   = (s) => s.theme.mode;
export const selectIsDark  = (s) => s.theme.mode === "dark";
