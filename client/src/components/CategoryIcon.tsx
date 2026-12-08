import type { Category } from "@/data/recipes";
import { Beef, Egg, Fish, Leaf, Soup } from "lucide-react";

const ICONS = {
  meat: Beef,
  seafood: Fish,
  vegetable: Leaf,
  egg: Egg,
  soup: Soup,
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
