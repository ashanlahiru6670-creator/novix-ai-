import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'NOVIX AI — Create beyond imagination', description: 'Your AI video creation studio.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
