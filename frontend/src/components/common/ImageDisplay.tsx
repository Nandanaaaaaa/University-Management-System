import { Box } from "@mui/material";

type ImageDisplayProps = {
  image: string;
  alt: string;
};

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
