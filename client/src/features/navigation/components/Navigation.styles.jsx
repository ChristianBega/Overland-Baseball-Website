import { AppBar, styled, Toolbar } from "@mui/material";
import { alpha } from "@mui/material/styles";

export const StyledToolbar = styled(Toolbar, {
  shouldForwardProp: (prop) => prop !== "currentTheme",
})(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  color: theme.palette.text.primary,
}));

export const StyledAppBar = styled(AppBar, {
  shouldForwardProp: (prop) => prop !== "isTransparent",
})(({ theme, isTransparent }) => ({
  background: theme.palette.gradients.primary,
  backdropFilter: "blur(10px)",
  padding: "1rem",
  boxShadow: `0 0 10px 5px ${alpha(theme.palette.common.black, 0.4)}`,
  [theme.breakpoints.up("lg")]: {
    padding: "1.5rem",
  },
  ...(isTransparent && {
    background: "transparent",
    backdropFilter: "none",
    boxShadow: "none",
  }),
}));
