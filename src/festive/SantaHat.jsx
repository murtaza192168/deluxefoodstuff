import React from "react";
import { Box } from "@mui/material";

// A small Santa hat that sits on the corner of the logo, like a festive Google logo.
export default function SantaHat({ size = 26, sx }) {
  return (
    <Box
      component="svg"
      viewBox="0 0 64 56"
      aria-hidden
      sx={{ position: "absolute", width: size, height: "auto", pointerEvents: "none", filter: "drop-shadow(0 1px 1px rgba(0,0,0,.25))", ...sx }}
    >
      <path d="M8 40 C 14 18, 30 6, 46 8 C 54 9, 58 16, 56 26 C 52 20, 46 18, 42 22 C 38 27, 40 34, 42 40 Z" fill="#B3262E" />
      <path d="M8 40 C 14 18, 30 6, 46 8 C 40 12, 32 22, 28 40 Z" fill="#D63A42" opacity=".55" />
      <rect x="4" y="38" width="44" height="12" rx="6" fill="#FBF7EE" />
      <circle cx="56" cy="28" r="6.5" fill="#FBF7EE" />
    </Box>
  );
}
