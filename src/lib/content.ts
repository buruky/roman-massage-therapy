export type Treatment = {
  id: string;
  /** Opens this treatment's free times in Jane. Missing when it is booked by phone or not in Jane. */
  janeId?: number;
  name: string;
  /** Minutes. Missing when the client has not given a length. */
  minutes?: number;
  /** Dollars. Missing when the client has not given a price. */
  price?: number;
  /** The price is a starting price. */
  from?: boolean;
  note?: string;
  text: string;
  image?: Photo;
};

export type Photo = { src: string; alt: string; position?: string };

export const photos = {
  hero: { src: "/images/hero-wide.webp", alt: "A hand resting on a client's shoulder in low sunlight, a cream towel over the lower back", position: "50% 40%" },
  face: { src: "/images/face.webp", alt: "Woman with closed eyes and bare skin in hard sunlight", position: "50% 40%" },
  neck: { src: "/images/neck.webp", alt: "Neck and collarbones in soft shade", position: "50% 50%" },
  linen: { src: "/images/linen.webp", alt: "Folds of cream linen", position: "50% 50%" },
  towels: { src: "/images/towels.webp", alt: "White towels stacked in sunlight", position: "50% 50%" },
  // The client's own photos.
  stiroman: { src: "/images/stiroman.webp", alt: "Stiroman Tesfamichael smiling with arms crossed, in burgundy scrubs", position: "50% 12%" },
  roomBrown: { src: "/images/room-brown.webp", alt: "Massage table with white sheets and a brown blanket, beside a lit salt lamp and a wide window", position: "30% 70%" },
  roomPurple: { src: "/images/room-purple.webp", alt: "Massage table with white sheets and a purple blanket, in a sunlit room with a wide window", position: "40% 60%" },
  roomTray: { src: "/images/room-tray.webp", alt: "Glass jars of amber resin, wood pieces and white crystals on a towel-lined trolley", position: "50% 60%" },
  roomLamp: { src: "/images/room-lamp.webp", alt: "Treatment room with a massage table, a lit salt lamp and a window facing CF Chinook Centre", position: "60% 60%" },
} satisfies Record<string, Photo>;

// Prices and lengths copied from romanmassagetherapy.janeapp.com on 2026-12-25.
export const massages: Treatment[] = [
  {
    id: "deep-tissue",
    janeId: 4,
    name: "Deep tissue massage",
    minutes: 60,
    price: 120,
    text: "Slow, firm pressure that reaches the deeper layers of muscle. For tension that has settled in and will not let go.",
    image: { src: "/images/deep-tissue.webp", alt: "Two hands pressing along a client's back in low sunlight", position: "70% 40%" },
  },
  {
    id: "relaxation",
    janeId: 5,
    name: "Relaxation massage",
    minutes: 60,
    price: 115,
    text: "Swedish-style massage with gentle, flowing strokes. For everyday tightness, stress, or an hour of rest.",
    image: { src: "/images/relaxation.webp", alt: "Fingertips on a client's lower back beside a cream towel", position: "60% 50%" },
  },
  {
    id: "therapeutic",
    janeId: 10,
    name: "Therapeutic massage",
    minutes: 60,
    price: 140,
    text: "Starts with an assessment, then combines deep tissue, trigger point work and stretching around the area that bothers you.",
    image: { src: "/images/therapeutic.webp", alt: "Two hands working a client's lower back beside a draped white sheet", position: "60% 40%" },
  },
  {
    id: "hot-stone",
    janeId: 8,
    name: "Hot stone massage",
    minutes: 60,
    price: 140,
    text: "Smooth, heated basalt stones used together with massage by hand, to warm and loosen tight muscles.",
    image: { src: "/images/hot-stone.webp", alt: "Smooth black massage stones on a dark surface", position: "50% 40%" },
  },
  {
    id: "cupping",
    janeId: 7,
    name: "Cupping massage",
    minutes: 60,
    price: 140,
    text: "Cups are left in place for a few minutes or glided over oiled skin. Often chosen for a stiff back or neck.",
    image: { src: "/images/cupping.webp", alt: "A clear cup placed on a client's upper back", position: "40% 60%" },
  },
  {
    id: "prenatal",
    janeId: 6,
    name: "Prenatal massage",
    minutes: 60,
    price: 115,
    text: "Gentle massage during pregnancy for the lower back, hips, shoulders and legs.",
    image: { src: "/images/prenatal.webp", alt: "Pregnant person in a green dress resting both hands on their belly", position: "50% 50%" },
  },
  {
    id: "lymphatic",
    janeId: 9,
    name: "Manual lymphatic drainage",
    minutes: 60,
    price: 120,
    text: "Very light, slow strokes that encourage fluid to move. If you have had surgery or medical treatment, bring your doctor’s note.",
    image: { src: "/images/lymphatic.webp", alt: "Two hands holding and massaging a client's forearm", position: "55% 50%" },
  },
  {
    id: "under-18",
    janeId: 11,
    name: "Massage for under 18s",
    minutes: 60,
    price: 100,
    text: "For children and teens with tight muscles from sports or growth spurts, or who need help to relax.",
    image: photos.towels,
  },
];

