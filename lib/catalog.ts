// Online pickup is coffee, ice cream and eatery items only (owner's call, Oct 2026): grocery shelves sell
// through fast and take days to restock, so groceries and gifts stay in-store only for now.
// Only list items and prices the owner has confirmed. Never invent menu items or prices.

export type CategoryId = "coffee" | "icecream" | "eatery";

export type Category = {
  id: CategoryId;
  label: string;
  title: string;
  blurb: string;
  image: string;
  imageAlt: string;
};

export const categories: Category[] = [
  {
    id: "coffee",
    label: "The Counter",
    title: "Coffee",
    blurb: "Lattes, cold brew, cappuccinos and a good cup of brewed coffee. Order ahead and it'll be waiting at the counter.",
    image: "/img/coffee.webp",
    imageAlt: "A white mug of hot coffee on a sunlit wood counter",
  },
  {
    id: "icecream",
    label: "The Creamery",
    title: "Ice cream",
    blurb: "Hand-scooped cones for the ride home and pints for the freezer at the lake house.",
    image: "/img/icecream.webp",
    imageAlt: "A waffle cone with two scoops of ice cream",
  },
  {
    id: "eatery",
    label: "The Eatery",
    title: "Eats",
    blurb: "Food from our kitchen, ready to grab on your way to the lake.",
    image: "/img/catering.webp",
    imageAlt: "A farmhouse table set with ham, pimento cheese, pickles, biscuits and fruit",
  },
];

// What's on the owner's Square order menu (checked 12/03/2026: Coffee + Seasonal drinks only). When she adds
// ice cream or eats in Square, add "icecream" / "eatery" here: the site's order headings, FAQ and buttons follow it.
export const orderOnline: CategoryId[] = ["coffee"];
export const isOrderOnline = (id: CategoryId) => orderOnline.includes(id);
const onlineTitles = categories.filter((c) => isOrderOnline(c.id)).map((c) => c.title.toLowerCase());
// "coffee" / "coffee & ice cream" / "coffee, ice cream & eats"
export const orderOnlineList =
  onlineTitles.length < 2 ? onlineTitles.join("") : `${onlineTitles.slice(0, -1).join(", ")} & ${onlineTitles[onlineTitles.length - 1]}`;
export const orderOnlineHeading = `Order your ${orderOnlineList} before you get here.`;

export type Product = {
  id: string;
  category: CategoryId;
  name: string;
  blurb: string;
  priceCents: number;
  image: string;
  imageAlt: string;
  options?: { label: string; values: string[] };
  seasonal?: boolean;
};

type MenuItem = Omit<Product, "image" | "imageAlt"> & { image?: string; imageAlt?: string };

// Items without their own photo use their category's photo (cart and checkout show a thumbnail).
const withImages = (items: MenuItem[]): Product[] =>
  items.map((i) => {
    const c = categories.find((x) => x.id === i.category)!;
    return { ...i, image: i.image ?? c.image, imageAlt: i.imageAlt ?? c.imageAlt };
  });

// TODO(owner): the coffee, ice cream and eatery menu with prices. Example shape:
// { id: "drip-coffee-12", category: "coffee", name: "...", blurb: "...", priceCents: 0, options: { label: "Size", values: ["12 oz", "16 oz"] } }
export const products: Product[] = withImages([]);

export const productById = (id: string) => products.find((p) => p.id === id);
export const productsIn = (id: CategoryId) => products.filter((p) => p.category === id);

// What's on the shelves (from the store video). In-store only, not sold online.
export const shelves = [
  { title: "Jams, jellies & preserves", note: "Row after row of jars" },
  { title: "Fruit & nut bar", note: "Dried fruit, trail mixes and roasted nuts by the tub" },
  { title: "Stone-ground grits & cornmeal", note: "Including Marsh Hen Mill from Edisto Island" },
  { title: "Old-school baking mixes", note: "Biscuit, cobbler, hushpuppy, pound cake and more" },
  { title: "Pickles & pickled goods", note: "Including our own Keowee-label jars" },
  { title: "Freezer case", note: "Ready-to-cook favorites for the lake house" },
  { title: "Maple syrup & pantry staples", note: "Flour, noodles, sauces and snacks" },
  { title: "Tees, candles & gifts", note: "Keowee Market tees and local soy candles" },
];
