import { Outlet } from 'react-router-dom';
import SiteNavigation from '@/components/SiteNavigation';

export default function SiteLayout() {
  return <><SiteNavigation /><Outlet /></>;
}
