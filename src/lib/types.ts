import type { PortableTextBlock } from "@portabletext/types";

export type Categoria = {
  slug: string;
  nombre: string;
  imagen?: string;
};

export type ProductoVariante = {
  color?: string;
  /** Card/quote name for this variant, replacing "Producto — Color". */
  nombre?: string;
  imagenes: string[];
  /** Overrides Producto.precio for this color only. */
  precio?: number;
};

export type Producto = {
  _id: string;
  titulo: string;
  slug: string;
  categoria: Categoria;
  subcategoria?: string;
  /** Optional level between subcategory and type (Redondos > 60" > Corrugado). */
  grupo?: string;
  /** Last level inside the subcategory, or inside the group when there is one (Redondos > Corrugado). */
  tipo?: string;
  variantes: ProductoVariante[];
  medidas?: string;
  capacidad?: string;
  descripcion?: string;
  precio?: number;
};

export type Post = {
  _id: string;
  titulo: string;
  /** Shorter title for Google (<title>); the page H1 keeps "titulo". */
  tituloSeo?: string;
  slug: string;
  extracto?: string;
  imagen?: string;
  fecha: string;
  /** Sanity Portable Text blocks, rendered with @portabletext/react. Empty for sample posts. */
  contenido?: PortableTextBlock[];
};

export type QuoteItem = {
  id: string;
  title: string;
  image?: string;
  url: string;
  qty: number;
};
