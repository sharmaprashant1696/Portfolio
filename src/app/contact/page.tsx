import Contact from '@/components/Contact';
import { Metadata } from 'next';
import { siteConfig } from '@/data/site';

export const metadata: Metadata = {
  title: `Contact — ${siteConfig.seo.title}`,
  description: siteConfig.seo.description,
};

export default function ContactPage() {
  return <Contact />;
}