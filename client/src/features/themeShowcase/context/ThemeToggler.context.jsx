import { CssBaseline, GlobalStyles } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import PropTypes from "prop-types";
import React, { createContext, useMemo, useState } from "react";
// Utils
import createAppTheme from "../../../utils/theme/createAppTheme";

export const ThemeToggleContext = createContext({
  currentTheme: "light",
  toggleTheme: () => {},
});

/** Provides the app theme. Mounted once, in `index.jsx`. Dark mode arrives in OV-143. */
export const ThemeToggleProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState("light");

  const toggleTheme = (themeName) => {
    setCurrentTheme(themeName);
  };

  const value = useMemo(() => ({ currentTheme, toggleTheme }), [currentTheme]);

  // Only the light theme exists until OV-143, so every mode builds it.
  const theme = useMemo(() => createAppTheme("light"), []);

  return (
    <ThemeToggleContext.Provider value={value}>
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
    </ThemeToggleContext.Provider>
  );
};

ThemeToggleProvider.propTypes = {
  children: PropTypes.node,
};
