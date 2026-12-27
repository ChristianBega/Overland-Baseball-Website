import { styled } from "@mui/material";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useContext } from "react";
import { BrowserRouter as Router } from "react-router-dom";

import { FooterNavigation } from "./features/navigation";
import { ThemeToggleContext, ThemeToggleProvider } from "./features/themeShowcase/context/ThemeToggler.context";
import AppRoutes from "./routes.jsx";

const queryClient = new QueryClient();

// Fixed, so it never shifts the layout; clipped to 1px until it has focus.
const StyledSkipLink = styled("a")(({ theme }) => ({
  position: "fixed",
  top: 0,
  left: 0,
  zIndex: theme.zIndex.tooltip + 1,
  padding: theme.spacing(1.5, 2),
  color: theme.palette.common.black,
  backgroundColor: theme.palette.common.white,
  "&:not(:focus)": {
    width: "1px",
    height: "1px",
    padding: 0,
    overflow: "hidden",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
  },
}));

// Looks up `main` on click because each page renders its own, with its own id.
const handleSkipToMain = (event) => {
  event.preventDefault();
  const main = document.querySelector("main");
  if (!main) return;
  if (!main.hasAttribute("tabindex")) main.tabIndex = -1;
  main.focus();
  main.scrollIntoView();
};

function App() {
  const { currentTheme } = useContext(ThemeToggleContext);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeToggleProvider theme={currentTheme}>
        <Router>
          <StyledSkipLink href="#main-content" onClick={handleSkipToMain}>
            Skip to main content
          </StyledSkipLink>
          <AppRoutes />
          <FooterNavigation />
        </Router>
      </ThemeToggleProvider>
    </QueryClientProvider>
  );
}

export default App;
