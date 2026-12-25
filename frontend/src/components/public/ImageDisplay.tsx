import { Box } from "@mui/material";
import type { ImageDisplayProps } from "../../interfaces/public/ImageDisplay";

export default function ImageDisplay({ image, alt }: ImageDisplayProps) {
  return (
    <Box
      component="img"
      src={image}
      alt={alt}
      sx={{
        width: "100%",
        height: { xs: 400, md: 700 },
        objectFit: "cover",
        borderRadius: 1,
        display: "block",
      }}
    />
  );
}
