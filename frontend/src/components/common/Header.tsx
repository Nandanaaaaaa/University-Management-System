import { Box, Typography } from "@mui/material";

type HeaderLabel = {
  label: string;
};

export default function Header({ label }: HeaderLabel) {
  return (
    <Box
      sx={{
        px: 3 /*where each component of the header is placed horizontally*/,
        py: 1.5 /*where each component of the header is placed vertically*/,
        color: "common.white" /* text */,
        bgcolor: "primary.dark" /* header */,
        textAlign: "center",
        flex: 1,
      }}
    >
      <Typography
        variant="h2"
        component="h1"
        sx={{ fontWeight: 700, textShadow: 10 }}
      >
        {/* variant actually makes much difference since styling, fontWeight=>thickenss of the text(boldness) */}
        {label}
      </Typography>
    </Box>
  );
}
