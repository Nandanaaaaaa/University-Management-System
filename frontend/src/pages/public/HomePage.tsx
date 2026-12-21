import React, { useState, useEffect } from "react";
import { Box, Button, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";

import NavigationButtons from "../../components/common/NavigationButtons";
import LanguageSelector from "../../components/common/LanguageSelector";

// Images used in the slider(sample)
const images = [
  "/images/campus1.jpg",
  "/images/campus2.jpg",
  "/images/campus3.jpg",
];

const navigationItems = [
  { label: "Announcements", path: "/announcements" },
  { label: "Campus facilities", path: "/facilities" },
  { label: "Events", path: "/events" },
  { label: "Departments", path: "/departments" },
];

export default function HomePage() {
  // Keeps track of the currently selected image
  const [currentIndex, setCurrentIndex] = useState(0);

  // Go to previous image
  const previousImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  // Go to next image
  const nextImage = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Stack spacing={2}>
      {/*space between image and header */}
      {/* Header */}
      <Box
        sx={{
          px: 3 /*where each component of the header is placed horizontally*/,
          py: 1.5 /*where each component of the header is placed vertically*/,
          color: "common.white" /* text */,
          bgcolor: "primary.dark" /* header */,
          textAlign: "center",
        }}
      >
        <Typography variant="h2" component="h1" sx={{ fontWeight: 700 }}>
          {/* variant actually makes much difference since styling, fontWeight=>thickenss of the text(boldness) */}
          University campus guide
        </Typography>
      </Box>

      {/* Main content */}
      <Stack
        direction={{
          xs: "column",
          md: "row",
        }} /* xs- in small screen/phone button and image stack follow column direction.else row direction ie; horizontal in medium screens */
        spacing={2} /* space between imageslider and button stack */
        sx={{
          px: 2 /* space between button stck and left side of screen */,
          alignItems: "flex-start",
        }}
      >
        {/* Image slider */}
        <Box sx={{ flex: 1, width: "100%", minWidth: 0, position: "relative" }}>
          {/* Main image */}
          <Box
            component="img" /* creates html tags called <img> */
            src={
              images[currentIndex]
            } /* displays currently selected images from the images array */
            alt="University campus" /* if images array is empty, display this text */
            sx={{
              /* styling of the image */
              width: "100%" /* full width of parent box(within the stack) */,
              height: { xs: 400, md: 700 } /* image height */,
              objectFit:
                "cover" /* fillls images area without stretching, but might do cropping */,
              borderRadius: 1 /* corners of the image */,
              display: "block",
            }}
          />

          {/* Previous and Next buttons */}
          <Stack direction="row" sx={{ mt: 1 }}>
            <Button
              onClick={previousImage}
              sx={{
                position: "absolute",
                top: "40%",
                left: 10,
                transform: "translateY(-50%)",
                minWidth: 40,
                height: 50,
                fontSize: 40,
                color: "white",
                bgcolor: "rgba(0,0,0,0.5)",
                "&:hover": {
                  bgcolor: "rgba(0,0,0,0.8)",
                },
              }}
            >
              {"<"}
            </Button>

            <Button
              onClick={nextImage}
              sx={{
                position: "absolute",
                top: "40%",
                right: 10,
                transform: "translateY(-50%)",
                minWidth: 40,
                height: 50,
                fontSize: 30,
                color: "white",
                bgcolor: "rgba(0,0,0,0.5)",
                "&:hover": {
                  bgcolor: "rgba(0,0,0,0.8)",
                },
              }}
            >
              {">"}
            </Button>
          </Stack>

          <Stack
            direction="row"
            spacing={1}
            sx={{ mt: 1, justifyContent: "center" }}
          >
            {images.map((image, index) => (
              <Box
                component="img"
                key={image}
                src={image}
                onClick={() => setCurrentIndex(index)}
                sx={{
                  width: 100,
                  height: 65,
                  objectFit: "cover",
                  cursor: "pointer",
                  border: currentIndex === index ? "3px solid blue" : "none",
                  borderRadius: 1,
                }}
              />
            ))}
          </Stack>
        </Box>
        <Stack spacing={4} direction={"column"}>
          <NavigationButtons items={navigationItems} />
          <LanguageSelector />
        </Stack>
      </Stack>
    </Stack>
  );
}
