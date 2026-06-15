import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'HKMARISE | 香港移民公義共融與社會平等協會',
  description:
    'HKMARISE — serving newcomers and marginalized communities in Hong Kong, fostering inclusion and local integration.',
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
