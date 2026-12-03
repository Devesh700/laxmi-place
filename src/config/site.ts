import type { SiteConfig } from "@/types/site";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

export const siteConfig: SiteConfig = {
  name: "Laxmi Chandra Palace",
  shortName: "LCP",
  tagline: "Stay Royal... Feel at Home...",
  logo: "/assets/logo.svg",
  description:
    "Experience royal heritage hospitality in Ayodhya at Laxmi Chandra Palace. Comfortable air-conditioned rooms, delicious in-house dining, and warm service.",
  url: siteUrl,
  currency: "INR",
  priceRange: "₹699 – ₹999",

  address: {
    streetAddress: "7/2/25A, Near Swami Narayan Mandir, Raiganj Tiraha, Railway Station Road",
    locality: "Ayodhya",
    region: "Uttar Pradesh",
    postalCode: "224123",
    countryCode: "IN",
    countryName: "India",
  },

  geo: {
    // Approximate coordinates for Raiganj Tiraha, Ayodhya
    latitude: 26.7964,
    longitude: 82.1986,
  },

  mapsUrl: "https://share.google/9wXwZxtNEl9WgPys0",

  phonePrimary: "+919118896991",
  phoneSecondary: "+918318075330",
  whatsappNumber: "919118896991",
  email: "laxmichandrapalace@gmail.com",

  social: {
    instagram: undefined,
    facebook: undefined,
  },

  checkInTime: "12:00 PM",
  checkOutTime: "11:00 AM",
  checkInSchemaTime: "12:00",
  checkOutSchemaTime: "11:00",
  frontDeskHours: "24/7 Front Desk",

  amenities: [
    {
      id: "wifi",
      label: "Free High-Speed Wi-Fi",
      description: "Complimentary wireless internet across all rooms and dining areas.",
      iconName: "Wifi",
    },
    {
      id: "parking",
      label: "On-Site Parking",
      description: "Convenient parking space for guests arriving by car.",
      iconName: "Car",
    },
    {
      id: "restaurant",
      label: "In-House Restaurant",
      description: "Freshly prepared meals served daily for breakfast, lunch, and dinner.",
      iconName: "UtensilsCrossed",
    },
    {
      id: "ac",
      label: "Air-Conditioned Rooms",
      description: "Climate-controlled rooms with clean linen and attached baths.",
      iconName: "Snowflake",
    },
    {
      id: "frontdesk",
      label: "24x7 Front Desk",
      description: "Round-the-clock assistance for check-in, travel tips, and room service.",
      iconName: "Clock",
    },
    {
      id: "power",
      label: "Power Backup",
      description: "Uninterrupted power supply for a comfortable stay.",
      iconName: "Zap",
    },
  ],

  trustHighlights: [
    "Book direct for best rates",
    "Pay at hotel option available",
    "24x7 Front Desk",
    "Free Wi-Fi & Parking",
  ],

  policies: {
    cancellation:
      "Free cancellation up to 24 hours before check-in. Cancellations within 24 hours of arrival or no-shows may incur a one-night retention charge.",
    idProof: "Valid government-issued photo ID is required for all guests at check-in.",
    pets: "Pets are not permitted on the property to ensure a comfortable stay for all guests.",
    children:
      "Children up to 5 years stay free when sharing existing bedding. Extra bedding can be arranged on request at nominal charges.",
  },

  googleRating: {
    // Set isPlaceholder: false once verified Google review count & rating are confirmed
    score: 4.5,
    reviewCount: 0,
    listingUrl: "https://share.google/9wXwZxtNEl9WgPys0",
    isPlaceholder: true,
  },

  restaurant: {
    name: "Laxmi Chandra Dining",
    tagline: "Freshly Prepared Regional & Indian Cuisine",
    description:
      "Savour wholesome, freshly cooked North Indian and Awadhi vegetarian meals in our welcoming family dining hall. Enjoy homestyle thalis, warm morning breakfasts, and evening tea — served dine-in or directly to your room.",
    cuisines: ["Indian", "North Indian", "Vegetarian"],
    openingHoursDisplay: "7:30 AM – 10:30 PM Daily",
    openingHoursSpec: [
      {
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "07:30",
        closes: "22:30",
      },
    ],
    menuUrl: `${siteUrl}/restaurant#menu`,
    heroImage: "/assets/hotel-05.jpeg",
    menuHighlights: [
      {
        name: "Ayodhya Royal Veg Thali",
        category: "Main Course",
        description:
          "Complete homestyle platter with dal tadka, paneer curry, seasonal sabzi, jeera rice, 3 butter rotis, raita, salad, and sweet.",
        priceInr: 250,
        isVeg: true,
      },
      {
        name: "Paneer Butter Masala",
        category: "Main Course",
        description:
          "Soft cottage cheese cubes simmered in a rich, mildly spiced tomato-cashew gravy, served hot with fresh rotis or butter naan.",
        priceInr: 220,
        isVeg: true,
      },
      {
        name: "Dal Tadka & Jeera Rice",
        category: "Main Course",
        description:
          "Yellow lentils tempered with desi ghee, cumin, and garlic, paired with fragrant cumin-infused basmati rice.",
        priceInr: 180,
        isVeg: true,
      },
      {
        name: "Morning Breakfast Platter",
        category: "Breakfast",
        description:
          "Freshly prepared poori-bhaji or poha served with pickle, curd, and a steaming cup of masala chai.",
        priceInr: 150,
        isVeg: true,
      },
      {
        name: "Stuffed Aloo Paratha",
        category: "Breakfast",
        description:
          "Two crisp whole-wheat flatbreads stuffed with spiced potatoes, served with butter, fresh curd, and mango pickle.",
        priceInr: 110,
        isVeg: true,
      },
      {
        name: "Masala Chai & Pakora Platter",
        category: "Snacks & Beverages",
        description:
          "Crispy assorted vegetable fritters served hot with mint chutney and aromatic ginger-cardamom tea.",
        priceInr: 90,
        isVeg: true,
      },
    ],
  },

  // Set showTestimonials to true once verified guest reviews are added
  showTestimonials: false,
  testimonials: [
    {
      author: "Verified Guest",
      source: "Direct Stay",
      rating: 5,
      quote:
        "Clean rooms, warm hospitality, and a very convenient location near Ayodhya Dham Railway Station.",
    },
    {
      author: "Family Traveller",
      source: "Direct Stay",
      rating: 5,
      quote:
        "Comfortable stay for our family pilgrimage with helpful 24x7 front desk support and fresh homestyle food.",
    },
    {
      author: "Pilgrim Guest",
      source: "Direct Stay",
      rating: 5,
      quote:
        "Great value for money, peaceful atmosphere, and easy access to Shri Ram Janmabhoomi Mandir.",
    },
  ],

  faqs: [
    {
      question: "What are the check-in and check-out times?",
      answer:
        "Standard check-in is at 12:00 PM and check-out is at 11:00 AM. Early check-in or late check-out is subject to availability.",
    },
    {
      question: "How can I book a room or reserve a table?",
      answer:
        "You can book directly by calling us or sending a WhatsApp message using the buttons on our website for instant confirmation and direct rates.",
    },
    {
      question: "Is parking available at the hotel?",
      answer:
        "Yes, complimentary on-site parking is available for guests.",
    },
    {
      question: "Does the hotel have an in-house restaurant?",
      answer:
        "Yes, our in-house restaurant serves freshly prepared meals daily. Room service is also available during dining hours.",
    },
  ],

  nearbyAttractions: [
    { name: "Shri Ram Janmabhoomi Mandir", distance: "Short drive" },
    { name: "Hanuman Garhi", distance: "Nearby" },
    { name: "Ram Ki Paidi & Saryu Ghat", distance: "Nearby" },
    { name: "Ayodhya Dham Railway Station", distance: "Convenient access" },
    { name: "Maharishi Valmiki Airport Ayodhya", distance: "Direct route" },
  ],

  heroImage: "/assets/hotel-01.jpeg",

  gallery: [
    {
      src: "/assets/hotel-01.jpeg",
      alt: "Laxmi Chandra Palace exterior facade",
      caption: "Property exterior & welcome entrance",
      category: "exterior",
    },
    {
      src: "/assets/hotel-02.jpeg",
      alt: "Laxmi Chandra Palace deluxe guest room",
      caption: "Deluxe guest room with warm lighting",
      category: "rooms",
    },
    {
      src: "/assets/hotel-03.jpeg",
      alt: "Laxmi Chandra Palace room interior",
      caption: "Clean linen & comfortable bedding",
      category: "rooms",
    },
    {
      src: "/assets/hotel-04.jpeg",
      alt: "Laxmi Chandra Palace family suite",
      caption: "Spacious suite accommodation",
      category: "rooms",
    },
    {
      src: "/assets/hotel-05.jpeg",
      alt: "Laxmi Chandra Dining hall",
      caption: "In-house restaurant dining space",
      category: "restaurant",
    },
    {
      src: "/assets/hotel-06.jpeg",
      alt: "Laxmi Chandra Palace reception lobby",
      caption: "Welcoming reception & lounge",
      category: "common",
    },
    {
      src: "/assets/hotel-07.jpeg",
      alt: "Laxmi Chandra Palace corridor and rooms",
      caption: "Quiet guest floor & interiors",
      category: "common",
    },
    {
      src: "/assets/hotel-08.jpeg",
      alt: "Laxmi Chandra Dining seating area",
      caption: "Family dining ambiance",
      category: "restaurant",
    },
    {
      src: "/assets/hotel-09.jpeg",
      alt: "Freshly prepared dining service",
      caption: "In-house kitchen & hospitality",
      category: "restaurant",
    },
    {
      src: "/assets/hotel-10.jpeg",
      alt: "Laxmi Chandra Palace guest room view",
      caption: "Air-conditioned room comfort",
      category: "rooms",
    },
    {
      src: "/assets/hotel-11.jpeg",
      alt: "Laxmi Chandra Palace room amenities",
      caption: "Thoughtful in-room furnishings",
      category: "rooms",
    },
    {
      src: "/assets/hotel-12.jpeg",
      alt: "Laxmi Chandra Palace courtyard & exterior",
      caption: "Evening property atmosphere",
      category: "exterior",
    },
    {
      src: "/assets/hotel-13.jpeg",
      alt: "Laxmi Chandra Palace suite seating",
      caption: "Relaxing lounge corner",
      category: "rooms",
    },
    {
      src: "/assets/hotel-14.jpeg",
      alt: "Laxmi Chandra Palace dining table setting",
      caption: "Prepared for your meal",
      category: "restaurant",
    },
    {
      src: "/assets/hotel-15.jpeg",
      alt: "Laxmi Chandra Palace bedroom detail",
      caption: "Restful night's sleep",
      category: "rooms",
    },
    {
      src: "/assets/hotel-16.jpeg",
      alt: "Laxmi Chandra Palace common lounge",
      caption: "Warm common area",
      category: "common",
    },
    {
      src: "/assets/hotel-17.jpeg",
      alt: "Laxmi Chandra Palace room view",
      caption: "Spacious double room",
      category: "rooms",
    },
    {
      src: "/assets/hotel-18.jpeg",
      alt: "Laxmi Chandra Palace property architecture",
      caption: "Heritage-inspired architecture",
      category: "exterior",
    },
    {
      src: "/assets/hotel-19.jpeg",
      alt: "Laxmi Chandra Palace hospitality spaces",
      caption: "Ready to welcome guests",
      category: "common",
    },
  ],
};
