import { Box, Typography, alpha, getContrastRatio, useTheme } from "@mui/material";
import EventIcon from "@mui/icons-material/Event";
import GroupsIcon from "@mui/icons-material/Groups";
import PersonIcon from "@mui/icons-material/Person";
import SportsBaseballIcon from "@mui/icons-material/SportsBaseball";
import StarIcon from "@mui/icons-material/Star";
import VolunteerActivismIcon from "@mui/icons-material/VolunteerActivism";
import PropTypes from "prop-types";
import React from "react";
// Utils
import { getEventColor, getEventTypeLabel } from "./EventUtils";

// One icon per event type, so the type reads without its color (OV-145).
const TYPE_ICONS = {
  Fundraiser: VolunteerActivismIcon,
  Featured: StarIcon,
  "Team event": GroupsIcon,
  "Player event": PersonIcon,
  Game: SportsBaseballIcon,
  Event: EventIcon,
};

/**
 * EventPill displays a single event in a calendar day cell: a type icon, then the title.
 * The type is also in the accessible name, and the text color is picked for contrast on the pill color.
 *
 * @param {Object} props
 * @param {Object} props.event - Event object
 * @param {Function} props.onClick - Optional click handler
 */
const EventPill = ({ event, onClick }) => {
  const theme = useTheme();
  const pillColor = getEventColor(event?.gameType?.toLowerCase(), theme);
  // Whichever of white or near-black reads better on the pill (MUI's getContrastText stops at 3:1).
  const darkText = alpha(theme.palette.common.black, 0.87);
  const textColor =
    getContrastRatio(theme.palette.common.white, pillColor) >= getContrastRatio(darkText, pillColor)
      ? theme.palette.common.white
      : darkText;
  const typeLabel = getEventTypeLabel(event);
  const TypeIcon = TYPE_ICONS[typeLabel] || EventIcon;
  const title = event.title || `Overland vs ${event.opponent}`;
  const isGameEvent = event.opponent && (event.away || !event.away); // if there is an opponent and either away or home, it is a game event
  return (
    <Box
      sx={{
        borderRadius: "50px",
        bgcolor: pillColor,
        border: `1px solid ${pillColor}`,
        color: textColor,
        display: "flex",
        alignItems: "center",
        gap: 0.5,
        pl: { xs: 0.5, md: 0.75 },
        cursor: isGameEvent ? "not-allowed" : onClick ? "pointer" : "default",
        boxShadow: `0 2px 4px ${alpha(theme.palette.common.black, 0.25)}`,
      }}
      title={`${typeLabel}: ${title}`}
      onClick={onClick && !isGameEvent ? () => onClick(event) : undefined}
    >
      <TypeIcon aria-hidden="true" sx={{ fontSize: { xs: "11px", md: "14px" }, flexShrink: 0 }} />
      <Typography
        variant="body2"
        component="h3"
        sx={{
          fontSize: { xs: "10px", sm: "10px", md: "12px" },
          color: "inherit",
          padding: { sm: ".15rem .25rem .15rem 0", md: ".15rem .5rem .15rem 0" },
          textOverflow: "ellipsis",
          overflow: "hidden",
          whiteSpace: "nowrap",
          maxWidth: "100%",
        }}
      >
        <Box component="span" sx={visuallyHidden}>
          {typeLabel}:{" "}
        </Box>
        {title}
      </Typography>
    </Box>
  );
};

const visuallyHidden = {
  position: "absolute",
  width: 1,
  height: 1,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
};

EventPill.propTypes = {
  event: PropTypes.shape({
    title: PropTypes.string,
    opponent: PropTypes.string,
    away: PropTypes.bool,
    gameType: PropTypes.string,
  }).isRequired,
  onClick: PropTypes.func,
};

export default EventPill;
