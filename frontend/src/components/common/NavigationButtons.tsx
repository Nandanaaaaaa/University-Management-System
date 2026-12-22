import { Button, Box } from "@mui/material";
import { Link } from "react-router-dom";

type NavigationItem = {
  label: string;
  path: string;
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
            height: buttonHeight,
            fontSize: 20,
            boxShadow: 15,
            bgcolor: buttonColor,
            color: textColor,
            borderRadius,
          }}
        >
          {item.label}
        </Button>
      ))}
    </Box>
  );
}
