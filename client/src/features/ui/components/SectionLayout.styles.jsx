import { styled } from "@mui/material/styles";
import SectionLayout from "./SectionLayout";

export const StyledSectionLayoutWrapper = styled(SectionLayout)(({ theme }) => ({
  backgroundColor: theme.palette.background.subtle,
  paddingTop: theme.spacing(6),
  paddingBottom: theme.spacing(6),
  borderRadius: "20px",
  border: `1px solid ${theme.palette.borders.section}`,
}));
