import { Container, Grid } from "@mui/material";
import React, { useEffect } from "react";
// Components
import Hero from "../components/Hero";
import News from "../components/News";
import Events from "../components/Events";
import Schedule from "../components/Schedule";
import ContactUs from "../components/ContactUs";
// import Sponsors from "../../../components/sponsors/sponsors.component";
import useMediaQueries from "../../../utils/helpers/useMediaQueries.utils";
import useDocumentTitle from "../../../hooks/useDocumentTitle";

const HomePage = () => {
  useDocumentTitle("Overland Baseball | Overland Trailblazers, Aurora CO");
  // Self-referencing canonical: origin + "/" only, so a query string or hash never leaks into it.
  // Removed on unmount so other routes don't inherit the Home canonical.
  useEffect(() => {
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", `${window.location.origin}/`);
    return () => link.remove();
  }, []);
  const { isLg } = useMediaQueries();
  return (
    <>
      <Hero />
      <Container component="main" id="home-page" aria-label="Home Page">
        <Grid container id="home-page-grid" columnSpacing={isLg ? 6 : 4}>
          <News />
          <Events />
          <Schedule />
          <ContactUs />
          {/* <Sponsors /> */}
        </Grid>
      </Container>
    </>
  );
};

export default HomePage;
