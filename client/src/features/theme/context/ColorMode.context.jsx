import { CssBaseline, GlobalStyles } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import PropTypes from "prop-types";
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
// Utils
import createAppTheme from "../../../utils/theme/createAppTheme";

export const COLOR_MODE_STORAGE_KEY = "ov-color-mode";
const MODES = ["light", "dark"];
const DARK_QUERY = "(prefers-color-scheme: dark)";

/** The saved choice, or null when the visitor has not picked one (or storage is unavailable). */
const readSavedMode = () => {
  try {
    const saved = window.localStorage.getItem(COLOR_MODE_STORAGE_KEY);
    return MODES.includes(saved) ? saved : null;
  } catch {
    return null;
  }
};

const getSystemMode = () => {
  try {
    return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
  } catch {
    return "light";
  }
};

export const ColorModeContext = createContext({
  mode: "light",
  setMode: () => {},
  toggleMode: () => {},
});

/**
 * Provides the app theme and the color mode. Mounted once, in `index.jsx`.
 * First visit follows `prefers-color-scheme` (and keeps following it while nothing is saved);
 * a choice made with the nav toggle is saved to localStorage and wins over the OS setting.
 * `index.html` applies the same rule before React loads, so a reload does not flash.
 */
export const ColorModeProvider = ({ children }) => {
  const [savedMode, setSavedMode] = useState(readSavedMode);
  const [systemMode, setSystemMode] = useState(getSystemMode);
  const mode = savedMode || systemMode;

  useEffect(() => {
    let query;
    try {
      query = window.matchMedia(DARK_QUERY);
    } catch {
      return undefined;
    }
    const onChange = (event) => setSystemMode(event.matches ? "dark" : "light");
    query.addEventListener?.("change", onChange);
    return () => query.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.colorMode = mode;
    document.documentElement.style.colorScheme = mode;
  }, [mode]);

  const setMode = useCallback((nextMode) => {
    if (!MODES.includes(nextMode)) return;
    setSavedMode(nextMode);
    try {
      window.localStorage.setItem(COLOR_MODE_STORAGE_KEY, nextMode);
    } catch {
      // Storage blocked (private mode, quota): the choice lasts for this visit only.
    }
  }, []);

  const toggleMode = useCallback(() => setMode(mode === "dark" ? "light" : "dark"), [mode, setMode]);

  const value = useMemo(() => ({ mode, setMode, toggleMode }), [mode, setMode, toggleMode]);
  const theme = useMemo(() => createAppTheme(mode), [mode]);

  return (
    <ColorModeContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <GlobalStyles
          styles={{
            ":root": {
              "--ov-scrollbar-track": theme.palette.scrollbar.track,
              "--ov-scrollbar-track-shadow": theme.palette.scrollbar.trackShadow,
              "--ov-scrollbar-thumb": theme.palette.scrollbar.thumb,
              "--ov-scrollbar-thumb-hover": theme.palette.scrollbar.thumbHover,
            },
            body: { background: theme.palette.background.default },
          }}
        />
        {children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
};

ColorModeProvider.propTypes = {
  children: PropTypes.node,
};

/** `{ mode, setMode, toggleMode }` for the current color mode. */
export const useColorMode = () => useContext(ColorModeContext);
