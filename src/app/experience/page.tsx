import Experience from '@/components/Experience';
import { Metadata } from 'next';
import { siteConfig } from '@/data/site';

export const metadata: Metadata = {
  title: `Experience — ${siteConfig.seo.title}`,
  description: siteConfig.seo.description,
};

export default function ExperiencePage() {
  return <Experience />;
}