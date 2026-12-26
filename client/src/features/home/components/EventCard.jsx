import React from "react";
import useMediaQueries from "../../../utils/helpers/useMediaQueries.utils";
import TextBlock from "../../ui/components/TextBlock";
import { Button, Typography } from "@mui/material";
import { ArrowOutward } from "@mui/icons-material";
import { formatDateTimeForCalendar } from "../../../utils/helpers/formatDate";
import {
  StyledEventCard,
  StyledEventCardImageContainer,
  StyledEventCardImage,
  StyledEventCardBodyText,
  StyledEventCardHeader,
} from "./EventCard.styles";
import { EventCardCtas } from "../../ui/components/EventCtas";
import { TextTruncate } from "../../ui";

const EventCardNew = ({ event, onCardClick }) => {
  const { isMd } = useMediaQueries();
  const { eventImage, startDateTime, description, location, title, id } = event;
  return (
    <StyledEventCard onClick={!isMd && ((e) => onCardClick(e, id))}>
      <StyledEventCardImageContainer>
        <StyledEventCardImage
          component="img"
          src={eventImage?.url}
          alt={eventImage?.alternativeText?.trim() ? eventImage.alternativeText : title}
          width={380}
          height={285}
          loading="lazy"
          decoding="async"
        />
      </StyledEventCardImageContainer>
      {!isMd && <EventCardCtas data={event} />}
      <StyledEventCardBodyText>
        <TextBlock justifyContent="space-between" gap={2}>
          <StyledEventCardHeader>
            <Typography variant="h3" component="h3">
              {title}
            </Typography>
            <Button
              variant="circle"
              color="secondary"
              aria-label={`Sign Up for ${title} on ${formatDateTimeForCalendar(startDateTime)} at ${location}`}
              onClick={(e) => onCardClick(e, id)}
            >
              <ArrowOutward sx={{ fontSize: "18px" }} />
            </Button>
          </StyledEventCardHeader>
          <TextTruncate text={description} variant="body2" component="p" maxChars={isMd ? 200 : 175} sx={{ mb: 2 }} />

          {isMd && <EventCardCtas data={event} />}
        </TextBlock>
      </StyledEventCardBodyText>
    </StyledEventCard>
  );
};

export default EventCardNew;
