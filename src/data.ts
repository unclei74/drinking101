export const SITE = {
  name: "Drinking 101",
  nav: [
    { label: "Home", href: "/" },
    { label: "What Is", href: "/what-is" },
    { label: "How To", href: "/how-to" },
    { label: "Where Is", href: "/where-is" },
  ],
  headline: "Drink Better, Not Just More.",
  introTop: 'Welcome to your new home for “liquid intelligence.” We’re here to help you navigate the bar with confidence.',
  body:
    "Ever wondered what the difference is between Mezcal and Tequila? Or why some whiskeys need a splash of water while others don’t? We’ve got you covered. From the ancient history of fermentation to the specific glassware that makes your drink pop, we provide the “what,” the “how,” and the “where” of a great night out.",
};

export const SERVICES = [
  {
    key: "what-is",
    title: "What Is",
    subtitle: "What are the main types of alcohol?",
    text:
      "Discover the different types of alcohol: spirits, wine, beer and cocktails. From whiskey and rum to tequila and gin, learn what makes each drink unique.",
    href: "/what-is",
    image: "/services/what-is.svg",
  },
  {
    key: "how-to",
    title: "How To",
    subtitle: "How to drink different types of alcohol?",
    text:
      "Master the art of drinking like a pro. Learn the proper way to drink whiskey, savor wine, taste tequila, mix cocktails, and more.",
    href: "/how-to",
    image: "/services/how-to.svg",
  },
  {
    key: "where-is",
    title: "Where Is",
    subtitle: "Where do your favorite drinks come from?",
    text:
      "Explore the origins of your favorite drinks. Learn about the history of whiskey in Scotland, tequila in Mexico, vodka in Russia and much more.",
    href: "/where-is",
    image: "/services/where-is.svg",
  },
];

export const BRANDS = [
  { name: "Brand 1", image: "/brands/brand-1.svg" },
  { name: "Brand 2", image: "/brands/brand-2.svg" },
  { name: "Brand 3", image: "/brands/brand-3.svg" },
  { name: "Brand 4", image: "/brands/brand-4.svg" },
  { name: "Brand 5", image: "/brands/brand-5.svg" },
];

export const BASE = {
  heroPng: "/hero.png",
  heroWebp: "/hero.webp",
  logo: "/logo.svg",
};

export function hasFileExtension(pathname: string): boolean {
  return /\.[a-zA-Z0-9]+$/.test(pathname);
}
