import { IconButton, Tooltip } from "@mui/material";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import PropTypes from "prop-types";
import React from "react";
// Utils
import { useColorMode } from "../context/ColorMode.context";

/** Sun/moon button that switches between light and dark mode. Used in the top nav and the mobile drawer. */
const ColorModeToggle = ({ color = "inherit", sx }) => {
  const { mode, toggleMode } = useColorMode();
  const isDark = mode === "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <Tooltip title={label}>
      <IconButton onClick={toggleMode} aria-label={label} color={color} size="medium" sx={sx}>
        {isDark ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
      </IconButton>
    </Tooltip>
  );
};

ColorModeToggle.propTypes = {
  // MUI IconButton color: "inherit" picks up the nav's text color.
  color: PropTypes.string,
  sx: PropTypes.oneOfType([PropTypes.object, PropTypes.func, PropTypes.array]),
};

export default ColorModeToggle;
