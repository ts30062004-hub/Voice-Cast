// app/layout.tsx
import './globals.css';

export const metadata = {
  title: 'VoiceCast',
  description: 'Text to Speech and Sign Language App',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
