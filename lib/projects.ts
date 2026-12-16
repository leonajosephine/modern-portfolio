export type ProjectLinkKind =
  | "live"
  | "repo"
  | "figma"
  | "video"
  | "case"
  | "app";

export type ProjectLink = {
  label: string;
  href: string;
  kind?: ProjectLinkKind;
};

export type MediaSpan = "single" | "full";

type MediaLayout = {
  span?: MediaSpan;
  aspectRatio?: string;
  fit?: "cover" | "contain";
  unoptimized?: boolean;
};

export type Media =
  | ({ type: "image"; src: string; alt?: string } & MediaLayout)
  | ({ type: "gif"; src: string; alt?: string } & MediaLayout)
  | ({ type: "video"; src: string; poster?: string } & MediaLayout)
  | ({ type: "youtube"; id: string; title?: string } & MediaLayout);

export type Block =
  | { type: "text"; title?: string; body: string }
  | { type: "bullets"; title?: string; items: string[] }
  | { type: "stack"; title?: string; items: string[] }
  | {
      type: "metrics";
      title?: string;
      items: { label: string; value: string }[];
    }
  | { type: "gallery"; title?: string; items: Media[] };

export type ProjectCategory = "coding" | "design" | "3d";

export type Project = {
  slug: string;
  title: string;
  short: string;
  cover: string;
  coverUnoptimized?: boolean;
  hero: Media;
  categories: [ProjectCategory, ...ProjectCategory[]];
  gradient?: "sunset" | "aurora" | "forest" | "ice";
  tags?: string[];
  meta?: {
    role?: string;
    year?: string;
    duration?: string;
    team?: string;
  };
  links?: ProjectLink[];
  blocks: Block[];
  size?: "normal" | "wide" | "tall" | "big";
};

