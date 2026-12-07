import './globals.css';
import Nav from '@/components/Nav';
export const metadata = { title: 'SizeFit - Your Universal Size Profile', description: 'Enter your measurements once. Know your size in every brand.' };
export default function RootLayout({ children }) {
  return (
    <html lang="en"><body>
      <Nav />
      <main className="mx-auto min-h-[80vh] max-w-5xl px-5 pb-28 pt-8 md:pb-16">{children}</main>
    </body></html>
  );
}