/** Facials and body treatments. The treatments page shows the first two large. */
export const facials: Treatment[] = [
  {
    id: "microneedling",
    name: "Microneedling",
    minutes: 60,
    price: 250,
    from: true,
    note: "The price depends on the treatment area and serum. Call to book.",
    text: "A pen with very fine needles is passed over the skin. Stop peels, lasers and IPL about two weeks before.",
  },
  {
    id: "hydrafacial",
    janeId: 3,
    name: "Hydrafacial",
    minutes: 60,
    price: 150,
    from: true,
    note: "The price depends on the treatment you choose.",
    text: "Pause retinoids, exfoliating acids and scrubs for at least 48 hours before. Avoid sunburn, and skip waxing and threading for one to two weeks.",
  },
  {
    id: "european-facial",
    janeId: 14,
    name: "Classic European facial",
    minutes: 60,
    price: 99,
    text: "A hands-on facial in several steps: deep cleansing, gentle exfoliation, extraction where needed, massage and hydration.",
  },
  {
    id: "microdermabrasion",
    janeId: 13,
    name: "Microdermabrasion",
    minutes: 60,
    price: 120,
    text: "Gentle exfoliation that buffs away the dull top layer of skin.",
  },
  {
    id: "dermaplaning",
    janeId: 12,
    name: "Dermaplaning",
    minutes: 30,
    price: 50,
    text: "A fine blade lifts away dead skin and peach fuzz, so skin feels smoother the same day.",
  },
  {
    id: "body-steam",
    janeId: 15,
    name: "Aromatherapy body steam",
    minutes: 60,
    price: 120,
    text: "A traditional aromatic wood-steam bath, known as weyba tis. You are wrapped in a blanket or robe to hold in the fragrance.",
  },
  {
    id: "body-scrub",
    janeId: 16,
    name: "Body scrub and exfoliation",
    minutes: 60,
    price: 120,
    text: "A full-body scrub that gently removes dead skin cells and helps your moisturizer absorb.",
  },
  {
    id: "avologi",
    name: "Avologi facial",
    // TODO: on the intake form ("Avologi labs") but not in Jane or the client's price list. Still offered?
    text: "A facial with Avologi. Call or text to ask whether it suits your skin.",
  },
];

export const care = {
  massage: {
    before: [
      "Avoid a heavy meal before you come.",
      "Wear loose, comfortable clothing.",
      "If you have a health issue, bring a doctor’s note that gives permission for massage.",
    ],
    after: ["Keep hydrated.", "Expect some soreness."],
  },
  facial: {
    before: [
      "Avoid makeup for at least 24 to 48 hours.",
      "Microneedling: stop chemical peels, lasers and IPL about two weeks before.",
    ],
    after: ["Avoid makeup for 24 to 48 hours.", "Keep your face clean, with no harsh chemicals."],
  },
};

export const story = {
  statement:
    "I came to this work later than most, and I came because I love it.",
  body: [
    "I am passionate about self care, and I know how hard it is to find someone you trust with it.",
    "I want to help people feel more confident in themselves. I also want you to feel enough confidence in me to let me treat you.",
  ],
  bio: [
    "I completed the 300-hour massage therapy program at Makami College in Calgary, and I am a member in good standing of the Certified Registered Massage Therapist Association (CRMTA).",
    "I use neuromuscular techniques, including Swedish massage, myofascial release and cupping. I have a special interest in neck and lower back conditions, and I am certified in prenatal and postnatal massage.",
    "No two clients are alike, so I adapt each treatment to your needs and goals. My focus is on helping you relieve pain, restore balance and feel physically comfortable.",
  ],
  // TODO: confirm spelling and exact credential names with the client.
  training: [
    { field: "Massage therapy", place: "Makami College" },
    { field: "Esthetics and facials", place: "Joe Cepeda" },
  ],
};
