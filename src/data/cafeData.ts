export interface MenuItem {
  id: number;
  name: string;
  price: number;
  desc: string;
  image: string;
  alt: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  className: string;
  imageClassName: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
}

export interface Reservation {
  id: string;
  name: string;
  date: string;
  time: string;
  guests: string;
  createdAt: string;
}

export const HERO_IMAGE = {
  src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCKRRODEGB0dUpYEeilzOjR38KBqGtPN2qqR9C00hLU6drTBtmO8P79aw0aSysdJYfCxZ2tSAYfz4WDBcv7dh1Bd6_9Ww553cUCL_LuFQ6fKx0hNZcBr9vOhG_fyQJSZIPGt_45_thzIJjKOEltCSLwJQ9KsSwIfXIUYVMaxFWHb2wnYXpIA9_oOn5z9ILUcGRkmZfMgNwmlrth6F3P3sfsEF-7sWIbL9szfFLJeV0',
  alt: 'An artisanal ceramic cup of freshly poured latte with delicate rosetta latte art resting on a warm travertine stone table in golden morning sunlight.',
};

export const ABOUT_IMAGE = {
  src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6cnNpGrTh6fcs8JnrMOR3_s0E2BHauvAEjG9z47D_CFK6_nzPfvGydbTbMjB4f2UEanAjXv4m8b0DVu4Q8aIBOnxir4UxSO0sN-LST77vCtU2bwiWX6_Pl2OpL-ef_hXpQm6eHFgKBD4HYr23BK9_jV6D_asuVsg4k0iBVnmQQ584ZKYEFVHjju3MPK7zZXTq0A28V0qKH6gA6aU0iow8yKzfxzcEDZNPWk4tSGQ',
  alt: 'Serene, sunlit minimalist café interior with warm oak wood tables, cream plaster walls, and handcrafted ceramic vessels.',
};

export const SPECIALITY_IMAGES = {
  espressoExtract: {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDctVA5RBZRR9FJnbR_js6duJLJ7FsWvsTzGpNptrJrD5hzISN60NgpcttxKj9b2Rgcnr3gdvluWyEp-lQfTpwi34rLZ6d4E2x9_VdLCL2xD4G3G796bnS-U1Kktpc9lHFbcjLTaOUUIIl5qTs-8Zsp3TsIJgxYH2sjCYLQXMF2Erm7itTa4Rh8o-3kyQJ6msfTo745qZdgQswLwV4zvuwxjEzv0uqYv1JrOs-f7aw',
    alt: 'Rich golden-crema espresso being extracted from a brushed brass portafilter into a cream ceramic demitasse cup.',
  },
  pourOver: {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4WJjSL2XozCRFNbi-Q66PBGFtUEYhdCvMpWnoUaBdWKozM5vKR6orwaKdFjjCmz-sJUlm1WEfHMa_gSRh4u9qYdCPAVvcRVBiPNkmunEsneEIakArZmAfo7HSXkJjCvGEdE5tAG1wgd3XoQudJZXlItFz0pBjiRZqE8STql20ms2bXigAR5TfcjkZ44oKaHWTrBUnowMSKyIVxP__pl1m8nwON1m97T7zU6OfpqI',
    alt: 'A pour-over glass carafe filled with amber-hued specialty filter coffee resting on a warm wooden tray beside roasted coffee beans.',
  },
};

