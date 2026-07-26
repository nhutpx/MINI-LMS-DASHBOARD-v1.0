import type { IconType } from "react-icons";
import { FaStar } from "react-icons/fa";
import { GoTag } from "react-icons/go";
import { FaUser } from "react-icons/fa";
import { FaUserGraduate } from "react-icons/fa6";
import { GiDuration } from "react-icons/gi";
import { CiHeart } from "react-icons/ci";
import { MdDashboardCustomize } from "react-icons/md";
import { IoIosLogOut } from "react-icons/io";
import { FaHeart } from "react-icons/fa";

interface IconProps {
  name: 'star' | 'tag' | 'user' | 'user-graduate' | 'duration' 
  | 'heart'|'dashboard'|'logout'|'heart-fill';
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
  dashboard:MdDashboardCustomize,
  logout:IoIosLogOut,
  'heart-fill':FaHeart,
};

export default function Icon({ name, size = 16, color = 'blue' }: IconProps) {
  const IconComponent = ICONS[name];

  return <IconComponent size={size} color={color} />;
}

