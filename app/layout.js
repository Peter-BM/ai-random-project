import './globals.css'

export const metadata = { title: 'Work in progress' }
export const viewport = { themeColor: '#f4f1ff' }

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
