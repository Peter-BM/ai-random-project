import './globals.css'

export const metadata = { title: 'Para Cauani, com amor' }
export const viewport = { themeColor: '#f8ccda' }

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
