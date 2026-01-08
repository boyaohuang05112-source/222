
export enum PageId {
  Landing = 'landing',
  ImmersiveBg = 'immersive-bg',
  AboutIntro = 'about-intro',
  ChefPopOut = 'chef-popout',
  ChefIdle = 'chef-idle',
  MenuEntrance = 'menu-entrance',
  MenuList = 'menu-list',
  DishDetail = 'dish-detail',
  SeasonalMap = 'seasonal-map',
  SeasonalShowcase = 'seasonal-showcase',
  ContactUs = 'contact-us',
  StayTuned = 'stay-tuned'
}

export interface Dish {
  id: string;
  name: string;
  description: string;
  image: string;
  ingredients: string[];
  story: string;
  stats?: {
    label: string;
    value: string;
  }[];
}

export interface Season {
  id: string;
  name: string;
  mapImage: string;
  specialty: string;
}
