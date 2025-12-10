export interface ColorOption {
  name: string;
  hex: string;
}

export interface Product {
  id: number;
  sku: string;
  category_path: string[];
  name: string;
  brand: string;
  price: number;
  on_sale: boolean;
  sale_price?: number | null;
  colors: ColorOption[];
  default_color?: string;
  sizes: string[];
  in_stock: boolean;
  rating: number;
  image: string;
  sustainability?: string | null;
  badges?: string[];
  description_short?: string;
  url_slug?: string;
}

export type Products = Product[];
