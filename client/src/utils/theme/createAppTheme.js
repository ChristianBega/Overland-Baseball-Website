import { createTheme } from "@mui/material/styles";
import { getThemeOptions } from "./index.theme";
import { palettes } from "./palette";

/**
 * Builds the site's MUI theme. This is the only place the app creates its theme.
 * @param {"light"|"dark"} [mode="light"] - Color mode. Unknown modes fall back to light.
 * @returns {import("@mui/material/styles").Theme}
 */
const createAppTheme = (mode = "light") => createTheme(getThemeOptions(palettes[mode] || palettes.light));

export default createAppTheme;
