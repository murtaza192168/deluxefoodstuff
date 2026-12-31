import React from "react";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import company from "../data/company";
import { brand, fonts } from "../theme";
import Fireworks from "./Fireworks";
import useCountdown, { NEW_YEAR } from "./useCountdown";

// Home page section: a lively countdown to midnight in Mumbai on 31 December, with
// fireworks; at midnight it turns into "Happy New Year" with confetti. Dates in season.js.
const wa = `${company.whatsapp}?text=${encodeURIComponent(`Hello ${company.name}, I'd like a quote for my New Year menu.`)}`;
const PARTY = [
  { emoji: "🥫", label: "Sauces & dips", to: "/products?category=sauces-condiments-marinades" },
  { emoji: "🍝", label: "Pasta & noodles", to: "/products?category=noodles-pasta-vermicelli" },
  { emoji: "🍰", label: "Desserts & syrups", to: "/products?category=syrups-toppings" },
  { emoji: "🧀", label: "Cheese & dairy", to: "/products?category=dairy-milk-coconut-products" },
];

function Digit({ value, label }) {
  const v = String(value).padStart(2, "0");
  return (
    <Box sx={{ textAlign: "center" }}>
      <Box sx={{ display: "flex", gap: { xs: 0.5, sm: 0.75 } }}>
        {v.split("").map((ch, i) => (
          <Box
            key={i + ch}
            sx={{
              width: { xs: 36, sm: 58 },
              height: { xs: 54, sm: 84 },
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "Inter, sans-serif",
              fontWeight: 800,
              fontSize: { xs: 34, sm: 54 },
              color: brand.ink,
              borderRadius: "10px",
              position: "relative",
              background: "linear-gradient(180deg, #FBE7A8 0%, #F4DA93 49%, #DDB963 51%, #C99E46 100%)",
              boxShadow: "0 14px 28px -12px rgba(0,0,0,.7), inset 0 1px 0 rgba(255,255,255,.7)",
              transformOrigin: "50% 50%",
              animation: "dl-flip .45s cubic-bezier(.3,1.4,.5,1)",
              "@keyframes dl-flip": { "0%": { transform: "perspective(300px) rotateX(-80deg)", opacity: 0.3 }, "100%": { transform: "none", opacity: 1 } },
              "@media (prefers-reduced-motion: reduce)": { animation: "none" },
              "&:after": { content: '""', position: "absolute", left: 0, right: 0, top: "50%", height: "1.5px", background: "rgba(28,38,33,.25)" },
            }}
          >
            {ch}
          </Box>
        ))}
      </Box>
      <Typography sx={{ mt: 1.25, fontSize: { xs: 11, sm: 12.5 }, fontWeight: 800, letterSpacing: ".2em", textTransform: "uppercase", color: "rgba(245,239,226,.75)" }}>
        {label}
      </Typography>
    </Box>
  );
}

function Colon() {
  return (
    <Box aria-hidden sx={{ fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: { xs: 30, sm: 48 }, color: brand.goldLight, mt: { xs: 0.75, sm: 1.25 }, animation: "dl-blink 1s steps(2) infinite", "@keyframes dl-blink": { "50%": { opacity: 0.25 } } }}>
      :
    </Box>
  );
}

