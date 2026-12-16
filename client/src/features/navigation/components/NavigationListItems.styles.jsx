import { Link, List, ListItem, styled, Typography } from "@mui/material";

// A custom shouldForwardProp replaces MUI's default root filter, so keep excluding sx/as/theme/ownerState.
const STYLE_ONLY_PROPS = ["navListType", "currentUrl", "url", "sx", "as", "theme", "ownerState"];
const shouldForwardProp = (prop) => !STYLE_ONLY_PROPS.includes(prop);

export const StyledList = styled(List, { shouldForwardProp })(({ theme, navListType }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  marginBlock: navListType === "navigation-menu-footer" ? "0" : "2rem",
  paddingInline: navListType === "navigation-menu-footer" ? "0" : "1rem",

  [theme.breakpoints.up("lg")]: {
    flexDirection: navListType === "account-menu" || navListType === "navigation-menu-footer" ? "column" : "row",
    marginBlock: navListType === "account-menu" ? "2rem" : "0",

    justifyContent: "space-evenly",
  },
}));

export const StyledListItem = styled(ListItem, { shouldForwardProp })(({ theme, navListType, currentUrl, url }) => ({
  padding: ".5rem 1rem",
  borderRadius: "50px",
  marginBottom: "1rem",
  ...(navListType === "navigation-menu-footer" && {
    paddingInline: "0",
    marginBottom: "0",
  }),
  "&:hover": {
    transition: "all .3s ease-in-out",
    [theme.breakpoints.up("lg")]: {
      backgroundColor: "transparent",
    },
    "& a": {
      transition: "all .3s ease-in-out",
    },
  },

  // if account menu - aka the menu that opens when the user clicks the account icon
  ...(navListType !== "account-menu" && {
    [theme.breakpoints.up("lg")]: {
      display: navListType === "navigation-menu" ? "flex" : "",
      justifyContent: navListType === "navigation-menu" ? "space-evenly" : "",
      marginBottom: "0",
      marginInline: "2rem",
      ...(currentUrl === url && {
        background: "transparent",
      }),
    },
  }),

  // if current url is the same as the url - aka active link
  ...(currentUrl === url && {
    background: theme.palette.gradients.navItemActive,
    ...(navListType === "navigation-menu-footer" && {
      background: "transparent",
    }),
  }),
  // if current url is not the same as the url - aka inactive link
  ...(currentUrl !== url && {
    color: `${theme.palette.brand.navItemFaded} !important`,
    "& .inactive-link": {
      color: `${theme.palette.brand.navItemFadedHover} !important`,

      [theme.breakpoints.up("lg")]: {
        color: `${theme.palette.text.onPrimary} !important`,
      },
      textDecoration: "none !important",
      "&:hover": {
        transition: "all .3s ease-in-out",
        color: theme.palette.secondary.hover + " !important",
      },
    },
    // if navigation menu footer - aka the footer menu links
    ...(navListType === "navigation-menu-footer" && {
      "& .inactive-link": {
        color: `${theme.palette.text.onPrimary} !important`,
        "&:hover": {
          transition: "all .3s ease-in-out",
          color: theme.palette.secondary.hover + " !important",
        },
      },
    }),
  }),
}));

export const StyledNavigationLink = styled(Link, { shouldForwardProp })(({ theme, currentUrl, url, navListType }) => ({
  ...(currentUrl === url && {
    textDecoration: "underline !important",
  }),
  ...(navListType === "navigation-menu-footer" && {
    textDecoration: "none !important",
  }),
}));

export const StyledNavigationTypography = styled(Typography)(({ theme }) => ({
  fontSize: "16px",
}));
