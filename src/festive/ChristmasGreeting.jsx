import React, { useEffect, useState } from "react";
import { Box, ButtonBase, Typography } from "@mui/material";
import { HiX } from "react-icons/hi";
import { brand, fonts } from "../theme";

// A small "Merry Christmas" card, once per visit, on any page; fades away by itself.
const KEY = "delux-xmas-greeting-2026";

export default function ChristmasGreeting() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try {
      if (sessionStorage.getItem(KEY) === "1") return;
      sessionStorage.setItem(KEY, "1");
    } catch {
      return;
    }
    const a = setTimeout(() => setShow(true), 1200);
    const b = setTimeout(() => setShow(false), 9000);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);
  if (!show) return null;
  return (
    <Box
      role="status"
      className="dl-rise"
      sx={{
        position: "fixed",
        zIndex: 1150,
        left: { xs: 16, md: 24 },
        bottom: { xs: 88, md: 24 },
        maxWidth: { xs: "calc(100% - 32px)", sm: 360 },
        display: "flex",
        alignItems: "center",
        gap: 1.75,
        px: 2,
        py: 1.5,
        backgroundColor: brand.ink,
        color: "#F5EFE2",
        borderLeft: "4px solid #B3262E",
        boxShadow: "0 16px 36px -14px rgba(0,0,0,.55)",
      }}
    >
      <Box component="span" aria-hidden sx={{ fontSize: 30, lineHeight: 1 }}>🎄</Box>
      <Box sx={{ flex: 1 }}>
        <Typography sx={{ fontFamily: fonts.serif, fontStyle: "italic", fontWeight: 600, fontSize: 24, lineHeight: 1.1, color: brand.goldLight }}>
          Merry Christmas!
        </Typography>
        <Typography sx={{ fontSize: 13.5, color: "rgba(245,239,226,.8)", mt: 0.25 }}>
          Warm wishes from Delux Enterprise &amp; Deluxe Food Stuff.
        </Typography>
      </Box>
      <ButtonBase onClick={() => setShow(false)} aria-label="Close greeting" sx={{ color: "rgba(255,255,255,.6)", p: 0.5, "&:hover": { color: "#fff" } }}>
        <HiX size={16} />
      </ButtonBase>
    </Box>
  );
}