export const MAP_IMAGE = {
  src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlM0BRo_cxq9d4zh-JDB62tYECURjoqIoxaWxw5vjrx290dZHDYsUbApr6Qg2kkgqc_ObSoqgPgDZXzcwAZxycj6G0EOSQpD3iaV7K8iin0QAVlRELbe9MteZ7QnEb5BXbEgue1WlFE_sQYOdjMJo4H45ojFMpe1ui-tAUIbG91gr_45_WDu8nyYH9XGygF3Zu0RJeoMKJ64HEVuc72zNXhAxNPz0KZz5yspKSybU',
  alt: 'Minimalist architectural map illustration of Adoni, Andhra Pradesh, India.',
};

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: 'Cappuccino',
    price: 160,
    desc: 'Rich espresso topped with velvety steamed milk and delicate microfoam.',
    image: '/src/assets/images/menu_cappuccino_1798191082517.jpg',
    alt: 'A warm ceramic cup of classic cappuccino with creamy microfoam and a dusting of cocoa on a cream saucer.',
  },
  {
    id: 2,
    name: 'Espresso',
    price: 120,
    desc: 'Pure, concentrated single-origin shot with a rich golden crema.',
    image: '/src/assets/images/menu_espresso_1798191082702.jpg',
    alt: 'A small cream demitasse cup of freshly pulled espresso with thick golden-brown crema on travertine stone.',
  },
  {
    id: 3,
    name: 'Cafe Latte',
    price: 180,
    desc: 'Smooth double espresso balanced with silky steamed milk.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAbxkE_Z3K0Q9mHHMKgylrhe3ny5nzDWzQHrc804IO-q7IOuLMAyNPx13T6U6ocBSCtBxBAc1LEIminXa_jWjJx9o_6KMTa9FnQdhdMlWtmkY61QHvhAipuXzLoAl6IKKwpHnKPBP_sMDnto9tmtCqo9FQwok8AH3iwhyhXkY5SMBCt9v5LZKmZO01eyKsdAGXh4or43yApcVFiblGNss8A-31fKabEqiLpjqhHKyw',
    alt: 'A barista pouring silky steamed microfoam milk into a warm ceramic cup of café latte.',
  },
  {
    id: 4,
    name: 'Cold Coffee',
    price: 190,
    desc: 'Chilled, creamy blended coffee with a hint of vanilla and cocoa.',
    image: '/src/assets/images/menu_cold_coffee_1798191083467.jpg',
    alt: 'A tall glass of frothy iced cold coffee topped with a swirl of cream on a warm wooden coaster.',
  },
  {
    id: 5,
    name: 'Mocha',
    price: 200,
    desc: 'Artisanal espresso melted with dark chocolate and steamed milk.',
    image: '/src/assets/images/menu_mocha_1798191083765.jpg',
    alt: 'A warm ceramic mug of café mocha with rich dark chocolate drizzle over velvety milk foam.',
  },
  {
    id: 6,
    name: 'Iced Coffee',
    price: 170,
    desc: 'Crisp double espresso poured over crystal ice and chilled milk.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBdH1p5tlIvdITdZEfIMgRwQnWTg87Ygl1kN-bFCZou5leDWAM--oKS-ajK_yo4eZ0MIZXtETMBbIKTG7TN2bdTS_DXLLOwZQ-b2kIGC0xXqtKIL9YLO4z19k7_uEzB7GY8oE4P4o4tCfbm-vi84u8boqmvsF9IObgHDFwtWBntHyj155y_PWpLmzNG4gBhCqwYOTpmeSl_QOtD5WWbmiuX08cvID2V4CjSrTeR36E',
    alt: 'A clear glass of iced coffee with espresso swirling into cold milk over ice cubes.',
  },
  {
    id: 7,
    name: 'Chocolate Brownie',
    price: 150,
    desc: 'Warm, fudgy dark chocolate brownie with a crisp, flaky crust.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBbfjJWYfvYmvl7sUeluLqutvwnNwIY0lNpc2EXaKlmuBNeOGHgDM8FD4WApYZ23MpT6OzJ5J_qaHoIouD8CEPZ4Zt6a1bGmJghU6T0FMpYRjm7_xA8ClUea38n5iE1da_2DPGu4LReyEMZ9TkEK5yZqqpyeKFKKfqGCTGnAvGqBTMAGIzExhXjGjgIoW7h1Zl5RaWVr8e6R6brqdqnFbB78neo4uw9KtC6_gmLx6k',
    alt: 'A rich, fudgy dark chocolate brownie served on a handmade beige ceramic plate with a brass fork.',
  },
  {
    id: 8,
    name: 'Sandwiches',
    price: 210,
    desc: 'Toasted artisanal bread layered with fresh greens, herbs, and cheese.',
    image: '/src/assets/images/menu_sandwiches_1798191084086.jpg',
    alt: 'Gourmet toasted artisanal sourdough café sandwiches cut neatly on a warm oak board with fresh herbs.',
  },
  {
    id: 9,
    name: 'French Fries',
    price: 140,
    desc: 'Golden, crisp-cut potatoes lightly seasoned with sea salt and herbs.',
    image: '/src/assets/images/menu_french_fries_1798191084440.jpg',
    alt: 'Crispy golden hand-cut French fries served in a ceramic bowl lined with parchment paper.',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'flatlay',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDozYVrcVc-3lYiIvy30nKMi-4ac7H9oxl70tZXIs2ffQx6NavEuH52DLXpGWVxZO90B-RXRXE1x0jYTJejp1Whu6e24SXVnPckGnBtLcNAPkBMhotK4QREQp4Yx4GUWSymomUqQoxkR8AToQtD8zlX96CenGlZl2eka5Mqy0CXrYGiyx32Wqys_4ZqOuNHYL-oreFl4OYIqkUphZY6MDqeTHY1qwbY7Am7MiJJRAM',
    alt: 'Overhead flat-lay of two artisanal cappuccinos in speckled cream ceramic cups, a flaky croissant, and an open linen-bound book.',
    caption: 'Slow mornings with speckled ceramics and warm croissants',
    className: 'col-span-2 row-span-2',
    imageClassName: 'w-full h-full min-h-[300px] md:min-h-[420px]',
  },
  {
    id: 'brownie',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbfjJWYfvYmvl7sUeluLqutvwnNwIY0lNpc2EXaKlmuBNeOGHgDM8FD4WApYZ23MpT6OzJ5J_qaHoIouD8CEPZ4Zt6a1bGmJghU6T0FMpYRjm7_xA8ClUea38n5iE1da_2DPGu4LReyEMZ9TkEK5yZqqpyeKFKKfqGCTGnAvGqBTMAGIzExhXjGjgIoW7h1Zl5RaWVr8e6R6brqdqnFbB78neo4uw9KtC6_gmLx6k',
    alt: 'A rich, fudgy chocolate brownie dusted with cocoa powder served on a handmade beige ceramic plate.',
    caption: 'Warm dark chocolate brownie, baked fresh daily',
    className: 'col-span-1',
    imageClassName: 'w-full h-48 md:h-52',
  },
  {
    id: 'iced',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBdH1p5tlIvdITdZEfIMgRwQnWTg87Ygl1kN-bFCZou5leDWAM--oKS-ajK_yo4eZ0MIZXtETMBbIKTG7TN2bdTS_DXLLOwZQ-b2kIGC0xXqtKIL9YLO4z19k7_uEzB7GY8oE4P4o4tCfbm-vi84u8boqmvsF9IObgHDFwtWBntHyj155y_PWpLmzNG4gBhCqwYOTpmeSl_QOtD5WWbmiuX08cvID2V4CjSrTeR36E',
    alt: 'A tall glass of iced coffee with swirling caramel-toned milk cascading through dark espresso.',
    caption: 'House iced coffee poured over crystal-clear ice',
    className: 'col-span-1',
    imageClassName: 'w-full h-48 md:h-52',
  },
  {
    id: 'pour',
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbxkE_Z3K0Q9mHHMKgylrhe3ny5nzDWzQHrc804IO-q7IOuLMAyNPx13T6U6ocBSCtBxBAc1LEIminXa_jWjJx9o_6KMTa9FnQdhdMlWtmkY61QHvhAipuXzLoAl6IKKwpHnKPBP_sMDnto9tmtCqo9FQwok8AH3iwhyhXkY5SMBCt9v5LZKmZO01eyKsdAGXh4or43yApcVFiblGNss8A-31fKabEqiLpjqhHKyw',
    alt: 'Barista hands gently pouring steamed microfoam milk into a warm brown ceramic cup.',
    caption: 'Hand-poured microfoam at the espresso bar',
    className: 'col-span-2',
    imageClassName: 'w-full h-48 md:h-52',
  },
];

export const DEFAULT_CONTACT_INFO: ContactInfo = {
  phone: '+91 98765 43210',
  email: 'hello@adonibrewcafe.com',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'menu', label: 'Menu', href: '#menu' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;
