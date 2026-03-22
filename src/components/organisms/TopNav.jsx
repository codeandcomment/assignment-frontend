/**
 * App header: hamburger (mobile), primary nav links, notifications, user block.
 */
import { memo } from "react";
import Button from "../atoms/Button";
import Icon from "../atoms/Icon";
import Avatar from "../atoms/Avatar";
import useTopNav from "../../hooks/useTopNav";

const TopNav = memo(function TopNav({ onToggleSidebar }) {
  const { navItems, active, handleNavClick } = useTopNav();

  return (
    <header className="flex items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6 h-14 sm:h-16 shrink-0">
      <div className="flex items-center gap-2">
        <Button variant="icon" onClick={onToggleSidebar} className="lg:hidden">
          <Icon name="menu" className="w-5 h-5" />
        </Button>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Button
              key={item}
              variant="nav"
              active={active === item}
              onClick={() => handleNavClick(item)}
            >
              {item}
            </Button>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        <Button variant="icon">
          <Icon name="bell" className="w-5 h-5" />
        </Button>
        <Button variant="icon">
          <Icon name="chat" className="w-5 h-5" />
        </Button>

        <div className="flex items-center gap-2 pl-2 border-l border-gray-200">
          <Avatar initials="MS" />
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-gray-900 leading-tight">Max Smith</p>
            <p className="text-xs text-gray-500 leading-tight">London, UK</p>
          </div>
        </div>
      </div>
    </header>
  );
});

export default TopNav;
