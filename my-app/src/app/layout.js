import { Inter } from 'next/font/google';
import './globals.css';
// Chú ý: Import từ thư mục components chuẩn, nếu bạn dùng src/components/
import Header from '../components/Header'; 
import Footer from '../components/Footer';

const inter = Inter({ subsets: ['vietnamese', 'latin'] });

export const metadata = {
  title: 'Portfolio | Huỳnh Phan Bảo Ngọc',
  description: 'Portfolio of a student in Electronic Physics and Informatics Technology.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi" className="scroll-smooth">
      <body className={inter.className}>
        <Header />
        <main className="pt-[64px]"> {/* Thêm padding top để bù lại cho Header fixed */}
            {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}