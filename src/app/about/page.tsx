import About from '@/components/About';
import { Metadata } from 'next';
import { siteConfig } from '@/data/site';

export const metadata: Metadata = {
  title: `About — ${siteConfig.seo.title}`,
  description: siteConfig.seo.description,
};

export default function AboutPage() {
  return <About />;
}