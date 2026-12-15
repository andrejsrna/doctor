import { FaCloudUploadAlt, FaHome, FaInstagram, FaMusic, FaNewspaper, FaStar, FaUsers, FaChartLine, FaCog, FaRocket, FaUserPlus, FaShoppingCart } from "react-icons/fa";
export { productivityMessages } from "./messages";

export const navigationItems = [
  {
    name: "Dashboard",
    href: "/admin",
    icon: FaHome,
    description: "Overview & Analytics"
  },
  {
    name: "Social review",
    href: "/admin/social",
    icon: FaInstagram,
    description: "Review drafts · no sending"
  },
  {
    name: "Instagram",
    href: "/admin/instagram",
    icon: FaInstagram,
    description: "Message Management"
  },
  {
    name: "Demo Submissions",
    href: "/admin/demos",
    icon: FaMusic,
    description: "Review Demo Submissions"
  },
  {
    name: "Feedback",
    href: "/admin/feedback",
    icon: FaNewspaper,
    description: "Feedback"
  }, 
  {
    name: "Artists",
    href: "/admin/artists",
    icon: FaUsers,
    description: "Manage Artists"
  },
  {
    name: "New Artist",
    href: "/admin/artists/new",
    icon: FaUserPlus,
    description: "Create Artist Profile"
  },
  {
    name: "Artist Lab",
    href: "/admin/artist-lab",
    icon: FaRocket,
    description: "Growth Tasks & Documents"
  },
  {
    name: "Shared Files",
    href: "/admin/artist/share",
    icon: FaCloudUploadAlt,
    description: "Artist Sample Drop"
  },
  {
    name: "News",
    href: "/admin/news",
    icon: FaNewspaper,
    description: "Manage News"
  },
  {
    name: "Demo Distribution",
    href: "/admin/demo",
    icon: FaMusic,
    description: "Upload & Send Demos"
  },
  {
    name: "Release Calendar",
    href: "/admin/calendar",
    icon: FaMusic,
    description: "Tuesday & Friday Release Schedule"
  },
  {
    name: "Releases",
    href: "/admin/releases",
    icon: FaMusic,
    description: "Manage Releases"
  },
  {
    name: "Shop",
    href: "/admin/shop",
    icon: FaShoppingCart,
    description: "Sample Packs & Orders"
  },
  {
    name: "Orders & Revenue",
    href: "/admin/shop/orders",
    icon: FaChartLine,
    description: "Shop Sales Stats"
  },
  {
    name: "Legacy Feedback",
    href: "/admin/feedback",
    icon: FaNewspaper,
    description: "Imported Feedback"
  },
  {
    name: "Newsletter",
    href: "/admin/newsletter",
    icon: FaNewspaper,
    description: "Subscriber Management"
  },
  {
    name: "Influencers",
    href: "/admin/influencers",
    icon: FaStar,
    description: "Influencer Database"
  },
  {
    name: "Users",
    href: "/admin/users",
    icon: FaUsers,
    description: "User Management"
  },
  {
    name: "Analytics",
    href: "/admin/analytics",
    icon: FaChartLine,
    description: "Reports & Stats"
  },
  {
    name: "Settings",
    href: "/admin/settings",
    icon: FaCog,
    description: "System Configuration"
  }
];
