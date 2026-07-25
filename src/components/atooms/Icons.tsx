import type { IconType } from "react-icons";
import { FaStar } from "react-icons/fa";
import { GoTag } from "react-icons/go";

interface IconProps {
  name: 'star'|'tag';
  size?: number;
  color?:string;
}

const ICONS: Record<IconProps["name"], IconType> = {
 star: FaStar,
  tag: GoTag,
};

export default function Icon({ name, size = 16, color='blue'}: IconProps) {
  const IconComponent = ICONS[name];

  return <IconComponent size={size} color={color} />;
}

