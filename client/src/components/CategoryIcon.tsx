import type { Category } from "@/data/recipes";
import { Beef, CakeSlice, Egg, Fish, Leaf, Soup, Wheat } from "lucide-react";

const ICONS = {
  meat: Beef,
  seafood: Fish,
  vegetable: Leaf,
  pasta: Wheat,
  egg: Egg,
  soup: Soup,
  dessert: CakeSlice,
} as const;

export default function CategoryIcon({
  category,
  className,
}: {
  category: Category;
  className?: string;
}) {
  const Icon = ICONS[category];
  return <Icon className={className} strokeWidth={1.5} />;
}
