import { Outlet } from 'react-router-dom';
import FooterSection from '@/components/FooterSection';
export default function ArticlesLayout() {
 return <><main className="min-h-[60vh]"><Outlet /></main><FooterSection /></>;
}
