// Shared types for the Čimo product catalogue.

/** URL slug of a product category, the `:category` part of `/cimo/:category`. */
export type ProductCategory =
  | 'karty'
  | 'obaly'
  | 'karticky-velke'
  | 'karticky-male'
  | 'rozvrhy'
  | 'zalozky'
  | 'pozvanky'
  | 'pexesa'
  | 'stitky'
  | 'cenovky'
  | 'nalepky';

export interface Product {
  id: string;
  name: string;
  dimensions: string;
  /** Subcategory label, offered as a choice above the product list. */
  category?: string;
  hasBackside: boolean;
  /** Shown in the "Balenie" column for cenovky; no product sets it yet. */
  packaging?: string;
}

export type ProductImageSide = 'front' | 'back';

export type ProductImageSize = 'sm' | 'md' | 'lg';

export type ProductViewMode = 'table' | 'cards';
