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
        rounded-lg
        transition-colors duration-150
        ${
          isActive
            ? "bg-white/10 text-white"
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
