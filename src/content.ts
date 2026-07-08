export const toTelHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: string;
};

export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
};

export type DayHours = {
  day: string;
  hours: string;
};

export const restaurantInfo = {
  name: "Saffron & Sky",
  tagline: "Bangladeshi home cooking, Toronto raised",
  phone: "(416) 755-2846",
  address: "1751 Victoria Park Avenue, Toronto, ON, M1R 1P9",
  heroImage:
    "https://images.pexels.com/photos/36590022/pexels-photo-36590022.jpeg?auto=compress&cs=tinysrgb&w=1920",
};

export const reservation = {
  heading: "Reserve Your Table",
  subheading:
    "Walk-ins are welcome, but we recommend booking ahead for weekend evenings.",
  ctaLabel: "Call to Reserve",
};

export const about = {
  heading: "Our Story",
  quote: "A family recipe, carried from Dhaka to Toronto.",
  body: "Saffron & Sky started with a family recipe box carried over from Dhaka to Toronto. We cook the way our grandmothers did — slow-bhuna curries, hand-rolled fuchka, rice steamed with real saffron and ghee. Every dish here is home-style Bangladeshi cooking, made for a city we now call home too.",
  image:
    "https://images.unsplash.com/photo-1735574647266-0ab0889e603d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
};

export const menuItems: MenuItem[] = [
  {
    id: "kacchi-biryani",
    name: "Kacchi Biryani",
    description:
      "Slow-cooked mutton and basmati rice, dum-sealed with saffron and fried onions",
    price: "$20",
  },
  {
    id: "chicken-biryani",
    name: "Chicken Biryani",
    description:
      "Cooked and layered with marinated chicken and chinigura rice with array of spices and potatoes. Served with egg and fried onions on top and salad on the side.",
    price: "$15",
  },
  {
    id: "chingri-malai-curry",
    name: "Chingri Malai Curry",
    description:
      "Tiger prawns simmered in coconut milk with cardamom and green chili",
    price: "$20",
  },
  {
    id: "kala-bhuna",
    name: "Kala Bhuna",
    description:
      "Chittagong-style beef, slow dry-fried in dark roasted spices for hours",
    price: "$19",
  },
  {
    id: "fuchka",
    name: "Fuchka",
    description:
      "Crisp semolina shells filled with spiced potato, chickpeas, and tamarind water",
    price: "$9",
  },
  {
    id: "mishti-doi",
    name: "Mishti Doi",
    description:
      "Traditional caramelized sweet yogurt, set in clay for a smoky finish",
    price: "$7",
  },
];

export const galleryImages: GalleryImage[] = [
  {
    id: "kacchi-biryani",
    src: "https://images.unsplash.com/photo-1752673508949-f4aeeaef75f0?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Plated Kacchi Biryani",
  },
  {
    id: "chicken-biryani",
    src: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Chicken Biryani, layered rice with marinated chicken",
  },
  {
    id: "chingri-malai-curry",
    src: "https://upload.wikimedia.org/wikipedia/commons/1/13/Chingri_Malai_Curry.jpg",
    alt: "Chingri Malai Curry, prawns in coconut milk",
  },
  {
    id: "kala-bhuna",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Kala_bhuna_2.jpg/960px-Kala_bhuna_2.jpg",
    alt: "Kala Bhuna, slow dry-fried beef curry",
  },
  {
    id: "fuchka",
    src: "https://images.pexels.com/photos/17184404/pexels-photo-17184404.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Fuchka, crisp shells filled with spiced potato",
  },
];

export const hours: DayHours[] = [
  { day: "Monday", hours: "Closed" },
  { day: "Tuesday – Thursday", hours: "5:00 PM – 10:00 PM" },
  { day: "Friday – Saturday", hours: "5:00 PM – 11:00 PM" },
  { day: "Sunday", hours: "4:00 PM – 9:00 PM" },
];
