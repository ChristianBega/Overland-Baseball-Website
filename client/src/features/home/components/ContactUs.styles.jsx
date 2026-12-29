import { Grid } from "@mui/material";
import { styled } from "@mui/material/styles";

// MUI's outlined inputs have no fill when disabled, so add a grey one while the visitor is logged out.
export const StyledFieldsGrid = styled(Grid, {
  shouldForwardProp: (prop) => prop !== "isLoggedOut",
})(({ theme, isLoggedOut }) => ({
  ...(isLoggedOut && {
    "& .MuiOutlinedInput-root.Mui-disabled": {
      backgroundColor: theme.palette.action.disabledBackground,
    },
  }),
}));
