import { Box, Typography } from "@mui/material";

type HeaderProps = {
  label: string;
  backgroundColor?: string;
  textColor?: string;
  textAlign?: "left" | "center" | "right";
  paddingX?: number;
  paddingY?: number;
};

export default function Header({
  label,
  backgroundColor = "primary.dark",
  textColor = "common.white",
  textAlign = "center",
  paddingX = 3,
  paddingY = 1.5,
}: HeaderProps) {
  return (
    <Box
      sx={{
        px: paddingX,
        py: paddingY,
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
