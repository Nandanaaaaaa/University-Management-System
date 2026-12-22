import { Button, Box } from "@mui/material";
import { Link } from "react-router-dom";

type NavigationItem = {
  label: string;
  path: string;
  image?: string;
};

type Props = {
  items: NavigationItem[];
  columns?: number;
  rows?: number;
  buttonColor?: string;
  textColor?: string;
  buttonHeight?: number;
  gap?: number;
  width?: string | number;
  borderRadius?: number;
  buttonFontSize?: number;
};

export default function NavigationButtons({
  items,
  columns = 1,
  rows,
  buttonColor,
  textColor = "white",
  buttonHeight = 90,
  gap = 3,
  width = "500px",
  borderRadius = 4,
  buttonFontSize = 20,
}: Props) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        gridTemplateRows: rows ? `repeat(${rows}, minmax(0, 1fr))` : "auto",
        gap,
        width,
      }}
    >
      {items.map((item) => (
        <Button
          key={item.path}
          variant="contained"
          component={Link}
          to={item.path}
          sx={{
            width: "100%",
            minWidth: 0,
            height: buttonHeight,
            fontSize: buttonFontSize,
            whiteSpace: "normal",
            lineHeight: 1.2,
            boxShadow: 15,
            bgcolor: buttonColor,
            color: textColor,
            borderRadius,
            ...(item.image && {
              backgroundImage: `linear-gradient(rgba(10, 35, 75, 0.58), rgba(10, 35, 75, 0.72)), url(${item.image})`,
              BackgroundSize: "cover",
              backgroundPosition: "center",
            }),
          }}
        >
          {item.label}
        </Button>
      ))}
    </Box>
  );
}
