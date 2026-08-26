// src/app/dashboard/_components/layout/SidebarGroup.tsx

import NavItem from "./NavItem"

type SidebarItem = {
  label: string
  href: string
  icon: React.ComponentType
}

type Props = {
  title: string
  items: SidebarItem[]
  pathname: string
  collapsed: boolean
  onNavigate?: () => void
}

export default function SidebarGroup({
  title,
  items,
  pathname,
  collapsed,
  onNavigate,
}: Props) {
  return (
    <div className="space-y-3">
      {/* Section Title */}
      {!collapsed && (
        <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-300/45 px-3">
          {title}
        </p>
      )}

      {/* Navigation Items */}
      <div className="space-y-1">
        {items.map((item) => (
          <NavItem
            key={item.href}
            item={item}
            pathname={pathname}
            collapsed={collapsed}
            onNavigate={onNavigate}
          />
        ))}
      </div>
    </div>
  )
}
