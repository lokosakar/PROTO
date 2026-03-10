import './styles/globals.css';

export const metadata = {
  title: 'Lionel Liauw | Creative Developer',
  description: 'Portfolio of Lionel Liauw',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}