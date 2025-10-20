import { Inter, Poppins } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })
const poppins = Poppins({ 
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
})

export const metadata = {
  title: 'TaskFlow Dashboard',
  description: 'Collaborative task management dashboard',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link 
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined" 
          rel="stylesheet" 
        />
      </head>

      <body className={`${poppins.variable} font-poppins bg-slate-950 text-gray-300 min-h-screen`}>

        {/* 🔹 Page content goes here */}
        <main className="pt-[112px] px-6">
          {children}
        </main>


      </body>
    </html>
  )
}
