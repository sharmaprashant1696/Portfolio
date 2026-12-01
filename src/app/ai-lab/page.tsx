import AILab from '@/components/AILab';
import { Metadata } from 'next';
import { siteConfig } from '@/data/site';

export const metadata: Metadata = {
  title: `AI Lab — ${siteConfig.seo.title}`,
  description: siteConfig.seo.description,
};

export default function AILabPage() {
  return <AILab />;
}