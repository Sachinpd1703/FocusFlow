// src/app/dashboard/_components/layout/NavItem.tsx

import Link from "next/link"

type SidebarItem = {
  label: string
  href: string
  icon: React.ComponentType
}

type Props = {
  item: SidebarItem
  pathname: string
  collapsed: boolean
  onNavigate?: () => void
}

export default function NavItem({ item, pathname, collapsed, onNavigate }: Props) {
  const Icon = item.icon
  const isActive =
    pathname === item.href ||
    (item.href !== "/dashboard" && pathname.startsWith(item.href))

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className={`
        flex items-center
        ${collapsed ? "justify-center px-2 py-3" : "px-3 py-2.5 gap-3"}
        rounded-xl
        transition-all duration-200
        ${
          isActive
            ? "bg-gradient-to-r from-[#5B4BFF] to-[#7C3AED] text-white shadow-md shadow-[#5B4BFF]/25 font-medium"
            : "text-slate-400 hover:bg-white/5 hover:text-white"
        }
      `}
    >
      <Icon />

      {!collapsed && (
        <span className="text-sm font-medium">{item.label}</span>
      )}
    </Link>
  )
}
