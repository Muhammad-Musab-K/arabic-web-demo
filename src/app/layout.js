import "./globals.css";
import I18nProvider from "../components/I18nProvider";

export const metadata = {
  title: "DUKAN - Electronics Store",
  description: "Your trusted source for smart phones, smart screens, and electronic devices",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased">
        <I18nProvider>
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
