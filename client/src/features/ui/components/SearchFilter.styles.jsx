import { styled, alpha } from "@mui/material/styles";
import { Box, TextField, Stack, Menu } from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import SearchIcon from "@mui/icons-material/Search";
export const StyledSearchContainer = styled(Box)({
  width: "100%",
});
export const StyledQuickFiltersStack = styled(Stack)({
  marginBottom: "16px", // theme.spacing(2)
  flexWrap: "wrap",
  gap: "8px", // theme.spacing(1)
});
export const StyledSearchIcon = styled(SearchIcon)(({ theme }) => ({
  color: alpha(theme.palette.common.black, 0.54),
}));
export const StyledClearIcon = styled(ClearIcon)(({ theme }) => ({
  cursor: "pointer",
  color: alpha(theme.palette.common.black, 0.54),
  "&:hover": {
    color: alpha(theme.palette.common.black, 0.87),
  },
}));
export const StyledSearchField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    backgroundColor: theme.palette.background.subtle,
    border: `1px solid ${theme.palette.borders.light}`,
    borderRadius: "12px",
    "& .MuiOutlinedInput-notchedOutline": {
      border: "none",
    },
    "&:hover .MuiOutlinedInput-notchedOutline": {
      border: "none",
    },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      border: `1px solid ${theme.palette.secondary.main}`,
      borderRadius: "12px",
    },
    "& input": {
      padding: "8px 4px",
    },
  },
}));
export const StyledFilterMenu = styled(Menu)(({ theme }) => ({
  maxHeight: "200px",
  marginTop: "0.5rem",
  "& .MuiPaper-root": {
    boxShadow: `0 2px 8px ${alpha(theme.palette.common.black, 0.15)}`,
    minWidth: "150px",
  },
}));
export const StyledFilterStatusStack = styled(Stack)({
  marginTop: "8px", // theme.spacing(1)
});
export const StyledResultsCount = styled(Box)({
  marginLeft: "8px", // theme.spacing(1)
  fontSize: "0.875rem",
});
