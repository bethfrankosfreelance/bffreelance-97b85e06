import { useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

const pages = [
  { to: '/', label: 'Home' },
  { to: '/websites', label: 'Websites' },
  { to: '/articles', label: 'Articles' },
  { to: '/book', label: 'Book a Call' },
  { to: '/payments', label: 'Pay Now' },
];
const linkStyle = ({ isActive }: { isActive: boolean }) =>
  `rounded-sm px-2 py-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${isActive ? 'text-foreground underline underline-offset-8 decoration-primary' : 'text-muted-foreground hover:text-foreground'}`;

export default function SiteNavigation() {
  const [open, setOpen] = useState(false);
  const firstMobileLink = useRef<HTMLAnchorElement>(null);
  return <header className="border-b border-border bg-background px-6 py-4 md:py-5">
    <div className="max-w-6xl mx-auto flex items-center justify-between gap-6">
      <Link to="/" className="font-display text-xl md:text-2xl text-foreground rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Beth Frankos</Link>
      <nav aria-label="Main navigation" className="hidden md:flex items-center gap-4 font-body text-sm">
        {pages.map(p => <NavLink key={p.to} to={p.to} end={p.to === '/'} className={linkStyle}>{p.label}</NavLink>)}
      </nav>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild><button className="md:hidden inline-flex items-center gap-2 min-h-11 px-3 border border-border rounded-sm font-body text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><Menu className="w-4 h-4" aria-hidden="true" />Menu</button></SheetTrigger>
        <SheetContent side="right" className="bg-background" onOpenAutoFocus={event => { event.preventDefault(); firstMobileLink.current?.focus(); }} onKeyDown={event => { if (event.key === 'Escape') setOpen(false); }}>
          <SheetTitle className="font-display text-2xl mt-6">Explore the site</SheetTitle>
          <SheetDescription className="font-body mt-2">Practical support for your business.</SheetDescription>
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3 font-body mt-8">
            {pages.map(p => <NavLink ref={p.to === '/' ? firstMobileLink : undefined} key={p.to} to={p.to} end={p.to === '/'} onClick={() => setOpen(false)} className={linkStyle}>{p.label}</NavLink>)}
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  </header>;
}
