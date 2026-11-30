/** Section title block: small colored subtitle over a heading, with an optional CTA on the right. Use for every section title. */
import React from "react";
import PropTypes from "prop-types";
import { Stack, Typography, useTheme } from "@mui/material";
import TextBlock from "./TextBlock";

const SectionHeader = ({ title, subtitle, color, cta, titleProps, ...rest }) => {
  const theme = useTheme();
  // Kelly green on white fails WCAG AA text contrast (2.49:1), so in the light theme the green becomes a bar and the text turns navy.
  const useGreenBar = theme.palette.mode !== "dark" && color === theme.palette.secondary.main;

  return (
    <Stack direction="row" justifyContent="space-between" alignItems="center" {...rest}>
      <TextBlock>
        <span
          style={{
            textTransform: "uppercase",
            fontSize: "14px",
            fontWeight: "600",
            color: useGreenBar ? theme.palette.primary.main : color,
            letterSpacing: "0.05em",
            ...(useGreenBar && { borderLeft: `5px solid ${color}`, paddingLeft: "8px" }),
          }}
        >
          {subtitle}
        </span>
        <Typography typography={titleProps?.variant || "h2"} component={titleProps?.component || "h2"} sx={useGreenBar ? { paddingLeft: "13px" } : undefined}>
          {title}
        </Typography>
      </TextBlock>
      {cta && cta}
    </Stack>
  );
};

SectionHeader.propTypes = {
  title: PropTypes.node,
  subtitle: PropTypes.node,
  // Subtitle color (CSS value, usually a theme palette token).
  color: PropTypes.string,
  // Rendered on the right of the header; callers pass `cond && <El />`, so `false` is allowed.
  cta: PropTypes.node,
  // Heading level/style; both default to "h2".
  titleProps: PropTypes.shape({
    component: PropTypes.elementType,
    variant: PropTypes.string,
  }),
};

export default SectionHeader;
