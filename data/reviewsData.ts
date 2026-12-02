export interface GoogleReview {
  id: string;
  name: string;
  meta: string;
  rating: number;
  quote: string;
}

export const reviewsData = {
  eyebrow: "TESTIMONIALS · お客様の声",
  headingLine1: "WORDS FROM",
  headingLine2: "OUR GUESTS",
  subtitle: "A few kind words from the people who make Matcha 116 special.",
  googleBadge: "4.9 ★ on Google Reviews · Greenwich Village, NYC",
  reviews: [
    {
      id: "sharna-hossain",
      name: "Sharna Hossain",
      meta: "Local Guide · 2 months ago",
      rating: 5,
      quote:
        "Genuinely the best matcha I ever had. Just rich enough without an overpowering “earthy” matcha taste and just the right amount of sweetness. Orange miso matcha is unmatched. They have to make it permanent!!",
    },
    {
      id: "windy-oktanaura",
      name: "Windy Oktanaura",
      meta: "Local Guide · 5 months ago",
      rating: 5,
      quote:
        "Really glad I tried this new matcha place in town. The flavor is on the milder side and not too intense, but still really good and refreshing. Totally worth the price for a good cup of matcha in the city. Friendly staff too!",
    },
    {
      id: "taylor-langmead",
      name: "Taylor Langmead",
      meta: "Local Guide · 2 months ago",
      rating: 5,
      quote:
        "Matcha was great! There was a line but it was only a 15 min wait. We went during a weekend where they were doing a specialty matcha — mango sticky rice!",
    },
    {
      id: "genevieve-dunn",
      name: "Genevieve Dunn",
      meta: "Local Guide · 1 month ago",
      rating: 5,
      quote:
        "Very solid matcha, strong flavor. It was a bit bitter for my taste, but I really appreciated being able to taste the authentic matcha.",
    },
    {
      id: "nyanni-lugo",
      name: "Nyanni Lugo",
      meta: "Google Review · 3 months ago",
      rating: 5,
      quote:
        "Vibes were super friendly, service was quick! Got the banana matcha latte and it was SOOO good. One of the best matchas I’ve had in the city so far!",
    },
    {
      id: "ashley-allen",
      name: "Ashley Allen",
      meta: "Local Guide · 4 months ago",
      rating: 5,
      quote:
        "This spot is so inviting and the flavors are well curated to pair with matcha. I highly recommend the rose matcha, it's very floral with a hint of sweetness. Rich in color & flavor so you know it's the real deal.",
    },
    {
      id: "martin-rhymer",
      name: "Martin Rhymer",
      meta: "Google Review · 4 months ago",
      rating: 5,
      quote:
        "It was a quiet, small, and cozy place in the West Village. The Rose matcha was good with oat milk. The balance was great, and nothing was overwhelming with taste. Highly recommended.",
    },
  ] as GoogleReview[],
};
