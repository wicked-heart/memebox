import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, useAnimation } from 'framer-motion';

interface NavTabItemProps {
  to: string;
  label: string;
  isActive: boolean;
  renderIcon: (isActive: boolean) => React.ReactNode;
}

const NavTabItem: React.FC<NavTabItemProps> = ({
  to,
  label,
  isActive,
  renderIcon,
}) => {
  const controls = useAnimation();
  const prevActiveRef = React.useRef(isActive);

  // Silky smooth pop when becoming active
  React.useEffect(() => {
    if (isActive && !prevActiveRef.current) {
      controls.start({
        scale: [1, 1.14, 1],
        transition: {
          duration: 0.32,
          times: [0, 0.4, 1],
          ease: [0.22, 1, 0.36, 1],
        },
      });
    }
    prevActiveRef.current = isActive;
  }, [isActive, controls]);

  const handleClick = () => {
    controls.start({
      scale: [1, 1.14, 1],
      transition: {
        duration: 0.32,
        times: [0, 0.4, 1],
        ease: [0.22, 1, 0.36, 1],
      },
    });
  };

  return (
    <NavLink
      to={to}
      onClick={handleClick}
      className="relative flex-1 flex items-center justify-center h-full cursor-pointer select-none group"
      title={label}
    >
      {/* Active Capsule Container - Large & Generous to fill empty space */}
      <div className="relative w-[72px] h-[46px] flex items-center justify-center">
        {/* Neutral Gray Liquid Glass Sliding Pill Indicator */}
        {isActive && (
          <motion.div
            layoutId="bottomNavSliderPill"
            className="absolute inset-0 bg-[#38383A]/70 rounded-full shadow-[0_4px_16px_rgba(0,0,0,0.4)]"
            transition={{
              type: 'spring',
              stiffness: 420,
              damping: 34,
              mass: 0.8,
            }}
          />
        )}

        {/* Tab Icon with Silky Smooth Pop Animation */}
        <motion.div
          animate={controls}
          whileTap={{ scale: 0.92 }}
          className={`relative z-10 flex items-center justify-center ${
            isActive
              ? 'text-white filter drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]'
              : 'text-white/60 group-hover:text-white/90'
          }`}
        >
          {renderIcon(isActive)}
        </motion.div>
      </div>
    </NavLink>
  );
};

