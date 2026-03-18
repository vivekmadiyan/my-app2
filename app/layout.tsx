import { DataProvider } from "./context/DataContext";
import "./globals.css";
import { Toaster } from 'react-hot-toast';
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <DataProvider>
          <Toaster position="top-center" reverseOrder={false} />
          {children}
        </DataProvider>
      </body>
    </html>
  );
}
