import { 
  Compass, 
  ShieldAlert, 
  Gauge, 
  CheckCircle, 
  TrendingUp, 
  Layers, 
  BadgePercent, 
  Briefcase, 
  Home, 
  Key, 
  Users, 
  MapPin, 
  Calendar, 
  Award, 
  ArrowRight, 
  ChevronRight, 
  ChevronDown, 
  Star, 
  Mail, 
  Phone, 
  Clock, 
  Heart, 
  Menu, 
  X, 
  Bed, 
  Bath, 
  Square, 
  DollarSign, 
  Check, 
  FileText, 
  Video, 
  Map, 
  GraduationCap, 
  Facebook, 
  Instagram, 
  Linkedin, 
  Youtube, 
  Car, 
  Sliders, 
  Eye
} from 'lucide-react';

const iconsMap: Record<string, any> = {
  Compass,
  ShieldAlert,
  Gauge,
  CheckCircle,
  TrendingUp,
  Layers,
  BadgePercent,
  Briefcase,
  Home,
  Key,
  Users,
  MapPin,
  Calendar,
  Award,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  Star,
  Mail,
  Phone,
  Clock,
  Heart,
  Menu,
  X,
  Bed,
  Bath,
  Square,
  DollarSign,
  Check,
  FileText,
  Video,
  Map,
  GraduationCap,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Car,
  Sliders,
  Eye,
};

interface LucideIconProps {
  name: string;
  className?: string;
  size?: number | string;
  strokeWidth?: number;
  key?: string | number;
}

export default function LucideIcon({ name, className = '', size = 24, strokeWidth }: LucideIconProps) {
  const IconComponent = iconsMap[name] || Compass; // Fallback to Compass if name not found
  return <IconComponent className={className} size={size} strokeWidth={strokeWidth} />;
}
