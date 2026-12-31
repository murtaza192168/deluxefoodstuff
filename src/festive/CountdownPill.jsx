import React, { useState } from "react";
import { Box, ButtonBase } from "@mui/material";
import { HiX } from "react-icons/hi";
import { Link, useLocation } from "react-router-dom";
import { brand } from "../theme";
import useCountdown, { NEW_YEAR } from "./useCountdown";

// A small live countdown on every page on New Year's Eve. Closing it hides it for the visit.
const KEY = "delux-ny-pill-closed";

export default function CountdownPill() {
  const { pathname } = useLocation();
  const { arrived, h, m, s } = useCountdown();
  const [closed, setClosed] = useState(() => {
    try { return sessionStorage.getItem(KEY) === "1"; } catch { return false; }
  });
  if (closed || pathname === "/") return null; // the home page has the big countdown
  const close = () => { setClosed(true); try { sessionStorage.setItem(KEY, "1"); } catch { /* storage blocked */ } };
  const t = [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
  return (
    <Box className="dl-rise" sx={{ position: "fixed", zIndex: 1150, left: { xs: 16, md: 24 }, bottom: { xs: 88, md: 24 }, display: "flex", alignItems: "center", gap: 1,
      pl: 1.75, pr: 0.75, py: 0.75, borderRadius: 99, backgroundColor: brand.ink, color: "#F5EFE2", border: `1.5px solid ${brand.gold}`, boxShadow: "0 14px 30px -12px rgba(0,0,0,.55)" }}>
      <Box component={Link} to="/" sx={{ color: "inherit", textDecoration: "none", fontSize: 14.5, fontWeight: 700, display: "flex", alignItems: "center", gap: 0.75 }}>
        {arrived ? <>🎆 Happy New Year {NEW_YEAR}!</> : <>🎉 {NEW_YEAR} in <Box component="span" sx={{ fontVariantNumeric: "tabular-nums", color: brand.goldLight, fontWeight: 800 }}>{t}</Box></>}
      </Box>
      <ButtonBase onClick={close} aria-label="Close countdown" sx={{ p: 0.5, borderRadius: 99, color: "rgba(255,255,255,.6)", "&:hover": { color: "#fff" } }}>
        <HiX size={15} />
      </ButtonBase>
    </Box>
  );
}
