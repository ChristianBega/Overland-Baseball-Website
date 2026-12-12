/** Styled Box that wraps every form; render it with `component="form"` and `onSubmit`. */
import { Box, styled } from "@mui/material";
import PropTypes from "prop-types";

export const StyledForm = styled(Box)(({ theme }) => ({
  maxWidth: "800px",
  margin: "auto",
  padding: "24px",
  borderRadius: "20px",
  backgroundColor: theme.palette.background.subtle,
  border: `1px solid ${theme.palette.borders.section}`,

  // You can add theme-based variations
  [theme.breakpoints.down("md")]: {
    padding: "16px",
    borderRadius: "16px",
  },
}));

StyledForm.propTypes = {
  component: PropTypes.elementType,
  onSubmit: PropTypes.func,
  children: PropTypes.node,
};
