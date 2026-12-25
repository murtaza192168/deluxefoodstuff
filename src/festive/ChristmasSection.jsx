import React from "react";
import { Box, Button, Container, Grid, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import ProductCard from "../components/ProductCard";
import catalogue from "../data/catalogue.json";
import company from "../data/company";
import { brand, fonts } from "../theme";
import { inSeason } from "./season";

// Home page section for the Christmas & New Year season (see season.js for dates).
const FEATURED = ["marini-ladyfinger-biscuits", "lotus-biscoff-spread", "nutella-hazelnut-spread", "philadelphia-cream-cheese"];
const MORE = [
  { label: "Lotus Biscoff Biscuits", to: "/products?brand=Lotus" },
  { label: "Carnation Milk", to: "/products?q=carnation" },
  { label: "Hershey's Syrups", to: "/products?brand=Hershey's" },
  { label: "Monin Syrups", to: "/products?brand=Monin" },
  { label: "Maraschino Cherries", to: "/products?q=maraschino" },
  { label: "Maple Syrup", to: "/products?q=maple" },
];
const products = FEATURED.map((id) => catalogue.products.find((p) => p.id === id)).filter(Boolean);
const wa = `${company.whatsapp}?text=${encodeURIComponent(`Hello ${company.name}, I'd like a quote for Christmas and New Year baking supplies.`)}`;

function Snowflake({ sx }) {
  return (
    <Box component="svg" viewBox="0 0 24 24" aria-hidden sx={{ display: { xs: "none", md: "block" }, position: "absolute", fill: "none", stroke: "currentColor", strokeWidth: 1.2, strokeLinecap: "round", ...sx }}>
      <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M12 2l-2 2m2-2l2 2M12 22l-2-2m2 2l2-2M3.3 7l.7 2.7M3.3 7l2.7-.7M20.7 17l-2.7.7m2.7-.7l-.7-2.7M3.3 17l2.7.7M3.3 17l.7-2.7M20.7 7l-.7 2.7m.7-2.7l-2.7-.7" />
    </Box>
  );
}

export default function ChristmasSection() {
  const day = inSeason("christmasDay");
  return (
    <Box component="section" aria-label="Christmas and New Year" sx={{ position: "relative", overflow: "hidden", backgroundColor: brand.ink, color: "#F5EFE2", borderTop: "4px solid #8E2A31" }}>
      <Snowflake sx={{ color: "rgba(217,190,124,.14)", width: 150, top: 24, right: 24 }} />
      <Snowflake sx={{ color: "rgba(217,190,124,.10)", width: 84, bottom: 28, right: "38%" }} />
      
      <Container maxWidth="lg" sx={{ position: "relative", px: { xs: 2, sm: 3 }, py: { xs: 7, md: 10 } }}>
        <Grid container spacing={{ xs: 3, md: 6 }} alignItems="flex-end" sx={{ mb: { xs: 4, md: 5 } }}>
          <Grid size={{ xs: 12, md: 7 }}>
            <Typography sx={{ fontSize: 12.5, fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: brand.goldLight }}>
              {day ? "Delux Enterprise & Deluxe Food Stuff · Season's greetings" : "Season's greetings · Christmas & New Year"}
            </Typography>
            <Typography component="h2" sx={{ fontFamily: fonts.serif, fontWeight: 600, fontSize: { xs: 38, md: 52 }, lineHeight: 1.05, mt: 1.5 }}>
              {day ? (
                <>
                  <Box component="span" sx={{ fontStyle: "italic", color: brand.goldLight }}>Merry Christmas</Box> from the Delux family
                </>
              ) : (
                "Stock up for festive menus"
              )}
            </Typography>
            <Typography sx={{ mt: 2, color: "rgba(245,239,226,.78)", fontSize: { xs: 15.5, md: 17 }, maxWidth: 560 }}>
              {day
                ? "Thank you to every chef, caterer, hotel and ship supplier who trusted our counter this year. Planning New Year's Eve menus? These are ready at our counter."
                : "Tiramisu, cheesecakes, Christmas desserts and New Year's Eve menus. The bakery and café favourites kitchens ask for most this season, ready at our counter."}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            <Stack direction="row" sx={{ gap: 1, flexWrap: "wrap", justifyContent: { md: "flex-end" } }}>
              {MORE.map((m) => (
                <Box
                  key={m.label}
                  component={Link}
                  to={m.to}
                  sx={{ px: 1.5, py: 0.75, fontSize: 13.5, color: "#F5EFE2", textDecoration: "none", border: "1px solid rgba(217,190,124,.45)", "&:hover": { backgroundColor: "rgba(217,190,124,.15)" } }}
                >
                  {m.label}
                </Box>
              ))}
            </Stack>
          </Grid>
        </Grid>

        <Grid container spacing={{ xs: 1.5, sm: 2.5 }}>
          {products.map((p) => (
            <Grid key={p.id} size={{ xs: 6, md: 3 }} sx={{ color: brand.text }}>
              <ProductCard product={p} />
            </Grid>
          ))}
        </Grid>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} alignItems={{ sm: "center" }} sx={{ mt: { xs: 4, md: 5 } }}>
          <Button
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            variant="contained"
            startIcon={<FaWhatsapp size={18} />}
            sx={{ height: 50, px: 3, backgroundColor: brand.gold, color: brand.ink, "&:hover": { backgroundColor: brand.goldLight } }}
          >
            Get a festive quote
          </Button>
          <Typography sx={{ fontSize: 14, color: "rgba(245,239,226,.65)" }}>
            Wishing you a joyful Christmas and a prosperous New Year, from Delux Enterprise &amp; Deluxe Food Stuff.
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