export const projects: Project[] = [
  {
    slug: "aurem",
    title: "Aurem",
    short:
      "As someone who's never seen without a ton of jewelry, creating my own luxury brand playground felt like the perfect opportunity to combine branding, storytelling and frontend development.",
  
    cover: "/images/aurem/responsive.png",
  
    hero: {
      type: "image",
      src: "/images/aurem/hero.png",
      alt: "Aurem jewelry website",
    },
  
    categories: ["design", "coding"],
  
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Branding",
      "Art Direction",
      "AI Imagery",
    ],
  
    meta: {
      role: "UI Designer & Frontend Developer",
      year: "2026",
      duration: "1 week",
      team: "Solo",
    },
  
    links: [],
  
    blocks: [
      {
        type: "text",
        title: "Why Aurem?",
        body:
          "My love of jewelry became a chance to build a luxury brand from scratch, with its own identity, campaign imagery and shopping experience.",
      },
  
      {
        type: "text",
        title: "From Identity to Experience",
        body:
          "Typography, colour and product photography shaped the brand first. The website carries that direction through collections, product pages and editorial stories.",
      },
  
      {
        type: "metrics",
        title: "My Contribution",
        items: [
          {
            label: "Brand Strategy & Art Direction",
            value:
              "Visual identity, typography, colour palette and campaign direction.",
          },
          {
            label: "UX/UI Design",
            value:
              "Responsive collection and product pages with an editorial approach.",
          },
          {
            label: "Frontend Development",
            value:
              "Reusable components built with Next.js, TypeScript and Tailwind CSS.",
          },
        ],
      },
  
      {
        type: "bullets",
        title: "Project Highlights",
        items: [
          "AI campaign imagery directed through custom moodboards",
          "Consistent storytelling across brand, products and editorial layouts",
          "Responsive shopping journeys across screen sizes",
        ],
      },
  
      {
        type: "stack",
        title: "Tech & Tools",
        items: [
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
          "Figma",
          "AI Image Generation",
        ],
      },
      {
        type: "gallery",
        title: "Selected Work",
        items: [
          {
            type: "image",
            src: "/images/aurem/responsive2.png",
            alt: "Responsive mockups",
            span: "full",
          },
          {
            type: "image",
            src: "/images/aurem/collection.png",
            alt: "Collection page",
          },
          {
            type: "image",
            src: "/images/aurem/collection2.png",
            alt: "Collection overview",
          },
          {
            type: "image",
            src: "/images/aurem/pdp1.png",
            alt: "Product detail page",
            span: "full",
          },
          {
            type: "image",
            src: "/images/aurem/pdp2.png",
            alt: "Product detail page detail",
          },
          {
            type: "image",
            src: "/images/aurem/explore.png",
            alt: "Explore section",
          },
          {
            type: "image",
            src: "/images/aurem/featured.png",
            alt: "Featured products",
          },
          {
            type: "image",
            src: "/images/aurem/campaign.png",
            alt: "Campaign artwork",
            span: "full",
          },
          {
            type: "image",
            src: "/images/aurem/editorialSplit.png",
            alt: "Editorial split layout",
          },
        ],
      },
    ],
  
    size: "big",
  },

  {
    slug: "crumb",
    title: "CRUMB",
    short:
      "A sandwich shop brand concept with a playful wordmark, hand-drawn food illustrations and a blue-and-white identity that carries from packaging to the shop itself.",
    cover: "/images/crumb/poster-05-melt-down-alternate.webp",
    hero: {
      type: "image",
      src: "/images/crumb/hero-posters-37c08167e9.webp",
      alt: "CRUMB sandwich campaign posters displayed in a tiled wall frame",
      aspectRatio: "1835 / 1024",
    },
    categories: ["design"],
    tags: ["Brand Identity", "Graphic Design", "Packaging", "Art Direction", "Hospitality"],
    meta: {
      role: "Brand Designer & Art Director",
      year: "2026",
      team: "Personal Concept",
    },
    links: [
      {
        label: "Figma Board",
        href: "https://www.figma.com/design/TE65GXOF73yoBHruxl818D?node-id=169-2",
        kind: "figma",
      },
      {
        label: "Figma Slides",
        href: "https://www.figma.com/deck/RixjG3memV403jg37q5KXt/CRUMB--Brand-Presentation?node-id=2-2&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1",
        kind: "figma",
      },
    ],
    blocks: [
      {
        type: "text",
        title: "A Brand Built Around a Good Sandwich",
        body:
          "CRUMB is a self-initiated sandwich shop concept built around fresh food and an approachable visual identity. A custom wordmark, blue-and-white palette and warm red accents give the brand a recognisable character across print, packaging and physical spaces.",
      },
      {
        type: "bullets",
        title: "Identity & Applications",
        items: [
          "Wordmark, colour palette and a type system pairing Manrope with IBM Plex Mono",
          "Hand-drawn ingredient illustrations, patterns and food-led campaign posters",
          "Sandwich packaging, carry bags, coffee cups, iced tea cups, stickers and menus",
          "Dine-in details, interior and storefront mockups extending the identity into a complete shop concept",
        ],
      },
      {
        type: "stack",
        title: "Tools & Deliverables",
        items: ["Figma", "Brand Guidelines", "Brand Presentation", "AI-assisted Concept Mockups"],
      },
      {
        type: "gallery",
        title: "Identity & Graphic Language",
        items: [
          { type: "image", src: "/images/crumb/identity.png", alt: "CRUMB custom wordmark in blue, white and black", span: "full", aspectRatio: "1920 / 1080", fit: "contain" },
          { type: "image", src: "/images/crumb/palette.png", alt: "CRUMB palette with blue, white, red and ink", aspectRatio: "1920 / 1080", fit: "contain" },
          { type: "image", src: "/images/crumb/illustrations.png", alt: "Hand-drawn ingredient illustrations, red checks and blue stripes", aspectRatio: "1920 / 1080", fit: "contain" },
        ],
      },
      {
        type: "gallery",
        title: "Packaging & Everyday Details",
        items: [
          { type: "image", src: "/images/crumb/pocket.webp", alt: "Sandwich in a CRUMB illustrated paper pocket", aspectRatio: "1536 / 1024", fit: "contain" },
          { type: "image", src: "/images/crumb/coffee.webp", alt: "CRUMB coffee cups with oversized blue lettering", aspectRatio: "1536 / 1024", fit: "contain" },
          { type: "image", src: "/images/crumb/tea.webp", alt: "Classic Lemon and Peachy Hibiscus iced tea packaging", aspectRatio: "1536 / 1024", fit: "contain" },
          { type: "image", src: "/images/crumb/stickers.webp", alt: "CRUMB logo, ingredient and checkerboard stickers", aspectRatio: "1620 / 971", fit: "contain" },
          { type: "image", src: "/images/crumb/menu.webp", alt: "CRUMB tabletop menu concept with sandwiches, iced tea and coffee", aspectRatio: "1536 / 1024", fit: "contain" },
          { type: "image", src: "/images/crumb/dining.webp", alt: "CRUMB dine-in concept with illustrated tableware and sandwiches", aspectRatio: "1536 / 1024", fit: "contain" },
        ],
      },
      {
        type: "gallery",
        title: "The Brand in the World",
        items: [
          { type: "image", src: "/images/crumb/posters-framed.webp", alt: "Three framed CRUMB campaign posters", span: "full", aspectRatio: "3 / 2", fit: "contain" },
          { type: "image", src: "/images/crumb/posters.webp", alt: "Nine CRUMB food campaign posters on a street billboard", span: "full", aspectRatio: "1478 / 1064", fit: "contain" },
          { type: "image", src: "/images/crumb/interior.webp", alt: "CRUMB sandwich shop interior concept with stainless steel counter and warm seating", aspectRatio: "1536 / 1024", fit: "contain" },
          { type: "image", src: "/images/crumb/storefront.webp", alt: "CRUMB corner shop exterior with blue-and-white awning and campaign posters", aspectRatio: "1536 / 1024", fit: "contain" },
        ],
      },
    ],
    size: "tall",
  },
  {
    "slug": "momo",
    "title": "momo",
    "short": "A café brand concept for coffee, waffles and staying a little longer. Handwritten lettering, fine cat illustrations and powder blue bring a warm, playful character to everyday café details.",
    "cover": "/images/momo/cards-0e0c40ad9d.webp",
    "hero": {
      "type": "image",
      "src": "/images/momo/posters-ab0846a351.webp",
      "aspectRatio": "1080 / 720",
      "fit": "contain",
      "alt": "Momo café poster mockups pairing a hand-drawn cat with blueberry waffles",
      "span": "full"
    },
    "categories": [
      "design"
    ],
    "tags": [
      "Brand Identity",
      "Graphic Design",
      "Packaging",
      "Illustration",
      "Art Direction",
      "Hospitality"
    ],
    "meta": {
      "role": "Brand Designer & Art Director",
      "year": "2026",
      "team": "Personal Concept"
    },
    "links": [
      {
        "label": "Figma Board",
        "href": "https://www.figma.com/design/huAaB48bcJ9Cf59H2i9JHS?node-id=134-2",
        "kind": "figma"
      }
    ],
    "blocks": [
      {
        "type": "text",
        "title": "Stay a Little",
        "body": "momo is a self-initiated café concept built around coffee and waffles with toppings chosen on site. A handwritten wordmark and a family of quietly expressive cats give the identity a personal feel, balanced by clear typography, warm off-white and powder blue."
      },
      {
        "type": "bullets",
        "title": "Identity & Everyday Details",
        "items": [
          "Handwritten wordmark, M seal and fine-line cat illustrations for a flexible visual identity",
          "Takeaway cups, business cards, napkins, receipts and stamp-inspired Waffelpost stickers",
          "Posters combining character illustrations, small café moments and close-up waffle imagery"
        ]
      },
      {
        "type": "gallery",
        "title": "A Little Character",
        "items": [
          {
            "type": "image",
            "src": "/images/momo/identity-f32379b482.webp",
            "aspectRatio": "2360 / 500",
            "fit": "contain",
            "alt": "Momo café identity with handwritten wordmark, M seal and cats sharing waffles",
            "span": "full"
          },
          {
            "type": "image",
            "src": "/images/momo/cards-0e0c40ad9d.webp",
            "aspectRatio": "1080 / 720",
            "fit": "contain",
            "alt": "Momo blue and cream business cards presented against a café interior",
            "span": "single"
          },
          {
            "type": "image",
            "src": "/images/momo/waffle-post-85cddecd11.webp",
            "aspectRatio": "661 / 720",
            "fit": "contain",
            "alt": "Momo stamp-shaped Waffelpost illustration with a newspaper-reading cat",
            "span": "single"
          },
          {
            "type": "image",
            "src": "/images/momo/waffle-date-9dc495879e.webp",
            "aspectRatio": "661 / 720",
            "fit": "contain",
            "alt": "Momo Waffelpost stamp with two cats sharing waffles in front of an espresso machine",
            "span": "single"
          }
        ]
      },
      {
        "type": "gallery",
        "title": "Coffee to Go",
        "items": [
          {
            "type": "image",
            "src": "/images/momo/coffee-in-hand-5f6bb24022.webp",
            "aspectRatio": "768 / 960",
            "fit": "contain",
            "alt": "Momo coffee cup with handwritten logo and espresso cat held in one hand",
            "span": "single"
          },
          {
            "type": "image",
            "src": "/images/momo/takeaway-b4d598014a.webp",
            "aspectRatio": "768 / 960",
            "fit": "contain",
            "alt": "Momo takeaway coffee and a sample receipt against a blue-tiled café counter",
            "span": "single"
          }
        ]
      },
      {
        "type": "gallery",
        "title": "Out in the City",
        "items": [
          {
            "type": "image",
            "src": "/images/momo/billboard-maple-d6fd8223c4.webp",
            "aspectRatio": "2644 / 1974",
            "fit": "contain",
            "alt": "Momo street billboard with a coffee cat and butter and maple syrup waffles",
            "span": "single"
          },
          {
            "type": "image",
            "src": "/images/momo/billboard-chocolate-e3597e3a4b.webp",
            "aspectRatio": "2646 / 1976",
            "fit": "contain",
            "alt": "Momo street billboard with two cats and chocolate and hazelnut waffles",
            "span": "single"
          }
        ]
      },
      {
        "type": "stack",
        "title": "Design Toolkit",
        "items": [
          "Figma",
          "Visual Identity",
          "Illustration",
          "Print & Packaging Design",
          "AI-assisted Imagery & Mockups"
        ]
      }
    ],
    "size": "normal"
  },
  {
    "slug": "claye",
    "title": "Claye",
    "short": "An editorial identity for a ceramics atelier, bringing expressive handwriting and floral ink drawings to packaging, social content and the Atelier Notes magazine series.",
    "cover": "/images/claye/magazine-silver-c886b2da48.webp",
    "hero": {
      "type": "image",
      "src": "/images/claye/magazine-laptop-cover-be20df0a41.webp",
      "alt": "Claye Atelier Notes Silver Fantasy cover presented on a laptop mockup",
      "span": "full",
      "aspectRatio": "1448 / 1086",
      "fit": "contain"
    },
    "categories": [
      "design"
    ],
    "tags": [
      "Brand Identity",
      "Art Direction",
      "Packaging",
      "Editorial Design",
      "Social Media",
      "Ceramics"
    ],
    "meta": {
      "role": "Brand Designer & Art Director",
      "year": "2026",
      "team": "Personal Concept"
    },
    "links": [
      {
        "label": "Figma Brand World",
        "href": "https://www.figma.com/design/4XRjNt62k4Hpwn3vZxT3Ev?node-id=202-2",
        "kind": "figma"
      },
      {
        "label": "Figma Design Overview",
        "href": "https://www.figma.com/design/4XRjNt62k4Hpwn3vZxT3Ev?node-id=210-2",
        "kind": "figma"
      }
    ],
    "blocks": [
      {
        "type": "text",
        "title": "A Little Piece of the Atelier",
        "body": "Claye is a self-initiated brand concept for a ceramics atelier centred on individual pieces and small, changing editions. Hand-drawn wordmarks, floral ink drawings and tactile paper create a personal identity across physical and editorial applications."
      },
      {
        "type": "bullets",
        "title": "Identity & Applications",
        "items": [
          "Two handwritten wordmarks, floral illustrations and a palette of paper, warm ink and soft colour accents",
          "Azeret Mono for details, Pinyon Script for expressive accents and La Belle Aurore for personal notes",
          "Carry bags, ceramic gift boxes, patterned tissue, paper bands, stickers, greeting cards and business cards",
          "A nine-post Instagram grid and three Atelier Notes magazine covers with editorial spreads",
          "Art direction for ceramic forms, glazes, silver details and a furnished atelier concept"
        ]
      },
      {
        "type": "stack",
        "title": "Tools & Deliverables",
        "items": [
          "Figma",
          "Visual Identity",
          "Packaging Artwork",
          "Editorial Layouts",
          "Social Media Design",
          "AI-assisted Product & Brand Mockups"
        ]
      },
      {
        "type": "gallery",
        "title": "Identity & Graphic Language",
        "items": [
          {
            "type": "image",
            "src": "/images/claye/identity-50e66322e8.webp",
            "alt": "Claye sweeping and compact handwritten wordmarks",
            "span": "full",
            "aspectRatio": "2360 / 643",
            "fit": "contain"
          },
          {
            "type": "image",
            "src": "/images/claye/palette-3c3948065b.webp",
            "alt": "Claye six-colour palette of paper, butter, powder blue, blush, berry and ink",
            "span": "single",
            "aspectRatio": "2360 / 304",
            "fit": "contain"
          },
          {
            "type": "image",
            "src": "/images/claye/typography-6ac793ce49.webp",
            "alt": "Claye typographic roles for Azeret Mono, Pinyon Script and La Belle Aurore",
            "span": "single",
            "aspectRatio": "2358 / 274",
            "fit": "contain"
          },
          {
            "type": "image",
            "src": "/images/claye/illustrations-1eefaa8cee.webp",
            "alt": "Claye floral ink illustrations and atelier seals",
            "span": "full",
            "aspectRatio": "2320 / 418",
            "fit": "contain"
          }
        ]
      },
      {
        "type": "gallery",
        "title": "Packaging & Small Details",
        "items": [
          {
            "type": "image",
            "src": "/images/claye/packaging-104da76351.webp",
            "alt": "Claye carry bag, gift box, floral tissue, paper band, greeting cards and stickers",
            "span": "full",
            "aspectRatio": "1536 / 1024",
            "fit": "contain"
          },
          {
            "type": "image",
            "src": "/images/claye/cards-4776d0bd01.webp",
            "alt": "Current Claye business card mockups with handwritten lettering and berry floral illustrations",
            "span": "single",
            "aspectRatio": "1150 / 772",
            "fit": "contain"
          },
          {
            "type": "image",
            "src": "/images/claye/cards-back-ac65c13978.webp",
            "alt": "Claye business card reverse with cream typography on berry paper",
            "span": "single",
            "aspectRatio": "2528 / 1696",
            "fit": "contain"
          },
          {
            "type": "image",
            "src": "/images/claye/cards-stickers-f17e679a07.webp",
            "alt": "Claye pastel illustrated cards and floral stickers displayed in ceramic holders",
            "span": "full",
            "aspectRatio": "4800 / 3200",
            "fit": "contain"
          }
        ]
      },
      {
        "type": "gallery",
        "title": "Atelier Notes & Social",
        "items": [
          {
            "type": "image",
            "src": "/images/claye/cover-editorial-f3848962df.webp",
            "alt": "Current Atelier Notes Issue 01 printed magazine mockup with an organic berry bowl",
            "span": "single",
            "aspectRatio": "1150 / 1541",
            "fit": "contain"
          },
          {
            "type": "image",
            "src": "/images/claye/magazine-silver-c886b2da48.webp",
            "alt": "Current Atelier Notes Issue 03 printed magazine mockup for Silver Fantasy",
            "span": "single",
            "aspectRatio": "1150 / 1428",
            "fit": "contain"
          },
          {
            "type": "image",
            "src": "/images/claye/instagram-3fc6cb569a.webp",
            "alt": "Current Claye Instagram grid from the final brand world",
            "span": "full",
            "aspectRatio": "1400 / 1407",
            "fit": "contain"
          }
        ]
      },
      {
        "type": "gallery",
        "title": "Product & Material Studies",
        "items": [
          {
            "type": "image",
            "src": "/images/claye/bowls-cb3684c56c.webp",
            "alt": "Claye bowls and serving pieces shown together as a current product group",
            "span": "single",
            "aspectRatio": "1280 / 960",
            "fit": "contain"
          },
          {
            "type": "image",
            "src": "/images/claye/vases-216c3c466d.webp",
            "alt": "Current Claye vase collection in a coordinated group still life",
            "span": "single",
            "aspectRatio": "1280 / 960",
            "fit": "contain"
          },
          {
            "type": "image",
            "src": "/images/claye/home-objects-9b4ad213f5.webp",
            "alt": "Claye sculptural bookends and paired candleholders",
            "span": "single",
            "aspectRatio": "1536 / 1024",
            "fit": "contain"
          },
          {
            "type": "image",
            "src": "/images/claye/mug-e2cecfa7df.webp",
            "alt": "Claye ceramic mug with speckled natural glaze and pale blue stones in silver settings",
            "span": "single",
            "aspectRatio": "2244 / 2804",
            "fit": "contain"
          },
          {
            "type": "image",
            "src": "/images/claye/silver-vase-ea61684dec.webp",
            "alt": "Claye Silver Fantasy sculptural vase",
            "span": "single",
            "aspectRatio": "1024 / 1536",
            "fit": "contain"
          }
        ]
      },
      {
        "type": "gallery",
        "title": "Inside the Atelier",
        "items": [
          {
            "type": "image",
            "src": "/images/claye/atelier-97046cc470.webp",
            "alt": "Furnished Claye ceramics atelier concept with product displays and brand applications",
            "span": "full",
            "aspectRatio": "1536 / 1024",
            "fit": "contain"
          }
        ]
      }
    ],
    "size": "tall"
  },
  {
    slug: "reading-list-app",
    title: "Reading App",
    short:
      "Inspired by my love for fantasy books - I designed the reading app I would love to have myself: Part digital bookshelf, part reading journal and themes to choose from.",
    cover: "/images/readingList/dark-candlelight.png",
    coverUnoptimized: true,
    hero: {
      type: "image",
      src: "/images/readingList/cover-live.png",
      alt: "Lunara dark mode on iPhone beside books and a candle",
      aspectRatio: "4 / 3",
      fit: "contain",
      unoptimized: true,
    },
    categories: ["design", "coding"],
    tags: [
      "React Native",
      "Expo",
      "TypeScript",
      "Supabase",
      "Google Books API",
      "Mobile UX",
    ],
    meta: {
      role: "Product Designer & App Developer",
      year: "2026",
      team: "Solo",
    },
    links: [
      // Add live, app store or repository links once they are ready.
      // {
      //   label: "GitHub Repository",
      //   href: "https://...",
      //   kind: "repo",
      // },
    ],
    blocks: [
      {
        type: "text",
        title: "A Reading App That Feels Like Yours",
        body:
          "Since I love books, I wanted to create a reading app that felt less like a database and more like a personal reading space — somewhere to collect stories, track progress and organize the books that matter to you.",
      },
      {
        type: "text",
        title: "Overview",
        body:
          "A personal bookshelf, reading journal and space to connect — with detailed tracking and sharing features organised around a calm, customisable reading experience.",
      },
      {
        type: "bullets",
        title: "Make It Yours",
        items: [
          "Nine visual themes, each with an optional illustrated header",
          "A welcome message and guided introduction to help you settle in",
        ],
      },
      {
        type: "bullets",
        title: "Follow Your Reading Journey",
        items: [
          "Reading rings, a yearly reading goal and progress for every book you’re currently reading",
          "A reading-year recap with your finished books, longest read and most-read genre",
        ],
      },
      {
        type: "bullets",
        title: "Build Your Bookshelf",
        items: [
          "Your whole library at a glance, with TBR, Reading and Done statuses",
          "Custom lists with cover previews, list or grid views, sorting and search — easy to rename or delete",
          "Find books in your own library or discover new titles through book search",
        ],
      },
      {
        type: "bullets",
        title: "Reflect, Share & Connect",
        items: [
          "Book detail pages with quotes, personal notes, star ratings and ratings for qualities such as romance and humour",
          "Share lists as text or Pinterest-style cover collages; share individual books with your quotes, notes and ratings",
          "Add friends, discover books you have in common and see who is reading or has finished a book",
        ],
      },
      {
        type: "stack",
        title: "Tech & Tools",
        items: [
          "React Native",
          "Expo",
          "TypeScript",
          "Supabase",
          "Google Books API",
          "iOS",
          "Android",
        ],
      },
      {
        type: "gallery",
        title: "Selected Screens",
        items: [
          {
            type: "image",
            src: "/images/readingList/light-dark-reading.png",
            alt: "Lunara light and dark modes side by side in a candlelit reading nook",
            span: "single",
            aspectRatio: "3 / 2",
            fit: "contain",
            unoptimized: true,
          },
          {
            type: "image",
            src: "/images/readingList/home-quiet.png",
            alt: "Dragon’s Keep home screen with reading goal and current book",
            span: "single",
            aspectRatio: "4 / 3",
            fit: "contain",
            unoptimized: true,
          },
          {
            type: "image",
            src: "/images/readingList/features-live.png",
            alt: "Reading lists on iPad and iPhone alongside the book detail screen",
            span: "full",
            aspectRatio: "4 / 3",
            fit: "contain",
            unoptimized: true,
          },
          {
            type: "image",
            src: "/images/readingList/court-quiet.png",
            alt: "Book Court home screen in a moonlit reading setting",
            span: "single",
            aspectRatio: "4 / 3",
            fit: "contain",
            unoptimized: true,
          },
        ],
      },
      {
        type: "gallery",
        title: "Themes & Collections",
        items: [
          {
            type: "image",
            src: "/images/readingList/themes-five-overview.png",
            alt: "Light, Dark, Dragon’s Keep, Rose Petals and Midnight Archives themes",
            span: "full",
            aspectRatio: "2067 / 761",
            fit: "contain",
            unoptimized: true,
          },
          {
            type: "image",
            src: "/images/readingList/themes-four-overview.png",
            alt: "Book Court, Frosted Reverie, Calming Matcha and Earthy Terracotta themes",
            span: "full",
            aspectRatio: "2 / 1",
            fit: "contain",
            unoptimized: true,
          },
          {
            type: "image",
            src: "/images/readingList/collections-share-overview.png",
            alt: "Reading lists, Fantasy Fav‘s details and its shareable book-cover image",
            span: "full",
            aspectRatio: "3 / 2",
            fit: "contain",
            unoptimized: true,
          },
        ],
      },
    ],
    size: "big",
  },
  {
    slug: "offgrid",
    title: "Offgrid",
    short:
      "A travel concept for slowing down: immersive landscapes, a curated collection of places and a visual identity built around the feeling of getting away.",
    cover: "/images/offgrid/macbook-hero.png",
    coverUnoptimized: true,
    hero: {
      type: "image",
      src: "/images/offgrid/macbook-hero.png",
      alt: "Offgrid’s navigation and alpine homepage hero displayed on a MacBook",
      aspectRatio: "4 / 3",
      fit: "contain",
      unoptimized: true,
    },
    categories: ["design", "coding"],
    tags: ["Travel", "Art Direction", "UI / UX", "React", "Vite"],
    meta: {
      role: "UI Designer & Frontend Developer",
      year: "2026",
      team: "Personal Concept",
    },
    blocks: [
      {
        type: "text",
        title: "Less Signal, More Somewhere",
        body:
          "Offgrid explores a slower way to discover places. Layered landscape imagery, oversized type and a restrained green palette give this independent travel concept a sense of space and calm.",
      },
      {
        type: "bullets",
        title: "Design & Experience",
        items: [
          "Layered hero with editable typography behind the mountains",
          "Filter places by region, trip length and landscape",
          "Destination details, illustrative itineraries and a browser-local saved collection",
          "Responsive layouts and an editorial travel journal",
        ],
      },
      {
        type: "text",
        title: "Project Scope",
        body:
          "Designed and built as a portfolio prototype, with illustrative destinations and imagery. It does not offer bookings or live availability.",
      },
      {
        type: "stack",
        title: "Tech & Tools",
        items: ["React", "Vite", "CSS", "Local Storage", "AI Imagery"],
      },
      {
        type: "gallery",
        title: "Full Website",
        items: [
          {
            type: "image",
            src: "/images/offgrid/full-page.png",
            alt: "Full Offgrid website: alpine hero, destination collection, journal and footer",
            span: "full",
            aspectRatio: "2772 / 7936",
            fit: "contain",
            unoptimized: true,
          },
        ],
      },
    ],
    size: "big",
  },
  {
    slug: "atlumen",
    title: "Atlumen",

    short:
      "Building Atlumen meant shaping the brand from the ground up — from visual identity and art direction to a responsive digital experience for an AI tool built for expert workflows.",

    cover: "/images/atlumen/cover.png",

    hero: {
      type: "image",
      src: "/images/atlumen/responsive-live.webp",
      alt: "Atlumen's live website on desktop, laptop and mobile, showing frames from the video hero",
      fit: "contain",
    },

    categories: ["design", "coding"],

    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Branding",
      "Art Direction",
      "UI / UX",
      "AI",
    ],

    meta: {
      role: "UI Designer & Frontend Developer",
      year: "2026",
      team: "Client Project",
    },

    links: [
      { label: "Live Website", href: "https://atlumen.ai", kind: "live" },
    ],

    blocks: [
      {
        type: "text",
        title: "From Blank Canvas to Brand",
        body:
          "I shaped Atlumen’s visual identity, art direction and responsive website from the ground up, creating a consistent presence for an AI product.",
      },

      {
        type: "text",
        title: "Designed Around the Product",
        body:
          "The website introduces complex expert workflows through clear messaging, product-focused sections and a distinct visual identity.",
      },

      {
        type: "metrics",
        title: "My Contribution",
        items: [
          {
            label: "Branding & Art Direction",
            value:
              "Visual identity, creative direction and brand imagery.",
          },
          {
            label: "UX / UI Design",
            value:
              "Responsive layouts that make the product easy to understand.",
          },
          {
            label: "Frontend Development",
            value:
              "Reusable frontend components for the complete website.",
          },
        ],
      },

      {
        type: "bullets",
        title: "Highlights",
        items: [
          "Video-led hero and coordinated brand imagery",
          "Clear sections for features, security and use cases",
          "Consistent experience across desktop, tablet and mobile",
        ],
      },

      {
        type: "stack",
        title: "Tech & Tools",
        items: [
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
          "Figma",
          "AI",
        ],
      },

      {
        type: "gallery",
        title: "Selected Work",
        items: [
          {
            type: "image",
            src: "/images/atlumen/laptop-live.webp",
            alt: "Atlumen on a laptop with a frame from the live video hero",
            span: "full",
            aspectRatio: "4 / 3",
          },
          {
            type: "image",
            src: "/images/atlumen/overview-live.webp",
            alt: "Angled overview of Atlumen's live hero, functions, security and use-case sections",
            span: "full",
            aspectRatio: "4 / 3",
          },
          {
            type: "image",
            src: "/images/atlumen/working-live.webp",
            alt: "Working at a laptop displaying Atlumen's live website",
            span: "full",
            aspectRatio: "4 / 3",
          },
          {
            type: "image",
            src: "/images/atlumen/atlumenBrand.png",
            alt: "Atlumen brand board with logo system, colors, typography and UI elements",
            span: "full",
            aspectRatio: "1129 / 1849",
            fit: "contain",
          },
        ],
      },
    ],

    size: "wide",
  },
  {
    slug: "eightsquared",
    title: "Eightsquared",
    short:
      "A modern responsive website for an AI company with a clean, minimal and technical visual direction.",
    cover: "/images/e2/e2_hero.png",
    hero: {
      type: "image",
      src: "/images/e2/e2_hero.png",
      alt: "Eightsquared hero",
    },
    categories: ["design", "coding"],
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Responsive Design",
      "Dark Mode",
      "UI Design",
    ],
    meta: {
      role: "UI Designer & Frontend Developer",
      year: "2026",
      duration: "2 weeks",
      team: "Client Project",
    },
    links: [
      {
        label: "Live Demo",
        href: "https://eightsquared.vercel.app",
        kind: "live",
      },
      // Add the correct repository link once it is ready.
      // {
      //   label: "GitHub Repository",
      //   href: "https://...",
      //   kind: "repo",
      // },
    ],
    blocks: [
      {
        type: "text",
        title: "Making AI Feel Clear, Not Cold",
        body:
          "The project explores how an AI company can feel innovative and technically credible without relying on an overly cold or generic visual language.",
      },
      {
        type: "text",
        title: "Goal",
        body:
          "Create a responsive company website that presents services, work and brand positioning through a clean, minimal and distinctly technical aesthetic.",
      },
      {
        type: "bullets",
        title: "Highlights",
        items: [
          "Responsive layouts for desktop, tablet and mobile",
          "Coordinated light and dark themes",
          "Reusable component system",
          "Clear visual hierarchy for technical content",
          "Brand identity and digital design direction",
        ],
      },
      {
        type: "stack",
        title: "Tech & Tools",
        items: ["Next.js", "TypeScript", "Tailwind CSS", "Figma"],
      },
      {
        type: "gallery",
        title: "Selected Work",
        items: [
          {
            type: "image",
            src: "/images/e2/e2_components-v2.png",
            alt: "Component overview",
            aspectRatio: "3 / 2",
            fit: "contain",
            unoptimized: true,
          },
          {
            type: "image",
            src: "/images/e2/e2_lightanddark.png",
            alt: "Light and dark mode",
          },
          {
            type: "image",
            src: "/images/e2/e2_desktop_dark.png",
            alt: "Desktop dark mode",
            span: "full",
          },
          {
            type: "image",
            src: "/images/e2/e2_responsive.png",
            alt: "Responsive layouts",
          },
          {
            type: "image",
            src: "/images/e2/e2_brandIdentity.png",
            alt: "Brand identity",
          },
          {
            type: "image",
            src: "/images/e2/e2_showcase.png",
            alt: "Website showcase",
            span: "full",
          },
        ],
      },
    ],
    size: "tall",
  },
  {
    slug: "tabak-depot",
    title: "Tabak Depot",
    short:
      "Transforming a decades-old tobacco retailer website into a modern editorial experience — combining premium visual storytelling, responsive development and a custom server-side contact flow.",
    cover: "/images/tabakDepot/hero.png",
    hero: {
      type: "image",
      src: "/images/tabakDepot/hero.png",
      alt: "Tabak Depot website redesign",
    },
    categories: ["design", "coding"],
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "UI / UX Design",
      "Art Direction",
      "API Routes",
      "Email Integration",
      "Responsive Design",
    ],
    meta: {
      role: "UI Designer & Full-Stack Web Developer",
      year: "2026",
      team: "Client Project",
    },
    links: [
      {
        label: "Live Website",
        href: "https://tabak-depot-minden.de",
        kind: "live",
      },
    ],
    blocks: [
      {
        type: "text",
        title: "A New Chapter for an Established Business",
        body:
          "Tabak Depot is a family-run retailer with three locations in Minden, established in 1978. I redesigned its roughly twenty-year-old website to reflect the business and help customers plan a visit.",
      },
      {
        type: "text",
        title: "An Editorial Approach to Retail",
        body:
          "Warm colours, expressive typography and atmospheric photography bring its whiskies, cigars and personal service into focus. Editorial layouts and subtle motion give the site a more considered feel.",
      },
      {
        type: "text",
        title: "More Than a Visual Redesign",
        body:
          "A custom contact form handles enquiries and email delivery on the server, alongside practical information for all three stores.",
      },
      {
        type: "metrics",
        title: "My Contribution",
        items: [
          {
            label: "Art Direction & UI Design",
            value:
              "Visual direction, editorial layouts and responsive interface design.",
          },
          {
            label: "Frontend Development",
            value:
              "Reusable Next.js components and subtle scroll interactions.",
          },
          {
            label: "Server-Side Integration",
            value:
              "Contact form processing and server-side email delivery.",
          },
          {
            label: "Content & User Experience",
            value:
              "Brand story, curated products, services and store information.",
          },
        ],
      },
      {
        type: "bullets",
        title: "Project Highlights",
        items: [
          "Responsive layouts for desktop, tablet and mobile",
          "Dedicated sections for products, experiences and premium services",
          "Visitor information for three stores and a direct enquiry flow",
        ],
      },
      {
        type: "stack",
        title: "Tech & Tools",
        items: [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "API Routes",
          "Email Integration",
          "Environment Variables",
          "GitHub",
          "Vercel",
        ],
      },
      {
        type: "gallery",
        title: "Selected Work",
        items: [
          {
            type: "image",
            src: "/images/tabakDepot/laptop-live.webp",
            alt: "Tabak Depot homepage displayed on a laptop in a design studio",
            span: "full",
            aspectRatio: "4 / 3",
          },
          {
            type: "image",
            src: "/images/tabakDepot/whiskey.png",
            alt: "Tabak Depot homepage and hero design",
          },
          {
            type: "image",
            src: "/images/tabakDepot/break.png",
            alt: "Editorial introduction and brand storytelling",
          },
          {
            type: "image",
            src: "/images/tabakDepot/erlebnis.png",
            alt: "Premium cigar experience section",
          },
          {
            type: "image",
            src: "/images/tabakDepot/premium.png",
            alt: "Private premium service presentation",
          },
          {
            type: "image",
            src: "/images/tabakDepot/sortiment.png",
            alt: "Store locations and visitor information",
          },
          {
            type: "image",
            src: "/images/tabakDepot/responsive-live.webp",
            alt: "Tabak Depot's live website presented on laptop and mobile",
            span: "full",
            aspectRatio: "4 / 3",
          },
          {
            type: "image",
            src: "/images/tabakDepot/overview-live.webp",
            alt: "Angled overview of Tabak Depot's homepage, story, assortment and location sections",
            span: "full",
            aspectRatio: "4 / 3",
          },
        ],
      },
    ],
    size: "normal",
  },
  {
    slug: "merle-and-lasse",
    title: "Wedding Website",
    short:
      "When one of your best friends asks you to do their wedding website - of course the answer is yes! This was the perfect opportunity to create something special for the two of them.",
    cover: "/images/m&l/invitations.jpg",
    hero: {
      type: "video",
      src: "/images/m&l/letterOpening.mov", //vid
      poster: "/images/m&l/letter1.png",
    },
    categories: ["design", "coding"],
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "next-intl",
      "Responsive Design",
      "UI Design",
    ],
    meta: {
      role: "UI Designer & Frontend Developer",
      year: "2026",
      team: "Solo",
    },
    links: [
      // Add the live website or repository when it is ready to be public.
      // {
      //   label: "Live Website",
      //   href: "https://...",
      //   kind: "live",
      // },
    ],
    blocks: [
      {
        type: "text",
        title: "More Personal Than a Printed Invitation",
        body:
          "The goal was to create more than a practical information page. The website should feel like an extension of the wedding itself — warm, elegant and personal, while still helping guests find every important detail quickly.",
      },
      {
        type: "text",
        title: "A digital invitation",
        body:
          "The multilingual website combines the couple's story, schedule, gallery, location details, accommodation information, FAQs and an RSVP flow in one responsive experience.",
      },
      {
        type: "bullets",
        title: "Highlights",
        items: [
          "Custom visual language based on the wedding stationery",
          "Responsive guest experience for mobile and desktop",
          "Multilingual content in German, English and Danish",
          "Structured schedule, travel and accommodation information",
          "Digital RSVP experience",
          "Custom illustrations, ornaments and typography",
        ],
      },
      {
        type: "stack",
        title: "Tech & Tools",
        items: [
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
          "next-intl",
          "Figma",
        ],
      },
      {
        type: "gallery",
        title: "Selected Work",
        items: [
          {
            type: "image",
            src: "/images/m&l/letter2.png",
            alt: "Wedding website homepage",
            span: "full",
          },
          {
            type: "image",
            src: "/images/m&l/letterDetail.png",
            alt: "Wedding invitation and visual identity",
          },
          {
            type: "image",
            src: "/images/m&l/stage.png",
            alt: "Wedding invitation and visual identity",
          },
          {
            type: "image",
            src: "/images/m&l/timetable.png",
            alt: "Wedding invitation and visual identity",
          },
          {
            type: "image",
            src: "/images/m&l/rsvp.png",
            alt: "Wedding invitation and visual identity",
          },
          {
            type: "image",
            src: "/images/m&l/countdown.png",
            alt: "Wedding invitation and visual identity",
          },
          {
            type: "image",
            src: "/images/m&l/dresscode.png",
            alt: "Wedding invitation and visual identity",
          },
          {
            type: "image",
            src: "/images/m&l/footer.png",
            alt: "Wedding invitation and visual identity",
          },
        ],
      },
    ],
    size: "normal",
  },
  // Temporarily hidden until replacement content is ready.
  /*
  {
    slug: "apple-vision-pro",
    title: "Apple Vision Pro Interior App",
    short:
      "Exploring the future of spatial computing with immersive interactions, 3D content, and native visionOS development.",
    cover: "/images/avp/pink.webp",
    hero: {
      type: "image",
      src: "/images/avp/vision3.png",
      alt: "Apple Vision Pro spatial experience",
    },
    categories: ["3d", "design", "coding"],
    tags: [
      "visionOS",
      "Swift",
      "SwiftUI",
      "RealityKit",
      "Spatial Design",
      "3D",
    ],
    meta: {
      role: "Creative Developer",
      year: "2024",
      team: "Team Project",
    },
    links: [
      // Add a video, case study or repository if it can be shared publicly.
      // {
      //   label: "Project Video",
      //   href: "https://...",
      //   kind: "video",
      // },
    ],
    blocks: [
      {
        type: "text",
        title: "Designing Beyond the Screen",
        body:
          "This project was an exciting opportunity to explore what happens when interfaces break free from the limits of a flat screen. With the Apple Vision Pro, I dove into the world of spatial computing, where depth, scale, and immersion redefine how we interact with digital content. The goal was to create experiences that feel intuitive, engaging, and completely natural in a 3D environment.",
      },
      {
        type: "text",
        title: "Overview",
        body:
          "The project combined SwiftUI for native visionOS interfaces with RealityKit to bring 3D elements to life. It was all about experimenting with spatial layouts, immersive interactions, and blending familiar UI principles with the exciting possibilities of a spatial environment.",
      },
      {
        type: "bullets",
        title: "Focus Areas",
        items: [
          "Developing native visionOS interfaces with SwiftUI",
          "Creating spatial layouts and interaction patterns",
          "Integrating 3D content with RealityKit",
          "Experimenting with depth, scale, and immersion",
          "Adapting familiar UI principles to a spatial environment",
        ],
      },
      {
        type: "stack",
        title: "Tech Stack",
        items: ["Swift", "SwiftUI", "RealityKit", "visionOS", "Xcode"],
      },
      {
        type: "gallery",
        title: "Project Preview",
        items: [
          {
            type: "video",
            src: "/images/avp/newInterior.mp4",
            poster: "/images/avp/pink.webp",
            span: "full",
          },
          {
            type: "image",
            src: "/images/avp/object.png",
            alt: "Spatial interface example",
          },
          {
            type: "image",
            src: "/images/avp/person.jpg",
            alt: "Spatial interface example",
          },
          {
            type: "image",
            src: "/images/avp/sensors.jpg",
            alt: "Immersive spatial experience",
          },
        ],
      },
    ],
    size: "wide",
  },
  */

  {
    slug: "nelia-skincare",
    title: "Nelia Skincare",
    short:
      "A nature-inspired skincare shop concept with amber packaging, expressive serif typography and an editorial colour study.",
    cover: "/images/nelia-skincare/dew-collection.png",
    hero: {
      type: "image",
      src: "/images/nelia-skincare/dew-collection.png",
      alt: "Nelia Dew Serum, Dew Cream and Face Mist in amber glass with water droplets",
      aspectRatio: "3 / 2",
      unoptimized: true,
    },
    categories: ["design", "coding"],
    tags: ["Skincare", "Art Direction", "E-commerce", "React", "TypeScript"],
    meta: {
      role: "UI Designer & Frontend Developer",
      year: "2026",
      team: "Personal Concept",
    },
    blocks: [
      {
        type: "bullets",
        title: "Design & Experience",
        items: [
          "Amber packaging, shoreline photography and a scroll-led study of four fruit colours",
          "Responsive product collection with product details, a shopping bag and demo checkout",
        ],
      },
      {
        type: "stack",
        title: "Tech & Tools",
        items: ["React", "TypeScript", "Vite", "CSS", "AI Imagery"],
      },
      {
        type: "gallery",
        title: "Selected Work",
        items: [
          {
            type: "image",
            src: "/images/nelia-skincare/feel-the-moisture.jpg",
            alt: "Nelia’s Feel the moisture section over misted glass",
            span: "full",
            aspectRatio: "1280 / 563",
            fit: "contain",
            unoptimized: true,
          },
          {
            type: "image",
            src: "/images/nelia-skincare/shore-gallery.jpg",
            alt: "Nelia’s black-and-white shoreline gallery with four photographs",
            span: "full",
            aspectRatio: "1280 / 1373",
            fit: "contain",
            unoptimized: true,
          },
          {
            type: "image",
            src: "/images/nelia-skincare/liquid-contact.jpg",
            alt: "Nelia’s Let’s stay close contact section over green and cherry liquid folds",
            span: "full",
            aspectRatio: "1280 / 410",
            fit: "contain",
            unoptimized: true,
          },
        ],
      },
    ],
    size: "normal",
  },
  {
    slug: "sova-skincare",
    title: "Sova Skincare",
    short:
      "An alpine skincare and makeup shop concept pairing winter campaign photography with a build-your-own set of everyday essentials.",
    cover: "/images/sova-skincare/pocket-edit.webp",
    hero: {
      type: "image",
      src: "/images/sova-skincare/macbook-hero.png",
      alt: "Sova’s alpine homepage on a MacBook in cool winter light",
      fit: "contain",
      unoptimized: true,
    },
    categories: ["design", "coding"],
    tags: ["Skincare", "Art Direction", "E-commerce", "React", "TypeScript"],
    meta: {
      role: "UI Designer & Frontend Developer",
      year: "2026",
      team: "Personal Concept",
    },
    blocks: [
      {
        type: "bullets",
        title: "Design & Experience",
        items: [
          "Alpine campaign imagery and a filterable skincare and makeup collection",
          "The Pocket Edit: choose three products, see the total and add the set to a demo shopping bag",
        ],
      },
      {
        type: "stack",
        title: "Tech & Tools",
        items: ["React", "TypeScript", "Vite", "CSS", "AI Imagery"],
      },
      {
        type: "gallery",
        title: "Selected Work",
        items: [
          {
            type: "image",
            src: "/images/sova-skincare/product-overview.jpg",
            alt: "Sova’s product overview with Lip Veil, Daily Serum and Barrier Cream",
            span: "full",
            aspectRatio: "1280 / 784",
            fit: "contain",
            unoptimized: true,
          },
          {
            type: "image",
            src: "/images/sova-skincare/winter-masthead.jpg",
            alt: "Large SOVA wordmark above two rules and the centred Made for everyday section",
            span: "full",
            aspectRatio: "1280 / 773",
            fit: "contain",
            unoptimized: true,
          },
        ],
      },
    ],
    size: "normal",
  },
  {
    slug: "noch-ein-glas",
    title: "Noch ein Glas",
    short:
      "A fictional wine bar brought to life through expressive typography, handwritten details and warm photography — a hospitality concept made to feel like an evening among friends.",
    cover: "/images/noch-ein-glas/table-overhead.webp",
    hero: {
      type: "image",
      src: "/images/noch-ein-glas/table-overhead.webp",
      alt: "Overhead view of small plates and drinks on a candlelit wine bar table",
      aspectRatio: "1576 / 998",
    },
    categories: ["design", "coding"],
    tags: ["Hospitality", "Brand Design", "Art Direction", "Next.js", "TypeScript"],
    meta: {
      role: "UI Designer & Frontend Developer",
      year: "2026",
      team: "Personal Concept",
    },
    blocks: [
      {
        type: "text",
        title: "Just One More Glass",
        body:
          "A wine bar concept built around the warmth of a shared table. Paper tones, bold serif typography, handwritten notes and cinematic imagery create a relaxed, personal identity.",
      },
      {
        type: "bullets",
        title: "Design & Experience",
        items: [
          "Responsive editorial layouts for desktop, tablet and mobile",
          "Food and drinks menu with ingredient descriptions and hand-drawn details",
          "Interactive reservation demo with date validation",
          "Keyboard-accessible dialogs and locally hosted typography",
        ],
      },
      {
        type: "text",
        title: "Project Scope",
        body:
          "A fictional venue with sample menus, prices and opening hours. Reservations are simulated locally; no booking is sent or stored. Photography and illustrations were created with AI.",
      },
      {
        type: "stack",
        title: "Tech & Tools",
        items: ["Next.js", "React", "TypeScript", "CSS", "AI Imagery"],
      },
      {
        type: "gallery",
        title: "Full Website",
        items: [
          {
            type: "image",
            src: "/images/noch-ein-glas/full-page.png",
            alt: "Full Noch ein Glas website: brand introduction, wine bar atmosphere, small plates and contact details",
            span: "full",
            aspectRatio: "2772 / 7342",
            fit: "contain",
            unoptimized: true,
          },
        ],
      },
    ],
    size: "normal",
  },
  /*
  {
    slug: "lunara",
    title: "Lunara",
    short:
      "An editorial skincare concept focused on premium product presentation and calm visual storytelling.",
    cover: "/images/lunara/lunara_title.png",
    hero: {
      type: "image",
      src: "/images/lunara/lunara_hero.png",
      alt: "Lunara skincare hero",
    },
    categories: ["design", "coding"],
    tags: [
      "Brand Design",
      "UI Design",
      "React",
      "TypeScript",
      "Responsive Design",
      "Editorial",
    ],
    meta: {
      role: "UI Designer & Frontend Developer",
      year: "2025",
      duration: "1 week",
      team: "Solo",
    },
    links: [
      // Add the real links once they are ready.
      // {
      //   label: "Figma",
      //   href: "https://...",
      //   kind: "figma",
      // },
      // {
      //   label: "GitHub Repository",
      //   href: "https://...",
      //   kind: "repo",
      // },
    ],
    blocks: [
      {
        type: "text",
        title: "Skincare, Told Like an Editorial",
        body:
          "Lunara explores how a skincare brand can feel informative, calm and premium without becoming overly clinical or decorative.",
      },
      {
        type: "text",
        title: "Concept",
        body:
          "A minimal editorial layout centered on typography, spacing and strong product storytelling.",
      },
      {
        type: "metrics",
        title: "Design Focus",
        items: [
          {
            label: "Visual Tone",
            value: "Premium, calm and editorial",
          },
          {
            label: "Structure",
            value: "Reusable component-based sections",
          },
        ],
      },
      {
        type: "stack",
        title: "Tech & Tools",
        items: ["React", "TypeScript", "Tailwind CSS", "Figma"],
      },
      {
        type: "gallery",
        title: "Selected Work",
        items: [
          {
            type: "image",
            src: "/images/lunara/lunara_mobile1.png",
            alt: "Lunara mobile experience",
          },
          {
            type: "image",
            src: "/images/lunara/lunara_packages.png",
            alt: "Lunara product packaging",
          },
          {
            type: "image",
            src: "/images/lunara/lunara_single.png",
            alt: "Lunara single product view",
          },
          {
            type: "image",
            src: "/images/lunara-overview.png",
            alt: "Lunara website overview",
            span: "full",
          },
          {
            type: "image",
            src: "/images/lunara-divider.png",
            alt: "Lunara editorial divider",
          },
          {
            type: "image",
            src: "/images/lunara-teaser.png",
            alt: "Lunara campaign teaser",
          },
          {
            type: "image",
            src: "/images/lunara/lunara_magazine.png",
            alt: "Lunara magazine-inspired layout",
            span: "full",
          },
          {
            type: "image",
            src: "/images/lunara/lunara_brandIdentity.png",
            alt: "Lunara brand identity",
          },
        ],
      },
    ],
    size: "tall",
  },
  */
  {
    slug: "netflix-rebuild",
    title: "Netflix Rebuild",
    short:
      "A Netflix-inspired browsing experience with responsive discovery, trailers, search and a personal watchlist. This was my way of studying one of the most polished streaming experiences—and understanding the tiny interaction details behind it.",
    cover: "/images/netflix.jpg",
    hero: {
      type: "image",
      src: "/images/netflix/netflix-responsive-v2.png",
      alt: "Netflix-inspired responsive interface",
      fit: "contain",
      unoptimized: true,
    },
    categories: ["coding"],
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Framer Motion",
      "TMDB API",
      "Responsive Design",
    ],
    meta: {
      role: "Frontend Developer",
      year: "2026",
      duration: "2 weeks",
      team: "Solo",
    },
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/leonajosephine/netflix-inspired",
        kind: "repo",
      },
      // Add the live URL once the project is deployed.
      // {
      //   label: "Live Demo",
      //   href: "https://...",
      //   kind: "live",
      // },
    ],
    blocks: [
      {
        type: "text",
        title: "Rebuilding a Familiar Experience",
        body:
          "This project started as a frontend challenge: recreate the feeling of a familiar streaming platform while focusing on responsive behavior, interaction details and dynamic movie data.",
      },
      {
        type: "text",
        title: "Goal",
        body:
          "Build a Netflix-inspired browsing experience with modern transitions, responsive navigation and dynamic content from the TMDB API.",
      },
      {
        type: "bullets",
        title: "Highlights",
        items: [
          "Trailer modal powered by the TMDB API",
          "Responsive search experience and results grid",
          "Personal watchlist stored in localStorage",
          "Keyboard-friendly interactions",
          "Reusable movie rows and detail views",
        ],
      },
      {
        type: "stack",
        title: "Tech Stack",
        items: [
          "Next.js",
          "React",
          "TypeScript",
          "Framer Motion",
          "TMDB API",
        ],
      },
      {
        type: "gallery",
        title: "Screens & Interactions",
        items: [
          {
            type: "video",
            src: "/media/netflix-video.mp4",
            poster: "/images/netflix.jpg",
            span: "full",
          },
          {
            type: "image",
            src: "/images/netflix/netflix-main-v2.png",
            alt: "Responsive website mockup",
            span: "full",
            aspectRatio: "3 / 2",
            fit: "contain",
            unoptimized: true,
          },
          {
            type: "image",
            src: "/images/netflix_overview.png",
            alt: "Homepage",
          },
          {
            type: "image",
            src: "/images/netflix_movierow_trends.png",
            alt: "Trending movie row",
          },
          {
            type: "image",
            src: "/images/netflix_moviemodal.png",
            alt: "Movie detail modal",
            span: "full",
          },
        ],
      },
    ],
    size: "tall",
  },

  // ---------------------------------------------------------------------------
  // TEMPORARILY HIDDEN PROJECTS
  // Keep these objects inside the file so they can be reactivated later.
  // ---------------------------------------------------------------------------

  /*
  {
    slug: "to-do-list",
    title: "To-do List App",
    short: "A customizable task board for organizing projects and daily work.",
    cover: "/images/toDo/cover.png",
    hero: {
      type: "image",
      src: "/images/toDo/overview.png",
      alt: "To-do list app overview",
    },
    categories: ["coding"],
    tags: ["React", "TypeScript", "Tailwind CSS"],
    meta: {
      role: "Frontend Developer",
      year: "2024",
      duration: "3 weeks",
      team: "Solo",
    },
    links: [
      // {
      //   label: "Live Demo",
      //   href: "https://...",
      //   kind: "live",
      // },
      // {
      //   label: "GitHub Repository",
      //   href: "https://...",
      //   kind: "repo",
      // },
    ],
    blocks: [
      {
        type: "text",
        title: "Overview",
        body:
          "A task management interface with customizable boards, filtering and visual organization options.",
      },
      {
        type: "bullets",
        title: "Key Features",
        items: [
          "Create and manage task boards",
          "Add new boards and tasks",
          "Filter tasks",
          "Customize the visual background",
        ],
      },
      {
        type: "stack",
        title: "Tech Stack",
        items: ["React", "TypeScript", "Tailwind CSS"],
      },
      {
        type: "gallery",
        title: "Project Screenshots",
        items: [
          {
            type: "image",
            src: "/images/toDo/macBook.png",
            alt: "Desktop mockup",
            span: "full",
          },
          {
            type: "image",
            src: "/images/toDo/Board.png",
            alt: "Task board",
          },
          {
            type: "image",
            src: "/images/toDo/addBoard.png",
            alt: "Add board screen",
          },
          {
            type: "image",
            src: "/images/toDo/bg.png",
            alt: "Background selection",
          },
          {
            type: "image",
            src: "/images/toDo/filter.png",
            alt: "Filter view",
          },
        ],
      },
    ],
    size: "normal",
  },
  */

  /*
  {
    slug: "mini-game",
    title: "Mini Game",
    short:
      "A small interactive game project that is currently being prepared for the portfolio.",
    cover: "/images/collage.jpg",
    hero: {
      type: "image",
      src: "/images/collage.jpg",
      alt: "Mini game project",
    },
    categories: ["coding"],
    tags: [],
    meta: {
      role: "Developer",
      year: "2023",
      team: "Solo",
    },
    links: [],
    blocks: [
      {
        type: "text",
        title: "Overview",
        body:
          "This project is currently hidden until its content, visuals and final case study are ready.",
      },
      {
        type: "gallery",
        title: "Project Images",
        items: [
          {
            type: "image",
            src: "/images/websiteshop.jpeg",
            alt: "Mini game preview",
          },
          {
            type: "image",
            src: "/images/websiteshop.jpeg",
            alt: "Mini game detail",
          },
        ],
      },
    ],
    size: "normal",
  },
  */

  /*
  {
    slug: "design-website",
    title: "Design Website & Art Direction",
    short:
      "A design-led website concept that is currently being prepared for the portfolio.",
    cover: "/images/toDo/cover.png",
    hero: {
      type: "image",
      src: "/images/toDo/overview.png",
      alt: "Design website concept",
    },
    categories: ["design"],
    tags: [],
    meta: {
      role: "Designer & Developer",
      year: "2024",
      team: "Solo",
    },
    links: [],
    blocks: [
      {
        type: "text",
        title: "Overview",
        body:
          "This project is currently hidden until its design, imagery and case study are ready.",
      },
      {
        type: "gallery",
        title: "Project Screenshots",
        items: [
          {
            type: "image",
            src: "/images/toDo/macBook.png",
            alt: "Desktop mockup",
            span: "full",
          },
          {
            type: "image",
            src: "/images/toDo/Board.png",
            alt: "Website screen",
          },
          {
            type: "image",
            src: "/images/toDo/addBoard.png",
            alt: "Website detail",
          },
          {
            type: "image",
            src: "/images/toDo/bg.png",
            alt: "Visual concept",
          },
          {
            type: "image",
            src: "/images/toDo/filter.png",
            alt: "Interface detail",
          },
        ],
      },
    ],
    size: "normal",
  },
  */

  /*
  {
    slug: "graphic-design-website",
    title: "Graphic Design Website",
    short:
      "A visually expressive website concept with a strong graphic design and art direction focus.",
    cover: "/images/websiteshop.jpeg",
    hero: {
      type: "image",
      src: "/images/toDo/overview.png",
      alt: "Graphic design website concept",
    },
    categories: ["design"],
    tags: [],
    meta: {
      role: "Designer & Developer",
      year: "2024",
      team: "Solo",
    },
    links: [],
    blocks: [
      {
        type: "text",
        title: "Overview",
        body:
          "This project is currently hidden until its visual direction and case study are ready.",
      },
      {
        type: "gallery",
        title: "Project Screenshots",
        items: [
          {
            type: "image",
            src: "/images/toDo/macBook.png",
            alt: "Desktop mockup",
            span: "full",
          },
          {
            type: "image",
            src: "/images/toDo/Board.png",
            alt: "Website screen",
          },
          {
            type: "image",
            src: "/images/toDo/addBoard.png",
            alt: "Website detail",
          },
          {
            type: "image",
            src: "/images/toDo/bg.png",
            alt: "Visual concept",
          },
          {
            type: "image",
            src: "/images/toDo/filter.png",
            alt: "Interface detail",
          },
        ],
      },
    ],
    size: "normal",
  },
  */
];
