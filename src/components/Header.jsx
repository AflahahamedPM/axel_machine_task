import React from "react";
import headerStyles from "../styles/headerStyles.module.scss";
import {
  Bell,
  CirclePlus,
  MessageCircle,
  Search,
  Settings,
} from "lucide-react";
const Header = () => {
  const icons = [
    { Icon: Search, alt: "search" },
    { Icon: Settings, alt: "settings" },
    { Icon: MessageCircle, alt: "whatsapp" },
    { Icon: CirclePlus, alt: "add" },
    { Icon: Bell, alt: "notification" },
  ];
  return (
    <div className={headerStyles.container}>
      <h1>Team Members</h1>
      <div className={headerStyles.navItems}>
        {icons.map(({ Icon }, index) => (
          <Icon key={index} size={20}/>
        ))}
        <div className={headerStyles.profile}><h1>A</h1></div>
      </div>
    </div>
  );
};

export default Header;
