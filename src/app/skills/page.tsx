import Skills from '@/components/Skills';
import { Metadata } from 'next';
import { siteConfig } from '@/data/site';

export const metadata: Metadata = {
  title: `Skills — ${siteConfig.seo.title}`,
  description: siteConfig.seo.description,
};

export default function SkillsPage() {
  return <Skills />;
}