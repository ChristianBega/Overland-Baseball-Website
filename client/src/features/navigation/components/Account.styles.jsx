import { IconButton, styled } from "@mui/material";

export const StyledAccountIconButton = styled(IconButton)(({ theme }) => ({
  color: theme.palette.text.secondary2,
  padding: ".5rem",
  border: `1px solid ${theme.palette.brand.glassBorder}`,
  backgroundColor: theme.palette.brand.glassBg,
}));

export const StyledAccountCloseButton = styled(IconButton)(({ theme }) => ({
  marginLeft: "auto",
}));
