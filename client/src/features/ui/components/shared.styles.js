// MUI
import { alpha } from "@mui/material/styles";

// Common styles for all input fields
// Todo: rename this to inputStyles so it's more clear what it's for
export const getCommonInputStyles = (theme) => ({
  width: "100%",
  padding: "8px 12px",
  border: `1px solid ${theme.palette.borders.light}`,
  backgroundColor: theme.palette.common.white,
  color: alpha(theme.palette.common.black, 0.87),
  fontSize: "14px",
  outline: "none",
  borderRadius: "8px",
  transition: "border-color 0.2s ease",

  "&:hover": {
    borderColor: theme.palette.common.black,
  },
  "&:focus": {
    borderColor: theme.palette.brand.focusBlue,
    borderWidth: "2px",
  },
  // why is placeholder styling not applying to the input field?
});

// Common label styles
export const getCommonLabelStyles = (theme) => ({
  color: alpha(theme.palette.common.black, 0.6),
  fontSize: "14px",
  fontWeight: 400,
  lineHeight: 1.4375,
  marginBottom: "4px",
});

// Specific input type variations
export const getInputVariants = (theme) => ({
  datetime: {
    "&::-webkit-calendar-picker-indicator": {
      opacity: 0.6,
      cursor: "pointer",
      transition: "opacity 0.2s ease",
    },
    "&::-webkit-calendar-picker-indicator:hover": {
      opacity: 1,
    },
  },
  date: {
    "&::-webkit-calendar-picker-indicator": {
      opacity: 0.6,
      cursor: "pointer",
      transition: "opacity 0.2s ease",
    },
    "&::-webkit-calendar-picker-indicator:hover": {
      opacity: 1,
    },
  },
  time: {
    "&::-webkit-calendar-picker-indicator": {
      opacity: 0.6,
      cursor: "pointer",
      transition: "opacity 0.2s ease",
    },
    "&::-webkit-calendar-picker-indicator:hover": {
      opacity: 1,
    },
  },
  numeric: {
    "&::-webkit-inner-spin-button": {
      opacity: 0.6,
      cursor: "pointer",
    },
    "&::-webkit-outer-spin-button": {
      opacity: 0.6,
      cursor: "pointer",
    },
  },
  textarea: {
    minHeight: "120px",
    resize: "vertical",
  },
  select: {
    appearance: "none",
    paddingRight: "32px", // Space for dropdown icon
  },
  checkbox: {
    width: "auto",
    cursor: "pointer",
    marginRight: "8px",
  },
  file: {
    cursor: "pointer",
    "&::file-selector-button": {
      padding: "6px 12px",
      border: `1px solid ${theme.palette.borders.light}`,
      borderRadius: "4px",
      backgroundColor: "transparent",
      marginRight: "8px",
      cursor: "pointer",
    },
  },
  // Add more variants as needed
});

// Helper function to merge styles
export const mergeStyles = (baseStyles, variantStyles, customStyles) => ({
  ...baseStyles,
  ...variantStyles,
  ...customStyles,
});
