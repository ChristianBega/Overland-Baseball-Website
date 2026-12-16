import { Drawer, styled } from "@mui/material";
import { alpha } from "@mui/material/styles";

export const StyledDrawerMenu = styled(Drawer)(({ theme }) => ({
  background: alpha(theme.palette.common.black, 0.4),
  width: "100%",
  "& .MuiDrawer-paper": {
    width: "350px",
    maxWidth: "100%",
  },
}));
