import { alpha } from "@mui/material/styles";

/**
 * Theme options for one mode. All colors come from `palette` (see `palette.js`); build the theme with
 * `createAppTheme(mode)`, never by calling this directly.
 */
export const getThemeOptions = (palette) => ({
  palette,
  breakpoints: {
    values: {
      xs: 0,
      formHeader: 404,
      mobileLg: 425,
      xs2: 550,
      sm: 600,
      heroSvg: 662,
      rosterDataTable: 687,
      eventCalendar: 700,
      tablet: 768, // xxxx
      md: 900,
      laptop: 1024,
      lg: 1200,
      xl: 1400,
      xxl: 1600,
      xxxl: 1800,
      xxxxl: 2000,
    },
  },
  typography: {
    fontFamily: "Work Sans",
    h1: {
      // fontFamily: "Anuphan, serif",
      letterSpacing: ".2rem",
      fontSize: "2.25rem", // 36px
      lineHeight: "2.5rem",

      // marginBlock: "2rem",
      "@media (min-width: 600px)": {
        fontSize: "2.625rem", // 42px
        lineHeight: "3.125rem",
      },
      "@media (min-width: 900px)": {
        fontSize: "3.625rem", // 58px
        lineHeight: "4.0625rem",
      },
    },
    h2: {
      fontWeight: "600",
      fontFamily: "Anuphan, serif",
      letterSpacing: ".175rem",
      color: palette.text.heading,
      fontSize: "1.875rem", // 30px (mobile)
      lineHeight: "1.3", // Better line height ratio
      marginBottom: "1.375rem",
      "@media (min-width: 600px)": {
        fontSize: "2.25rem", // 36px (tablet)
        lineHeight: "2.75rem", // 44px
      },
      "@media (min-width: 900px)": {
        fontSize: "2.5rem", // 40px (desktop)
        lineHeight: "3rem", // 48px
      },
    },
    // h2: {
    //   fontWeight: "600",
    //   textTransform: "uppercase",
    //   fontFamily: "Anuphan, serif",
    //   letterSpacing: ".2rem",
    //   fontSize: "2rem", // 30px
    //   marginBottom: "1.375rem",
    //   // marginBlock: "1rem",
    //   "@media (min-width: 600px)": {
    //     fontSize: "2.25rem", // 36px
    //     lineHeight: "2.25rem",
    //   },
    //   "@media (min-width: 900px)": {
    //     fontSize: "2.5rem", // 40px
    //     lineHeight: "2.9375rem",
    //   },
    // },
    h3: {
      color: palette.text.heading,
      fontWeight: "600",
      fontFamily: "Anuphan, serif",
      fontSize: "1.25rem", // 20px (mobile)
      letterSpacing: ".075rem",

      // letterSpacing: ".05rem",
      lineHeight: "1.5",
      "@media (min-width: 600px)": {
        fontSize: "1.375rem", // 22px (tablet)
        lineHeight: "1.875rem", // 30px
      },
      "@media (min-width: 900px)": {
        fontSize: "1.5625rem", // 25px (desktop - golden ratio from 40px)
        lineHeight: "2.125rem", // 34px
      },
    },
    // h3: {
    //   fontWeight: "600",
    //   fontFamily: "Anuphan, serif",
    //   fontSize: "1.625rem", // 26px
    //   // textTransform: "none",
    //   letterSpacing: ".1rem",
    //   "@media (min-width: 600px)": {
    //     fontSize: "1.75rem", // 28px
    //     lineHeight: "2.25rem",
    //   },
    //   "@media (min-width: 900px)": {
    //     fontSize: "2rem", // 32px
    //     lineHeight: "2.5rem",
    //   },
    // },
    h4: {
      fontFamily: "Anuphan, serif",
      fontSize: "1.25rem",
      fontWeight: "600",
      letterSpacing: ".1rem",
      lineHeight: "1.75rem", // Adjusted for clarity

      "@media (min-width: 600px)": {
        fontSize: "1.375rem", // 22px
        lineHeight: "2rem",
      },
      "@media (min-width: 900px)": {
        fontSize: "1.75rem", // 28px
        lineHeight: "2.125rem",
      },
    },
    h5: {
      marginBottom: ".5rem",
      fontFamily: "Anuphan, serif",
      fontSize: "1rem", // 16px
      letterSpacing: ".05rem",
      fontWeight: "500",
      "@media (min-width: 600px)": {
        fontSize: "1.125rem", // 18px
        lineHeight: "1.75rem",
      },
      "@media (min-width: 900px)": {
        fontSize: "1.5rem", // 24px
        lineHeight: "1.875rem",
      },
    },
    h6: {
      fontWeight: "500",
      fontFamily: "Anuphan, serif",
      fontSize: "0.875rem", // 14px
      letterSpacing: ".05rem",
      "@media (min-width: 600px)": {
        fontSize: "1rem", // 16px
        lineHeight: "1.25rem",
      },
      "@media (min-width: 900px)": {
        fontSize: "1.25rem", // 20px
        lineHeight: "1.625rem",
      },
    },
    p: {
      color: palette.text.body,
      fontWeight: "300",
      fontFamily: "Work Sans",
      fontSize: "16px",
      lineHeight: "28px",
      marginBottom: "1.25rem",
      "@media (min-width: 600px)": {
        lineHeight: "28px",
      },
    },

    small: {
      fontSize: "12px",
      display: "flex",
      gap: ".1rem",
    },
    button: {
      fontFamily: "Work Sans",
      fontWeight: "600",
      textTransform: "uppercase",
      fontSize: "14px",
    },
    buttonText: {
      fontFamily: "Work Sans",
      fontWeight: "600",
      fontSize: "14px",
      textTransform: "uppercase",
    },
    subtitle1: {
      fontFamily: "Work Sans",
      fontSize: "16px",
      lineHeight: "26px",
    },
    subtitle2: {
      fontFamily: "Work Sans",
      fontSize: "14px",
      lineHeight: "24px",
    },

    ellipsis: {
      fontSize: "12px",
      gap: ".1rem",
      textOverflow: "ellipsis",
      overflow: "hidden",
      whiteSpace: "nowrap",
      maxWidth: "80px",
    },

    input: {
      fontFamily: "Work Sans",
      fontSize: "16px",
    },
    formLabel: {
      fontFamily: "Work Sans",
      fontWeight: "500",
      fontSize: "14px",
    },
    formHelperText: {
      fontFamily: "Work Sans",
      fontSize: "12px",
      lineHeight: "18px",
    },
  },
  components: {
    // MuiFormHelperText: {
    //   styleOverrides: {
    //     root: {
    //       marginTop: 3,
    //     },
    //   },
    // },
    MuiList: {
      styleOverrides: {
        root: {
          // paddingInline: "1rem",
          padding: "0",
        },
      },
    },
    MuiListItem: {
      styleOverrides: {
        root: {
          padding: "0",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          ":hover": {
            cursor: "pointer",
          },
          transition: "all .3s ease-In-Out",
          fontWeight: "600",
          borderRadius: "8px",
          letterSpacing: ".025rem",
          textTransform: "capitalize",
          fontFamily: "Work Sans",
        },

        outlinedPrimary: {
          "&:hover": {
            boxShadow: `0px 0px 10px 0px ${palette.brand.blueGlow}`,
          },
        },
        outlinedSecondary: {
          border: `1px solid ${palette.brand.kellyBorder}`,
          "&:hover": {
            background: palette.brand.hoverTint,
            boxShadow: `0px 0px 10px 0px ${palette.brand.kellyGlow}`,
          },
        },
        containedPrimary: {
          "&:hover": {
            boxShadow: `0px 0px 10px 0px ${palette.brand.blueGlowStrong}`,
            backgroundColor: palette.brand.navyHover,
          },
        },
        containedSecondary: {
          color: palette.text.onSecondary,
          "&:hover": {
            boxShadow: `0px 0px 10px 0px ${palette.brand.kellyGlow}`,
            backgroundColor: palette.secondary.main,
          },
        },
        alternativeSignIn: {
          border: `1px solid ${palette.borders.input}`,
          boxShadow: `inset 2px 4px 12px ${alpha(palette.common.black, 0.25)}`,
          // "&:hover": {
          // },
        },
        pillShapeActive: {
          color: `${palette.text.onSecondary} !important`,
          backgroundColor: palette.secondary.main,
          border: `1px solid ${palette.secondary.main}`,
          borderRadius: "50px",
          "&:hover": {
            backgroundColor: palette.brand.kellyTint,
            border: `1px solid ${palette.brand.kellyTintBorder}`,
          },
        },
        pillShapeInactive: {
          color: `${palette.text.grey} !important`,
          backgroundColor: palette.background.paper,
          border: "1px solid transparent",
          borderRadius: "50px",
        },
        sizeSmall: {
          fontSize: "14px",

          padding: "6px 12px",
          maxWidth: "100px",
        },
        sizeMedium: {
          fontSize: "16px",
          minWidth: "115px",
          minHeight: "30px",
        },
        sizeLarge: {
          fontSize: "16px",
          minWidth: "150px",
          minHeight: "40px",
        },
        sizeCircle: {
          borderRadius: "50%",
          minHeight: "24px",
          minWidth: "24px",
          padding: "1rem",
          height: "24px",
          width: "24px",
        },
        sizeCard: {
          padding: "4px 10px",
          maxWidth: "180px",
          fontWeight: "300",
          fontSize: "14px",
          lineHeight: "18px",
          "& svg": {
            fontSize: "14px",
          },
          "@media (min-width: 600px)": {
            fontSize: "14px",
            "& svg": {
              fontSize: "1rem",
            },
          },
          "@media (min-width: 900px)": {
            maxWidth: "190px",
            // padding: "8px 12px",
            fontSize: "12px",
            "& svg": {
              fontSize: "1rem",
            },
          },
        },
        minimal: {
          backgroundColor: palette.background.control,
          border: `1px solid ${palette.borders.card}`,
          borderRadius: "20px",
          padding: "8px 16px",
          fontSize: "14px",
          lineHeight: "14px",
          fontWeight: "500",
          textTransform: "none",
          display: "flex",
          alignItems: "center",
          "&:hover": {
            background: palette.brand.hoverTint,
            boxShadow: `0px 0px 10px 0px ${palette.brand.kellyGlow}`,
            backgroundColor: palette.secondary.main,
            color: palette.text.onSecondary,
            transition: "all .3s ease-in-out",
          },
        },
        minimalSmall: {
          backgroundColor: palette.background.control,
          border: `1px solid ${palette.borders.card}`,
          borderRadius: "20px",
          padding: "8px",
          fontSize: "12px !important",
          lineHeight: "12px",
          fontWeight: "500",
          textTransform: "none",
          display: "flex",
          alignItems: "center",
          "&:hover": {
            background: palette.brand.hoverTint,
            boxShadow: `0px 0px 10px 0px ${palette.brand.kellyGlow}`,
            backgroundColor: palette.secondary.main,
            color: palette.text.onSecondary,
            transition: "all .3s ease-in-out",
          },
        },
        circle: {
          borderRadius: "50%",
          padding: "0px",
          fontSize: "14px",
          lineHeight: "14px",
          fontWeight: "500",
          backgroundColor: palette.background.control,
          border: `1px solid ${palette.borders.card}`,
          minHeight: "45px !important",
          minWidth: "45px !important",
          maxHeight: "45px !important",
          maxWidth: "45px !important",
          "&:hover": {
            background: palette.brand.hoverTint,
            boxShadow: `0px 0px 10px 0px ${palette.brand.kellyGlow}`,
            backgroundColor: palette.secondary.main,
            color: palette.text.onSecondary,
            transition: "all .3s ease-in-out",
          },
        },
      },
    },
    MuiModal: {
      styleOverrides: {
        root: {
        },
      },
    },
    MuiBackdrop: {
      styleOverrides: {
        root: {
          backgroundColor: "transparent !important",
          // opacity: -0.,
          // display: "none",
        },
      },
    },

    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: palette.text.label,
          marginTop: "0px",
          fontSize: "16px",
        },
        filled: {
          top: "-10px",
          "&.MuiInputLabel-shrink": {
            left: "-16px",
            top: "-16px",
            padding: "0px 8px",
            borderRadius: "4px",
          },
        },
        outlined: {
          top: "-10px",
          "&.Mui-focused": {
            top: "5px",
          },
          "&.MuiInputLabel-shrink": {
            top: "0px",
            left: "-3px",
          },
        },
        standard: {
          "&.Mui-focused": {
            fontSize: "16px",
            top: "4px",
          },
          "&.MuiInputLabel-shrink": {
            fontSize: "16px",
            top: "6px",
          },
        },
      },
    },

    MuiCssBaseline: {
      styleOverrides: {
        body: {
          "& input::placeholder, & textarea::placeholder, & select::placeholder": {
            color: `${palette.text.placeholder} !important`,
            opacity: "1 !important",
            fontSize: "14px !important",
            fontFamily: "Work Sans !important",
            fontWeight: "400 !important",
            lineHeight: "1.5 !important",
            letterSpacing: "0.01em !important",
          },
        },
      },
    },

    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontSize: "14px",
          color: palette.text.label,
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        select: {
          "&.MuiSelect-standard": {
            paddingTop: "6px",
            paddingLeft: "8px", // Adjust for standard select
          },
          "&.MuiSelect-filled": {
            // paddingLeft : "",
            paddingTop: "10px", // Adjust for filled select
            // paddingBottom: "0px",
            paddingLeft: "8px",
            // backgroundColor: "transparent", // Remove extra background
          },
          "&.MuiSelect-outlined": {
            paddingLeft: "8px", // Adjust for outlined select
          },
        },
        icon: {
          top: "50%", // Center the dropdown icon
          transform: "translateY(-50%)",
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: ({ theme }) => ({
          color: theme.palette.primary.main,
        }),
      },
    },
    MuiInputAdornment: {
      styleOverrides: {
        root: {
          color: palette.secondary.main, // Change the color of the icon
          "& .MuiSvgIcon-root": {
            fontSize: "1.5rem", // Adjust the size of the icon
          },
        },
      },
    },
    MuiIconButton: {
      variants: [
        {
          props: { variant: "square" },
          style: {
            maxWidth: "40px",
            borderRadius: "6px",
            display: "block",
            "&:hover": {
              cursor: "pointer",
              transform: "scale(1.1)",
            },
            transition: "all .3s ease-in-out",
          },
        },
        // create a new vairant - cicle - should have white background, circle, and on hover green secondary.main
        {
          props: { variant: "circle" },
          style: {
            backgroundColor: palette.background.controlAlt,
            borderRadius: "50%",
            "&:hover": {
              backgroundColor: palette.secondary.main,
              "& svg": {
                color: palette.text.onSecondary,
              },
            },
            transition: "all .3s ease-in-out",
          },
        },
      ],
      styleOverrides: {
        root: {
          ":hover": {
            cursor: "pointer",
            transform: "scale(1.1)",
            // "& svg": {
            //   transition: "all .3s ease-In-Out",
            // },
          },
          transition: "all .3s ease-In-Out",
        },
        sizeSmall: {
          padding: "8px 8px",
          "& svg": {
            fontSize: "1.3rem",
          },
        },
        sizeMedium: {
          padding: "10px 10px",
          "& svg": {
            fontSize: "1.3rem",
          },
        },
        sizeLarge: {
          "& svg": {
            fontSize: "1.8rem",
          },
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          padding: "0 1rem",
          "@media (min-width: 600px)": {
            padding: "0 2rem",
          },
        },
      },
    },
    MuiLink: {
      variants: [
        {
          props: { variant: "highlighted" },
          style: {
            cursor: "pointer",
            fontWeight: "500",
            textDecoration: "underline",
            fontFamily: "Work Sans",
            letterSpacing: ".07rem",
            fontSize: "16px",
            lineHeight: "24px",
            marginBottom: "1.25rem",
            "@media (min-width: 600px)": {
              lineHeight: "24px",
            },
            "@media (min-width: 900px)": {
              fontSize: "16px",
              lineHeight: "28px",
            },
          },
        },
      ],
      styleOverrides: {
        root: {
          color: palette.secondary.main,
          textDecoration: "none",
          fontFamily: "Work Sans",
          lineHeight: "22px",
          fontSize: "22px",
          // "&.normal-shadow": {
          //   ":hover": {
          //     "& svg": {
          //     },
          //   },
          // },
          ":hover": {
            cursor: "pointer",
            color: palette.brand.linkHover,
            // "& svg": {
            // },
          },
          transition: "all .3s ease-in-out",
          // "@media (min-width: 1200px)": {
          //   fontSize: "18px",
          // },
        },
      },
    },
    MuiCard: {
      variants: [
        {
          props: { variant: "events-main" },
          style: {
            height: "250px",
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: palette.gradients.eventsCardMain,
              opacity: 0.5,
            },
            "@media (min-width: 700px)": {
              height: "300px",
            },
            "@media (min-width: 900px)": {
              height: "100%",
              padding: "1.5rem",
              maxHeight: "250px",
            },
            "@media (min-width: 1100px)": {
              height: "100%",
              padding: "1.5rem",
              maxHeight: "275px",
            },
          },
        },
        {
          props: { variant: "events-secondary" },
          style: {
            height: "150px",
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: palette.gradients.eventsCardSecondary,
              opacity: 0.5,
            },
            "@media (min-width: 600px)": {
              height: "175px",
            },
            "@media (min-width: 700px)": {
              height: "200px",
            },
            "@media (min-width: 900px)": {
              minHeight: "135px",
              height: "100%",
              padding: "1rem",
              minWidth: "125px",
            },
            "@media (min-width: 1200px)": {
              // minHeight: "135px",
              height: "100%",
            },
          },
        },
        {
          props: { variant: "schedule-view-only" },
          style: {
            marginTop: "0 !important",
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "10px",
            gap: "0",
            "&:not(:first-child)": { marginTop: "2rem" },
            borderRadius: "4px",
            "&:hover": {
              cursor: "pointer",
              "& #schedule-item-container": {
                transition: "all .3s ease-in-out",
                backgroundColor: "primary.main",
              },
            },
          },
        },
      ],
      styleOverrides: {
        root: {
          boxShadow: `0px 0px 5px 0px ${palette.brand.cardShadow}`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          position: "relative",
          padding: "1rem",
          borderRadius: "12px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        },
      },
    },
    MuiCardActionArea: {
      styleOverrides: {
        root: {
          gap: ".5rem",
          display: "flex",
        },
      },
    },
    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: 0,
          "&:last-child": {
            paddingBottom: 0,
          },
        },
      },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          // borderRadius: "12px",
          border: `1px solid ${palette.borders.primary}`,
          "&:before": {
            display: "none",
          },
          "&.Mui-expanded:last-of-type": {
            marginBottom: "2rem",
          },
        },
      },
    },

    MuiExpanded: {
      styleOverrides: {
        root: {
          marginBottom: "2rem",
        },
      },
    },
  },
});
