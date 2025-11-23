import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  header?: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children, header }) => {
  return (
    <div className="flex h-screen w-full bg-white overflow-hidden">
      {/* Sidebar (Desktop) / Bottom Nav (Mobile) Placeholder - Keeping it simple for now, assuming Dashboard style */}
      <aside className="hidden md:flex flex-col w-64 border-r-2 border-gray-200 p-4 gap-4">
        <h1 className="text-3xl font-extrabold text-brand-green tracking-tight pl-4">PokaLingo</h1>
        <nav className="flex flex-col gap-2 mt-4">
          <NavItem icon="home" label="Learn" active />
          <NavItem icon="menu_book" label="Stories" />
          <NavItem icon="store" label="Shop" />
          <NavItem icon="person" label="Profile" />
          <NavItem icon="more_horiz" label="More" />
        </nav>
      </aside>

      <main className="flex-1 flex flex-col relative overflow-hidden">
        {header}
        <div className="flex-1 overflow-y-auto no-scrollbar">
          {children}
        </div>
      </main>
    </div>
  );
};

const NavItem = ({ icon, label, active }: { icon: string; label: string; active?: boolean }) => (
  <div className={`flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-colors border-2 border-transparent ${active ? 'bg-blue-50 border-blue-200 text-brand-blue' : 'hover:bg-gray-100 text-gray-500'}`}>
    <span className="material-symbols-rounded text-2xl">{icon}</span>
    <span className="font-bold uppercase text-sm tracking-wide">{label}</span>
  </div>
);
