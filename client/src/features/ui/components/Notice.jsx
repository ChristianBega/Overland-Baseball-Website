// React
import { useId, useState } from "react";
import PropTypes from "prop-types";
// MUI components
import { Collapse } from "@mui/material";
// Icons
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
// Styles
import {
  StyledStackedWrapper,
  StyledStackedCard,
  StyledTopRow,
  StyledBadgeSlot,
  StyledRetryButton,
  StyledRetryPill,
  StyledRetryIcon,
  StyledInlineCard,
  StyledInlineRow,
  StyledInlineContent,
  StyledInlineText,
  StyledInlineAction,
  StyledBadge,
  StyledTitle,
  StyledMessage,
  StyledDetails,
  StyledDetailsDivider,
  StyledDetailsToggle,
  StyledDetailsIcon,
  StyledDetailsText,
} from "./Notice.styles";

const VARIANTS = {
  error: { role: "alert", DefaultIcon: ErrorOutlineIcon },
  info: { role: "status", DefaultIcon: InfoOutlinedIcon },
};

/**
 * Notice - One icon, one heading, one friendly line and one action. Use for data-load failures
 * (stacked, page-level) and form errors or info (inline). Raw error text goes in `details`, which
 * renders behind a collapsed "Technical details" control.
 *
 * @component
 * @example
 * // Page-level error (see DataStateDisplay)
 * <Notice
 *   variant="error"
 *   layout="stacked"
 *   title="We couldn't load the schedule"
 *   message="Check your connection, then try again."
 *   action={{ label: "Retry", onClick: refetch, startIcon: <Refresh />, busy: isRetrying }}
 *   details={error.message}
 * />
 *
 * @example
 * // Form error (see FormStatusIndicator)
 * <Notice variant="error" layout="inline" title={statusMessage} />
 */
const Notice = ({ variant = "error", layout = "stacked", icon, title, message, action, details, sx = {} }) => {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const detailsId = useId();
  const config = VARIANTS[variant] || VARIANTS.error;
  const { DefaultIcon } = config;
  const isStacked = layout === "stacked";

  const badge = (
    <StyledBadge aria-hidden="true" tone={variant} isStacked={isStacked}>
      {icon || <DefaultIcon />}
    </StyledBadge>
  );

  const heading = (
    <StyledTitle component={isStacked ? "h3" : "p"} isStacked={isStacked}>
      {title}
    </StyledTitle>
  );

  const body = message ? (
    <StyledMessage variant="body1" component="p">
      {message}
    </StyledMessage>
  ) : null;

  // Stacked: a small pill in the card's top-right corner. While `busy`, its icon spins and clicks
  // are ignored. It stays focusable, so keyboard users don't lose their place.
  const cornerAction =
    isStacked && action?.label ? (
      <StyledRetryButton
        disableRipple
        onClick={action.busy ? undefined : action.onClick}
        href={action.href}
        aria-busy={action.busy || undefined}
        aria-disabled={action.busy || undefined}
      >
        <StyledRetryPill>
          {action.startIcon && (
            <StyledRetryIcon aria-hidden="true" isSpinning={action.busy}>
              {action.startIcon}
            </StyledRetryIcon>
          )}
          {action.label}
        </StyledRetryPill>
      </StyledRetryButton>
    ) : null;

  const inlineAction =
    !isStacked && action?.label ? (
      <StyledInlineAction
        variant="contained"
        color="secondary"
        disableElevation
        onClick={action.onClick}
        href={action.href}
        startIcon={action.startIcon}
      >
        {action.label}
      </StyledInlineAction>
    ) : null;

  const detailsControl = details ? (
    <StyledDetails>
      <StyledDetailsDivider />
      <StyledDetailsToggle
        variant="text"
        onClick={() => setDetailsOpen((open) => !open)}
        aria-expanded={detailsOpen}
        aria-controls={detailsId}
        endIcon={<StyledDetailsIcon isOpen={detailsOpen} />}
      >
        Technical details
      </StyledDetailsToggle>
      <Collapse in={detailsOpen} id={detailsId}>
        <StyledDetailsText>{details}</StyledDetailsText>
      </Collapse>
    </StyledDetails>
  ) : null;

  if (isStacked) {
    return (
      <StyledStackedWrapper sx={sx}>
        <StyledStackedCard role={config.role}>
          <StyledTopRow>
            <StyledBadgeSlot>{badge}</StyledBadgeSlot>
            {cornerAction}
          </StyledTopRow>
          {heading}
          {body}
          {detailsControl}
        </StyledStackedCard>
      </StyledStackedWrapper>
    );
  }

  return (
    <StyledInlineCard role={config.role} sx={sx}>
      <StyledInlineRow>
        <StyledInlineContent>
          {badge}
          <StyledInlineText>
            {heading}
            {body}
          </StyledInlineText>
        </StyledInlineContent>
        {inlineAction}
      </StyledInlineRow>
      {detailsControl}
    </StyledInlineCard>
  );
};

Notice.propTypes = {
  // "error": red badge, role="alert". "info": navy badge, role="status".
  variant: PropTypes.oneOf(["error", "info"]),
  // "stacked": centered page-level card. "inline": one row, for forms.
  layout: PropTypes.oneOf(["stacked", "inline"]),
  // Badge icon. Defaults to ErrorOutline (error) or InfoOutlined (info).
  icon: PropTypes.node,
  title: PropTypes.string.isRequired,
  // One friendly line. Never a raw error; put that in `details`.
  message: PropTypes.string,
  // One action: { label, onClick } or { label, href }. `startIcon` is optional. Stacked shows it as
  // a corner pill, inline as a button. `busy` (stacked only) spins the icon and ignores clicks.
  action: PropTypes.shape({
    label: PropTypes.string.isRequired,
    onClick: PropTypes.func,
    href: PropTypes.string,
    startIcon: PropTypes.node,
    busy: PropTypes.bool,
  }),
  // Raw error text, shown behind a collapsed "Technical details" control. Hidden when empty.
  details: PropTypes.string,
  sx: PropTypes.object,
};

export default Notice;
