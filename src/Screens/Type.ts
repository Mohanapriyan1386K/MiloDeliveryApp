// types.ts
export type RootStackParamList = {
  Home: any;
  Menu: any;
  ResturntDeatilas: any;
  Search: any;
  Addtocart: any;
  Payment: any;
  AddNewCard: any;
  Login: any;
};

export type MenuItem = {
  id: string;
  name: string;
  price: number;
};

export type Menu = {
  starters: MenuItem[];
  main_course: MenuItem[];
  drinks: MenuItem[];
  desserts: MenuItem[];
};

export type Burger = {
  image: string;
  id: number;
  name: string;
  restaurant: string;
  price: number;
  currency: string;
  ingredients: string[];
  available: boolean;
};

export type Restaurant = {
  id: string;
  currency: string;
  price: string;
  name: string;
  Deatials: string;
  cuisine: string;
  image: any; // for require() images in React Native
  rating: number;
  delivery: string;
  time: string;
  tags: string[];
  menu: Menu;
  menus: MenuItem[];
  foods: Burger[];
};