export const BottomNav: React.FC = () => {
  const location = useLocation();

  // Determine active tab based on route pathname
  const getActiveTab = () => {
    const p = location.pathname;
    if (p === '/') return '/';
    if (p.startsWith('/search')) return '/search';
    if (p.startsWith('/library') || p.startsWith('/playlist')) return '/library';
    if (p.startsWith('/settings') || p.startsWith('/explore')) return '/settings';
    return '/';
  };

  const activeTab = getActiveTab();

  const tabs = [
    {
      to: '/',
      label: 'Home',
      renderIcon: (isActive: boolean) =>
        isActive ? (
          /* Mochy Chunky Solid Home Icon */
          <svg
            className="w-[26px] h-[26px]"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12.65 2.4a1 1 0 0 0-1.3 0L3.15 9.85A1.8 1.8 0 0 0 2.5 11.25v8.25A2.5 2.5 0 0 0 5 22h3.25a1.25 1.25 0 0 0 1.25-1.25v-4.5a1.5 1.5 0 0 1 1.5-1.5h2a1.5 1.5 0 0 1 1.5 1.5v4.5A1.25 1.25 0 0 0 15.75 22H19a2.5 2.5 0 0 0 2.5-2.5v-8.25a1.8 1.8 0 0 0-.65-1.4L12.65 2.4z" />
          </svg>
        ) : (
          /* Mochy Chunky Outline Home Icon */
          <svg
            className="w-[26px] h-[26px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m3 10 9-7 9 7v9.5a2.5 2.5 0 0 1-2.5 2.5h-3.5a1 1 0 0 1-1-1v-4.5a1.5 1.5 0 0 0-1.5-1.5h-1a1.5 1.5 0 0 0-1.5 1.5v4.5a1 1 0 0 1-1 1H5.5A2.5 2.5 0 0 1 3 19.5V10z" />
          </svg>
        ),
    },
    {
      to: '/search',
      label: 'Search',
      renderIcon: (isActive: boolean) => (
        /* Mochy Bold Circular Lens Search Icon */
        <svg
          className="w-[26px] h-[26px]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={isActive ? '2.7' : '2.3'}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 5 5" strokeWidth={isActive ? '3' : '2.6'} />
        </svg>
      ),
    },
    {
      to: '/library',
      label: 'Library',
      renderIcon: (isActive: boolean) =>
        isActive ? (
          /* Active Solid State: library black.svg */
          <svg
            className="w-[26px] h-[26px]"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              fill="currentColor"
              fillRule="evenodd"
              d="M8.67239 7.54199H15.3276C18.7024 7.54199 20.3898 7.54199 21.3377 8.52882C22.2855 9.51565 22.0625 11.0403 21.6165 14.0895L21.1935 16.9811C20.8437 19.3723 20.6689 20.5679 19.7717 21.2839C18.8745 21.9999 17.5512 21.9999 14.9046 21.9999H9.09536C6.44881 21.9999 5.12553 21.9999 4.22834 21.2839C3.33115 20.5679 3.15626 19.3723 2.80648 16.9811L2.38351 14.0895C1.93748 11.0403 1.71447 9.51565 2.66232 8.52882C3.61017 7.54199 5.29758 7.54199 8.67239 7.54199ZM8 18.0001C8 17.5859 8.3731 17.2501 8.83333 17.2501H15.1667C15.6269 17.2501 16 17.5859 16 18.0001C16 18.4143 15.6269 18.7501 15.1667 18.7501H8.83333C8.3731 18.7501 8 18.4143 8 18.0001Z"
              clipRule="evenodd"
            />
            <path
              fill="currentColor"
              fillOpacity="0.6"
              d="M8.51005 2.00001H15.4901C15.7226 1.99995 15.9009 1.99991 16.0567 2.01515C17.1645 2.12352 18.0712 2.78958 18.4558 3.68678H5.54443C5.92895 2.78958 6.8357 2.12352 7.94352 2.01515C8.09933 1.99991 8.27757 1.99995 8.51005 2.00001Z"
            />
            <path
              fill="currentColor"
              fillOpacity="0.4"
              d="M6.31069 4.72266C4.92007 4.72266 3.7798 5.56241 3.39927 6.67645C3.39134 6.69967 3.38374 6.72302 3.37646 6.74647C3.77461 6.6259 4.18898 6.54713 4.60845 6.49336C5.68882 6.35485 7.05416 6.35492 8.64019 6.35501L8.75863 6.35501L15.5323 6.35501C17.1183 6.35492 18.4837 6.35485 19.564 6.49336C19.9835 6.54713 20.3979 6.6259 20.796 6.74647C20.7887 6.72302 20.7811 6.69967 20.7732 6.67645C20.3927 5.56241 19.2524 4.72266 17.8618 4.72266H6.31069Z"
            />
          </svg>
        ) : (
          /* Inactive Outline State: library white.svg */
          <svg
            className="w-[26px] h-[26px]"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              fill="currentColor"
              fillRule="evenodd"
              d="M8.61594 6.25H15.384C17.0236 6.24998 18.33 6.24997 19.3416 6.38453C20.3809 6.52276 21.2431 6.81766 21.888 7.51431C22.54 8.21856 22.7421 9.08647 22.7498 10.1003C22.7572 11.075 22.5835 12.3067 22.3678 13.8363L21.9288 16.9499C21.7602 18.146 21.6232 19.1176 21.4101 19.879C21.1871 20.6756 20.8585 21.331 20.25 21.8348C19.6463 22.3347 18.9301 22.5502 18.0835 22.6518C17.265 22.75 16.2352 22.75 14.9531 22.75H9.04687C7.76476 22.75 6.73502 22.75 5.91647 22.6518C5.06992 22.5502 4.35372 22.3347 3.75003 21.8348C3.14152 21.331 2.81286 20.6756 2.58989 19.879C2.37676 19.1176 2.23979 18.146 2.07118 16.9499L1.63219 13.8363C1.41651 12.3067 1.24283 11.075 1.25023 10.1003C1.25792 9.08647 1.45997 8.21856 2.11196 7.51431C2.75691 6.81766 3.61905 6.52276 4.65835 6.38453C5.67 6.24997 6.97643 6.24998 8.61594 6.25ZM4.85612 7.87143C3.97106 7.98915 3.51557 8.20616 3.21267 8.53334C2.91681 8.85292 2.75644 9.28781 2.75018 10.1117C2.74373 10.9618 2.89981 12.0828 3.12616 13.6883L3.54913 16.6883C3.7269 17.9491 3.8514 18.821 4.03437 19.4747C4.21058 20.1042 4.41795 20.4404 4.70664 20.6795C5.00014 20.9225 5.39417 21.0784 6.09519 21.1625C6.81393 21.2487 7.75347 21.25 9.09536 21.25H14.9046C16.2465 21.25 17.1861 21.2487 17.9048 21.1625C18.6058 21.0784 18.9999 20.9225 19.2934 20.6795C19.582 20.4404 19.7894 20.1042 19.9656 19.4747C20.1486 18.821 20.2731 17.9491 20.4509 16.6883L20.8738 13.6883C21.1002 12.0828 21.2563 10.9618 21.2498 10.1117C21.2436 9.28781 21.0832 8.85292 20.7873 8.53334C20.4844 8.20616 20.0289 7.98915 19.1439 7.87143C18.2427 7.75157 17.0364 7.75 15.3276 7.75H8.67239C6.96357 7.75 5.75726 7.75157 4.85612 7.87143Z"
              clipRule="evenodd"
            />
            <path
              fill="currentColor"
              fillOpacity="0.55"
              fillRule="evenodd"
              d="M8.69956 1.25001C8.71324 1.25001 8.72711 1.25001 8.74119 1.25001H15.259C15.2731 1.25001 15.2869 1.25001 15.3006 1.25001C15.5205 1.24995 15.689 1.2499 15.8364 1.26571C17.1906 1.41104 18.227 2.52307 18.2899 3.87013C19.6473 4.27545 20.5598 5.65039 20.3007 7.12946L18.8232 6.87057C18.9714 6.02479 18.3206 5.25001 17.4619 5.25001H6.53808C5.67941 5.25001 5.02859 6.02479 5.17679 6.87057L3.6993 7.12946C3.44012 5.65032 4.35282 4.27532 5.71026 3.87007C5.77316 2.52304 6.80964 1.41104 8.1638 1.26571C8.31115 1.2499 8.47971 1.24995 8.69956 1.25001ZM7.23231 3.75001H16.7679C16.6613 3.22633 16.2265 2.8162 15.6763 2.75715C15.62 2.75111 15.5398 2.75001 15.259 2.75001H8.74119C8.46034 2.75001 8.38014 2.75111 8.32385 2.75715C7.77365 2.8162 7.33883 3.22633 7.23231 3.75001Z"
              clipRule="evenodd"
            />
            <path
              fill="currentColor"
              fillRule="evenodd"
              d="M8.25 18C8.25 17.5858 8.58579 17.25 9 17.25H15C15.4142 17.25 15.75 17.5858 15.75 18C15.75 18.4142 15.4142 18.75 15 18.75H9C8.58579 18.75 8.25 18.4142 8.25 18Z"
              clipRule="evenodd"
            />
          </svg>
        ),
    },
    {
      to: '/settings',
      label: 'Settings',
      renderIcon: (isActive: boolean) =>
        isActive ? (
          /* Active Solid State: Mochy Bold Settings Cog */
          <svg
            className="w-[26px] h-[26px]"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M11.078 2.25c-.917 0-1.699.663-1.85 1.57l-.271 1.634a8.03 8.03 0 0 0-1.614.932l-1.53-.63a1.875 1.875 0 0 0-2.28 1.054l-1.077 2.47a1.875 1.875 0 0 0 .524 2.228l1.246 1.033a8.16 8.16 0 0 0 0 1.896l-1.246 1.033a1.875 1.875 0 0 0-.524 2.228l1.077 2.47a1.875 1.875 0 0 0 2.28 1.054l1.53-.63c.484.37.994.678 1.614.932l.271 1.634c.151.907.933 1.57 1.85 1.57h2.156c.917 0 1.699-.663 1.85-1.57l.271-1.634c.62-.254 1.13-.562 1.614-.932l1.53.63a1.875 1.875 0 0 0 2.28-1.054l1.077-2.47a1.875 1.875 0 0 0-.524-2.228l-1.246-1.033c.068-.628.068-1.268 0-1.896l1.246-1.033a1.875 1.875 0 0 0 .524-2.228l-1.077-2.47a1.875 1.875 0 0 0-2.28-1.054l-1.53.63a8.03 8.03 0 0 0-1.614-.932l-.271-1.634a1.875 1.875 0 0 0-1.85-1.57h-2.156zM12 8.75a3.25 3.25 0 1 0 0 6.5 3.25 3.25 0 0 0 0-6.5z"
            />
          </svg>
        ) : (
          /* Inactive Outline State: Mochy Smooth Outline Settings Cog */
          <svg
            className="w-[26px] h-[26px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
            <circle cx="12" cy="12" r="3" strokeWidth="2.3" />
          </svg>
        ),
    },
  ];

  return (
    <div className="w-full px-4 pb-3 pt-1 select-none pointer-events-auto">
      {/* Floating Neutral Gray Liquid Glass Pill Dock */}
      <nav className="relative h-[62px] bg-[#1C1C1E]/60 backdrop-blur-2xl rounded-full flex items-center justify-between px-2.5 shadow-[0_12px_42px_rgba(0,0,0,0.65)]">
        {tabs.map(({ to, label, renderIcon }) => (
          <NavTabItem
            key={to}
            to={to}
            label={label}
            isActive={activeTab === to}
            renderIcon={renderIcon}
          />
        ))}
      </nav>
    </div>
  );
};
