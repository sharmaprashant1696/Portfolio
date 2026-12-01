import Projects from '@/components/Projects';
import { Metadata } from 'next';
import { siteConfig } from '@/data/site';

export const metadata: Metadata = {
  title: `Projects — ${siteConfig.seo.title}`,
  description: siteConfig.seo.description,
};

export default function ProjectsPage() {
  return <Projects />;
}