export default function NewYearSection() {
  const { arrived, d, h, m, s } = useCountdown();
  return (
    <Box component="section" aria-label="New Year" sx={{ position: "relative", overflow: "hidden", color: "#F5EFE2", borderTop: `4px solid ${brand.gold}`,
      background: "radial-gradient(ellipse 90% 70% at 50% 30%, #24332B 0%, #1C2621 45%, #0F1512 100%)" }}>
      <Fireworks celebrate={arrived} />
      <Container maxWidth="md" sx={{ position: "relative", px: { xs: 2, sm: 3 }, py: { xs: 7, md: 10 }, textAlign: "center" }}>
        <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1, px: 2, py: 0.75, borderRadius: 99, backgroundColor: "rgba(217,190,124,.14)", border: "1px solid rgba(217,190,124,.45)",
          fontSize: 13, fontWeight: 700, letterSpacing: ".08em", color: brand.goldLight }}>
          {arrived ? "🎆 It's 2027!" : "🎉 New Year's Eve · Tonight at midnight"}
        </Box>
        <Typography component="h2" sx={{ fontFamily: fonts.serif, fontWeight: 700, fontSize: { xs: 44, md: 72 }, lineHeight: 1.02, mt: 2 }}>
          {arrived ? "Happy New Year" : "2027 is almost here!"}
          {arrived && (
            <Box component="span" sx={{ display: "block", fontStyle: "italic", background: "linear-gradient(180deg, #F4DA93, #C99E46)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
              fontSize: { xs: 72, md: 120 }, animation: "dl-pop 1.2s ease-in-out infinite alternate", "@keyframes dl-pop": { from: { transform: "scale(1)" }, to: { transform: "scale(1.06)" } } }}>
              {NEW_YEAR}
            </Box>
          )}
        </Typography>

        {!arrived && (
          <Stack direction="row" justifyContent="center" alignItems="flex-start" spacing={{ xs: 0.75, sm: 1.5 }} sx={{ mt: { xs: 4, md: 5 } }} role="timer" aria-label={`${h} hours ${m} minutes ${s} seconds to ${NEW_YEAR}`}>
            {d > 0 && (<><Digit value={d} label={d === 1 ? "Day" : "Days"} /><Colon /></>)}
            <Digit value={h} label="Hours" />
            <Colon />
            <Digit value={m} label="Minutes" />
            <Colon />
            <Digit value={s} label="Seconds" />
          </Stack>
        )}

        <Typography sx={{ mt: { xs: 4, md: 5 }, color: "rgba(245,239,226,.85)", fontSize: { xs: 16, md: 18 }, maxWidth: 620, mx: "auto" }}>
          {arrived
            ? `Thank you to every chef, caterer, hotel and ship supplier who worked with us in ${NEW_YEAR - 1}. Here's to a delicious ${NEW_YEAR}!`
            : "Party menus, midnight buffets, celebration desserts. Your kitchen's New Year's Eve essentials are ready at our counter."}
        </Typography>

        {!arrived && (
          <Stack direction="row" justifyContent="center" sx={{ mt: 3, gap: 1, flexWrap: "wrap" }}>
            {PARTY.map((p) => (
              <Box key={p.label} component={Link} to={p.to} sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, px: 1.75, py: 0.9, borderRadius: 99, textDecoration: "none", color: "#F5EFE2", fontSize: 14.5, fontWeight: 600,
                backgroundColor: "rgba(255,255,255,.07)", border: "1px solid rgba(245,239,226,.22)", transition: "transform .15s, background-color .15s", "&:hover": { backgroundColor: "rgba(217,190,124,.18)", transform: "translateY(-2px)" } }}>
                <span aria-hidden>{p.emoji}</span> {p.label}
              </Box>
            ))}
          </Stack>
        )}

        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} justifyContent="center" sx={{ mt: 4 }}>
          <Button href={wa} target="_blank" rel="noopener noreferrer" variant="contained" startIcon={<FaWhatsapp size={18} />}
            sx={{ height: 52, px: 3.5, borderRadius: 99, fontWeight: 700, backgroundColor: brand.gold, color: brand.ink, boxShadow: "0 10px 24px -10px rgba(201,162,78,.8)", "&:hover": { backgroundColor: brand.goldLight } }}>
            {arrived ? `Plan your ${NEW_YEAR} orders` : "Order for tonight's party"}
          </Button>
          <Button component={Link} to="/products" variant="outlined"
            sx={{ height: 52, px: 3.5, borderRadius: 99, color: "#F5EFE2", borderColor: "rgba(217,190,124,.6)", "&:hover": { borderColor: brand.goldLight, backgroundColor: "rgba(217,190,124,.1)" } }}>
            Browse the catalogue
          </Button>
        </Stack>
        <Typography sx={{ mt: 3, fontSize: 13, color: "rgba(245,239,226,.55)" }}>From Delux Enterprise &amp; Deluxe Food Stuff, Crawford Market</Typography>
      </Container>
    </Box>
  );
}
