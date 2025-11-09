export interface SearchResult {
  results: Result[];
  total_results: number;
  last_visible_page: number;
  parse_status_code: number;
  created_at: string;
  updated_at: string;
  page: number;
  url: string;
  job_id: string;
  status_code: number;
  parser_type: string;
}
export interface Result {
  content: Content;
}

export interface Content {
  url: string;
  results: Product[];
  total_results: number;
  last_visible_page: number;
  parse_status_code: number;
}

export interface Product {
  url: string;
  image: string;
  price: Price;
  title: string;
  rating: Rating;
  seller: Seller;
  product_id: string;
  badge?: string;
  variants?: Variant[];
  general: General;
  fulfillment: Fulfillment;
}

export interface General {
  pos: number;
  url: string;
  badge?: string;
  image: string;
  title: string;
  sponsored: boolean;
  product_id: string;
  out_of_stock: boolean;
  section_title?: string;
}

export interface Fulfillment {
  pickup: boolean;
  delivery: boolean;
  shipping: boolean;
  free_shipping: boolean;
}

export interface Price {
  price: number;
  currency: string;
  price_min?: number;
  price_strikethrough?: number;
}
export interface Rating {
  count: number;
  rating: number;
}

export interface Seller {
  id: string;
  name: string;
}
export interface Variant {
  url: string;
  title: string;
  product_id: string;
}
export interface Context {
  key: string;
  value: any;
}

export interface Link {
  rel: string;
  href: string;
  method: string;
}
