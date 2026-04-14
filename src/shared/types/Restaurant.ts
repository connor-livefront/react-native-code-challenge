export interface Restaurant {
  fsq_place_id: string;
  name: string;
  latitude: number;
  longitude: number;
  distance: number;
  date_created: string;
  date_refreshed: string;
  email?: string;
  tel?: string;
  website?: string;
  link: string;
  placemaker_url: string;
  store_id?: string;
  location: Location;
  extended_location: ExtendedLocation;
  categories: Category[];
  chains: Chain[];
  related_places: Record<string, unknown>;
  social_media: SocialMedia;
}

interface Location {
  address: string;
  locality: string;
  region: string;
  postcode: string;
  country: string;
  formatted_address: string;
}

interface ExtendedLocation {
  dma: string;
  census_block_id: string;
}

interface Category {
  fsq_category_id: string;
  name: string;
  short_name: string;
  plural_name: string;
  icon: CategoryIcon;
}

interface CategoryIcon {
  prefix: string;
  suffix: string;
}

interface Chain {
  fsq_chain_id: string;
}

interface SocialMedia {
  twitter?: string;
  facebook?: string;
  instagram?: string;
}
