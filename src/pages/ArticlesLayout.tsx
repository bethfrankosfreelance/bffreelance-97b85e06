import { Link, Outlet } from 'react-router-dom';
import FooterSection from '@/components/FooterSection';
export default function ArticlesLayout() {
 return <><header className="px-6 py-7 border-b border-border bg-background"><nav aria-label="Article navigation" className="max-w-5xl mx-auto flex items-center justify-between gap-4"><Link to="/" className="font-display text-xl text-foreground">Beth Frankos</Link><div className="flex gap-5 text-sm font-body"><Link to="/articles">Articles</Link><Link to="/book">Book a Call</Link></div></nav></header><main className="min-h-[60vh]"><Outlet /></main><FooterSection /></>;
}
