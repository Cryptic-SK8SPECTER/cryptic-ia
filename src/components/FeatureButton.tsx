import { Button } from "@/components/ui/button";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
interface FeatureButtonProps {
  icon: LucideIcon;
  label: string;
  color: "blue" | "pink" | "orange" | "yellow" | "green" | "purple" | "red";
  onClick?: () => void;
}
const colorClasses = {
  blue: "bg-feature-blue/10 text-feature-blue hover:bg-feature-blue/20 hover:text-white border-feature-blue/20",
  pink: "bg-feature-pink/10 text-feature-pink hover:bg-feature-pink/20 hover:text-white border-feature-pink/20",
  orange:
    "bg-feature-orange/10 text-feature-orange hover:bg-feature-orange/20 hover:text-white border-feature-orange/20",
  yellow:
    "bg-feature-yellow/10 text-feature-yellow hover:bg-feature-yellow/20 hover:text-white border-feature-yellow/20",
  green:
    "bg-feature-green/10 text-feature-green hover:bg-feature-green/20 hover:text-white border-feature-green/20",
  purple:
    "bg-feature-purple/10 text-feature-purple hover:bg-feature-purple/20 hover:text-white border-feature-purple/20",
  red: "bg-feature-red/10 text-feature-red hover:bg-feature-red/20 hover:text-white border-feature-red/20",
};
export function FeatureButton({
  icon: Icon,
  label,
  color,
  onClick,
}: FeatureButtonProps) {
  return (
    <Button
      variant="outline"
      className={cn(
        "rounded-full px-4 py-2 text-sm font-medium border transition-all",
        colorClasses[color]
      )}
      onClick={onClick}
    >
      <Icon className="h-4 w-4 mr-2" />
      {label}
    </Button>
  );
}
