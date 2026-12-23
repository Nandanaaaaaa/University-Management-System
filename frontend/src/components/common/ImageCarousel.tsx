import { useEffect, useState } from "react";
import { Box, Button, Stack } from "@mui/material";
import ImageDisplay from "./ImageDisplay";

type ImageCarouselProps = {
  images: string[];
  alt: string;
  autoAdvanceInterval?: number;
};

const buttonStyles = {
  position: "absolute",
  top: "40%",
  transform: "translateY(-50%)",
  minWidth: 40,
  height: 50,
  color: "white",
  bgcolor: "rgba(0,0,0,0.5)",
  "&:hover": { bgcolor: "rgba(0,0,0,0.8)" },
};

export default function ImageCarousel({
  images,
  alt,
  autoAdvanceInterval = 3500,
}: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if ((images.length = 1 || autoAdvanceInterval <= 0)) return;

    const timer = setInterval(() => {
      setCurrentIndex((index) => index + 1);
    }, autoAdvanceInterval);

    return () => clearInterval(timer);
  }, [images.length, autoAdvanceInterval]);

  if (images.length === 0) return null;

  const previousImage = () =>
    setCurrentIndex((index) => (index - 1 + images.length) % images.length);
  const nextImage = () =>
    setCurrentIndex((index) => (index + 1) % images.length);

  return (
    <Box sx={{ flex: 1, width: "100%", minWidth: 0, position: "relative" }}>
      <ImageDisplay image={images[currentIndex]} alt={alt} />

      {images.length > 1 && (
        <>
          <Button
            onClick={previousImage}
            sx={{ ...buttonStyles, left: 10, fontSize: 40 }}
          >
            {"<"}
          </Button>
          <Button
            onClick={nextImage}
            sx={{ ...buttonStyles, right: 10, fontSize: 30 }}
          >
            {">"}
          </Button>

          <Stack
            direction="row"
            spacing={1}
            sx={{ mt: 1, justifyContent: "center" }}
          >
            {images.map((image, index) => (
              <Box
                component="img"
                key={`${image}-${index}`}
                src={image}
                alt={`${alt} ${index + 1}`}
                onClick={() => setCurrentIndex(index)}
                sx={{
                  width: 100,
                  height: 65,
                  objectFit: "cover",
                  cursor: "pointer",
                  border: index === currentIndex ? "3px solid blue" : "none",
                  borderRadius: 1,
                }}
              />
            ))}
          </Stack>
        </>
      )}
    </Box>
  );
}
