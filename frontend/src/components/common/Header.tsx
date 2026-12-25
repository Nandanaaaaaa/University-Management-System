import { Box, Typography } from "@mui/material";
import type { HeaderProps } from "../../interfaces/common/Header";

export default function Header({
  label,
  backgroundColor = "primary.dark",
  textColor = "common.white",
  textAlign = "center",
}: HeaderProps) {
  return (
    <Box
      sx={{
        color: textColor,
        bgcolor: backgroundColor,
        textAlign,
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      <Typography
        variant="h2"
        component="h1"
        sx={{
          fontWeight: 700,
          textShadow: 10,
        }}
      >
        {label}
      </Typography>
    </Box>
  );
}
