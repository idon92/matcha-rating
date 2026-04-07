export interface Shop {
  id: string;
  name: string;
  neighborhood: string;
  address: string;
  city: string;
  lat: number;
  lng: number;
  type: "matcha" | "coffee" | "both";
  hours: string;
  note: string | null;
}

export interface Rating {
  id: string;
  user_id: string;
  shop_id: string;
  score: number;
  review: string | null;
  created_at: string;
}

export interface ShopWithRating extends Shop {
  avg_rating: number | null;
  rating_count: number;
}
