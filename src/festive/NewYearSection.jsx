import React, { useEffect, useState } from "react";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import company from "../data/company";
import { brand, fonts } from "../theme";
import { SEASONS } from "./season";

// Home page section: a live countdown to midnight (India time) on 31 December,
// which turns into "Happy New Year" by itself at midnight. Dates in season.js.
const MIDNIGHT = Date.parse(SEASONS.newYear.midnight);
const YEAR = new Date(MIDNIGHT).getFullYear() + (new Date(MIDNIGHT).getMonth() === 11 ? 1 : 0);
const wa = `${company.whatsapp}?text=${encodeURIComponent(`Hello ${company.name}, I'd like a quote for ${YEAR}.`)}`;

function useNow() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

function Spark({ sx }) {
  return (
    <Box component="svg" viewBox="0 0 20 20" aria-hidden sx={{ display: { xs: "none", md: "block" }, position: "absolute", fill: brand.goldLight, ...sx }}>
      <path d="M10 0 L11.6 8.4 L20 10 L11.6 11.6 L10 20 L8.4 11.6 L0 10 L8.4 8.4 Z" />
    </Box>
  );
}

function Unit({ value, label }) {
  return (
    <Box sx={{ textAlign: "center", minWidth: { xs: 68, sm: 104 } }}>
      <Box
        sx={{
          fontFamily: "Inter, sans-serif",
          fontVariantNumeric: "tabular-nums",
          fontWeight: 800,
          fontSize: { xs: 38, sm: 60 },
          lineHeight: 1,
          py: { xs: 1.5, sm: 2 },
          color: brand.ink,
          background: "linear-gradient(180deg, #F4DA93 0%, #D7B460 100%)",
          boxShadow: "0 12px 26px -12px rgba(0,0,0,.6)",
        }}
      >
        {String(value).padStart(2, "0")}
      </Box>
      <Typography sx={{ mt: 1, fontSize: { xs: 11, sm: 12.5 }, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", color: "rgba(245,239,226,.7)" }}>
        {label}
      </Typography>
    </Box>
  );
}

export default function NewYearSection() {
  const now = useNow();
  const left = Math.max(0, MIDNIGHT - now);
  const arrived = left === 0;
  const d = Math.floor(left / 86400000);
  const h = Math.floor(left / 3600000) % 24;
  const m = Math.floor(left / 60000) % 60;
  const s = Math.floor(left / 1000) % 60;

  return (
    <Box component="section" aria-label="New Year" sx={{ position: "relative", overflow: "hidden", backgroundColor: brand.ink, color: "#F5EFE2", borderTop: `4px solid ${brand.gold}` }}>
      <Spark sx={{ width: 26, top: 40, left: "8%", opacity: 0.7 }} />
      <Spark sx={{ width: 16, top: 110, left: "20%", opacity: 0.5 }} />
      <Spark sx={{ width: 30, top: 60, right: "9%", opacity: 0.7 }} />
      <Spark sx={{ width: 14, bottom: 70, right: "22%", opacity: 0.5 }} />
      <Spark sx={{ width: 18, bottom: 50, left: "14%", opacity: 0.55 }} />
      <Container maxWidth="md" sx={{ position: "relative", px: { xs: 2, sm: 3 }, py: { xs: 7, md: 10 }, textAlign: "center" }}>
        <Typography sx={{ fontSize: 12.5, fontWeight: 600, letterSpacing: "0.22em", textTransform: "uppercase", color: brand.goldLight }}>
          {arrived ? "Delux Enterprise & Deluxe Food Stuff" : "New Year's Eve · Midnight in Mumbai"}
        </Typography>
        <Typography component="h2" sx={{ fontFamily: fonts.serif, fontWeight: 600, fontSize: { xs: 40, md: 60 }, lineHeight: 1.05, mt: 1.5 }}>
          {arrived ? (
            <>
              Happy New Year{" "}
              <Box component="span" sx={{ fontStyle: "italic", color: brand.goldLight }}>{YEAR}</Box>
            </>
          ) : (
            <>
              Counting down to{" "}
              <Box component="span" sx={{ fontStyle: "italic", color: brand.goldLight }}>{YEAR}</Box>
            </>
          )}
        </Typography>

        {!arrived && (
          <Stack direction="row" justifyContent="center" spacing={{ xs: 1, sm: 2 }} sx={{ mt: { xs: 4, md: 5 } }} role="timer" aria-live="off">
            {d > 0 && <Unit value={d} label={d === 1 ? "Day" : "Days"} />}
            <Unit value={h} label="Hours" />
            <Unit value={m} label="Minutes" />
            <Unit value={s} label="Seconds" />
          </Stack>
        )}

        <Typography sx={{ mt: { xs: 4, md: 5 }, color: "rgba(245,239,226,.8)", fontSize: { xs: 15.5, md: 17 }, maxWidth: 620, mx: "auto" }}>
          {arrived
            ? `Thank you to every chef, caterer, hotel and ship supplier who worked with us in ${YEAR - 1}. Wishing you a prosperous ${YEAR}.`
            : `Thank you to every chef, caterer, hotel and ship supplier who worked with us this year. Here's to an even bigger ${YEAR}.`}
        </Typography>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} justifyContent="center" sx={{ mt: 4 }}>
          <Button href={wa} target="_blank" rel="noopener noreferrer" variant="contained" startIcon={<FaWhatsapp size={18} />}
            sx={{ height: 50, px: 3, backgroundColor: brand.gold, color: brand.ink, "&:hover": { backgroundColor: brand.goldLight } }}>
            {arrived ? `Plan your ${YEAR} orders` : "Get a quote"}
          </Button>
          <Button component={Link} to="/products" variant="outlined"
            sx={{ height: 50, px: 3, color: "#F5EFE2", borderColor: "rgba(217,190,124,.6)", "&:hover": { borderColor: brand.goldLight, backgroundColor: "rgba(217,190,124,.1)" } }}>
            Browse the catalogue
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}
