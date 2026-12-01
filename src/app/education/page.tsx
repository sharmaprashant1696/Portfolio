import Education from '@/components/Education';
import { Metadata } from 'next';
import { siteConfig } from '@/data/site';

export const metadata: Metadata = {
  title: `Education — ${siteConfig.seo.title}`,
  description: siteConfig.seo.description,
};

export default function EducationPage() {
  return <Education />;
}