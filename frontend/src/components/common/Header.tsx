import React, { useState, useEffect } from "react";
import { Box, Button, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";

const Header = () => {
  return (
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
  );
};

export default Header;
