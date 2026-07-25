import type { IconType } from "react-icons";
import { FaStar } from "react-icons/fa";
import { GoTag } from "react-icons/go";
import { FaUser } from "react-icons/fa";
import { FaUserGraduate } from "react-icons/fa6";
import { GiDuration } from "react-icons/gi";
import { CiHeart } from "react-icons/ci";

interface IconProps {
  name: 'star' | 'tag' | 'user' | 'user-graduate' | 'duration' | 'heart';
  size?: number;
  color?: string;

}

const ICONS: Record<IconProps["name"], IconType> = {
  star: FaStar,
  tag: GoTag,
  user: FaUser,
  'user-graduate': FaUserGraduate,
  duration: GiDuration,
  heart: CiHeart,
};

export default function Icon({ name, size = 16, color = 'blue' }: IconProps) {
  const IconComponent = ICONS[name];

  return <IconComponent size={size} color={color} />;
}

