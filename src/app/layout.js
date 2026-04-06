import './globals.css';

export const metadata = {
  title: 'Orgalicious Mealprep | Where Health Meets Flavor',
  description:
    'Orgalicious Mealprep — fresh, flavor-packed meals designed to fuel your fitness goals. Calorie counted, chef-crafted, doorstep delivered.',
  keywords: 'meal prep, healthy food, fitness meals, nutrition, orgalicious',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap"
          rel="stylesheet"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#071e2b" />
      </head>
      <body>{children}</body>
    </html>
  );
}
