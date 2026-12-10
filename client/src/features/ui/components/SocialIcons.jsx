/** Row of social-media icon links (Facebook, Instagram, Twitter, email by default); pass `icons` to override. */
// MUI Components
import { IconButton, Stack, useTheme } from "@mui/material";
import { Email, Facebook, Instagram, Twitter } from "@mui/icons-material";
import React from "react";
import PropTypes from "prop-types";
// Utils
import useMediaQueries from "../../../utils/helpers/useMediaQueries.utils";

const defaultIcons = [
  { name: "facebook", label: "Facebook", icon: Facebook, link: "#" },
  { name: "instagram", label: "Instagram", icon: Instagram, link: "#" },
  { name: "twitter", label: "Twitter", icon: Twitter, link: "#" },
  { name: "email", label: "Email", icon: Email, link: "#" },
];

const SocialIcons = ({ icons = defaultIcons, spacing = 2, size = "medium", color = "secondary.main", ...rest }) => {
  const theme = useTheme();
  const { isLg } = useMediaQueries();

  return (
    <Stack direction="row" spacing={spacing} alignItems="center" mt={isLg ? 2 : 0} mb={2} {...rest}>
      {icons.map((social, index) => {
        const IconComponent = social.icon;
        return (
          <IconButton variant={rest.variant && rest.variant} key={social.name || index} href={social.link} size={size} sx={{ p: 1 }} aria-label={social.label || social.name}>
            <IconComponent
              sx={{
                color: color.includes(".") ? theme.palette[color.split(".")[0]][color.split(".")[1]] : color,
              }}
            />
          </IconButton>
        );
      })}
    </Stack>
  );
};

SocialIcons.propTypes = {
  // `label` (falling back to `name`) becomes each link's accessible name.
  icons: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string,
      label: PropTypes.string,
      icon: PropTypes.elementType.isRequired,
      link: PropTypes.string,
    })
  ),
  spacing: PropTypes.number,
  size: PropTypes.oneOf(["small", "medium", "large"]),
  // "secondary.main"-style palette path or a plain CSS color.
  color: PropTypes.string,
  // Passed through to each IconButton (StaffCard uses "circle").
  variant: PropTypes.string,
};

export default SocialIcons;
