import { alpha, keyframes, styled } from "@mui/material/styles";
import { Box, Button, ButtonBase, Divider, Typography } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const BADGE_TONES = {
  error: { paletteKey: "error", tint: 0.1 },
  info: { paletteKey: "primary", tint: 0.08 },
};

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

const cardSurface = (theme) => ({
  backgroundColor: theme.palette.background.paper,
  border: `1px solid ${theme.palette.divider}`,
});

// Stacked layout (page-level)
export const StyledStackedWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  padding: theme.spacing(4, 2),
  [theme.breakpoints.up("md")]: {
    padding: theme.spacing(6, 2),
  },
}));

export const StyledStackedCard = styled(Box)(({ theme }) => ({
  ...cardSurface(theme),
  width: "100%",
  maxWidth: 440,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
  gap: "14px",
  padding: "22px",
  borderRadius: "22px",
  [theme.breakpoints.up("sm")]: {
    padding: "32px",
  },
}));

// Badge in the middle column, retry control in the right one, so the two can never overlap.
export const StyledTopRow = styled(Box)(({ theme }) => ({
  alignSelf: "stretch",
  display: "grid",
  gridTemplateColumns: "1fr auto 1fr",
  columnGap: theme.spacing(1),
  alignItems: "start",
}));

export const StyledBadgeSlot = styled(Box)({
  gridColumn: 2,
  gridRow: 1,
});

// Corner retry control: a 44px touch target around a smaller pill. The negative margins pull the
// pill into the card's corner, 12px from the top and right edges.
export const StyledRetryButton = styled(ButtonBase)(({ theme }) => ({
  gridColumn: 3,
  gridRow: 1,
  justifySelf: "end",
  minHeight: 44,
  // Not a pixel value: the grid column must never shrink below the pill, or it slides over the badge.
  minWidth: "max-content",
  marginTop: -16,
  marginRight: -10,
  borderRadius: 999,
  [theme.breakpoints.up("sm")]: {
    marginTop: -26,
    marginRight: -20,
  },
  "&:hover > span:first-of-type": {
    backgroundColor: theme.palette.action.hover,
  },
  "&:active > span:first-of-type": {
    backgroundColor: theme.palette.action.selected,
  },
  "&.Mui-focusVisible > span:first-of-type": {
    outline: `2px solid ${theme.palette.primary.main}`,
    outlineOffset: 2,
  },
  '&[aria-disabled="true"]': {
    cursor: "default",
  },
}));

export const StyledRetryPill = styled("span")(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: theme.spacing(0.75),
  height: 32,
  padding: theme.spacing(0, 1.5),
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: 999,
  color: theme.palette.primary.main,
  fontFamily: theme.typography.fontFamily,
  fontSize: "0.875rem",
  fontWeight: 600,
}));

export const StyledRetryIcon = styled("span", {
  shouldForwardProp: (prop) => prop !== "isSpinning",
})(({ isSpinning }) => ({
  display: "inline-flex",
  "& svg": {
    fontSize: 18,
  },
  ...(isSpinning && {
    animation: `${spin} 0.8s linear infinite`,
    "@media (prefers-reduced-motion: reduce)": {
      animation: "none",
      opacity: 0.5,
    },
  }),
}));

// Inline layout (forms)
export const StyledInlineCard = styled(Box)(({ theme }) => ({
  ...cardSurface(theme),
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(1.5),
  padding: theme.spacing(2, 2.5),
  borderRadius: "18px",
}));

export const StyledInlineRow = styled(Box)(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  columnGap: theme.spacing(2),
  rowGap: theme.spacing(1.5),
}));

export const StyledInlineContent = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
  flex: "1 1 0",
  minWidth: 0,
}));

export const StyledInlineText = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(0.25),
  minWidth: 0,
}));

export const StyledInlineAction = styled(Button)(({ theme }) => ({
  flexShrink: 0,
  width: "100%",
  minHeight: 44,
  padding: theme.spacing(0.75, 3),
  borderRadius: "12px",
  backgroundColor: theme.palette.secondary.dark,
  color: theme.palette.common.white,
  textTransform: "none",
  fontSize: "1rem",
  "&:hover, &:focus-visible": {
    backgroundColor: theme.palette.secondary.dark,
  },
  [theme.breakpoints.up("xs2")]: {
    width: "auto",
  },
}));

// Shared by both layouts
export const StyledBadge = styled(Box, {
  shouldForwardProp: (prop) => prop !== "tone" && prop !== "isStacked",
})(({ theme, tone, isStacked }) => {
  const { paletteKey, tint } = BADGE_TONES[tone] || BADGE_TONES.error;
  const size = isStacked ? 56 : 48;
  return {
    flexShrink: 0,
    width: size,
    height: size,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: theme.palette[paletteKey].main,
    backgroundColor: alpha(theme.palette[paletteKey].main, tint),
    "& svg": {
      fontSize: isStacked ? 26 : 24,
    },
  };
});

export const StyledTitle = styled(Typography, {
  shouldForwardProp: (prop) => prop !== "isStacked",
})(({ theme, isStacked }) => ({
  margin: 0,
  fontFamily: "inherit",
  fontSize: isStacked ? "1.35rem" : "1.05rem",
  lineHeight: 1.3,
  fontWeight: 700,
  letterSpacing: 0,
  color: theme.palette.primary.main,
  textWrap: "balance",
}));

export const StyledMessage = styled(Typography)(({ theme }) => ({
  margin: 0,
  color: theme.palette.text.grey,
  lineHeight: 1.5,
}));

// "Technical details"
export const StyledDetails = styled(Box)({
  width: "100%",
});

export const StyledDetailsDivider = styled(Divider)(({ theme }) => ({
  marginBottom: theme.spacing(1),
}));

export const StyledDetailsToggle = styled(Button)(({ theme }) => ({
  minHeight: 44,
  padding: theme.spacing(0.75, 1.5),
  borderRadius: "8px",
  color: theme.palette.text.grey,
  fontSize: "0.875rem",
  whiteSpace: "nowrap",
  textTransform: "none",
  fontWeight: 500,
  letterSpacing: 0,
  "&:hover": {
    backgroundColor: theme.palette.action.hover,
  },
}));

export const StyledDetailsIcon = styled(ExpandMoreIcon, {
  shouldForwardProp: (prop) => prop !== "isOpen",
})(({ isOpen }) => ({
  transition: "transform .2s ease-in-out",
  transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
}));

export const StyledDetailsText = styled("pre")(({ theme }) => ({
  margin: theme.spacing(1, 0, 0),
  padding: theme.spacing(1.5),
  borderRadius: theme.shape.borderRadius * 2,
  backgroundColor: theme.palette.background.light,
  color: theme.palette.text.primary,
  fontFamily: "monospace",
  fontSize: "0.8125rem",
  whiteSpace: "pre-wrap",
  wordBreak: "break-word",
  textAlign: "left",
}));
