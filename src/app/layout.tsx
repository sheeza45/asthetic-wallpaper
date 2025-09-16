export const metadata = {
  title: "Wallpaper Downloader",
  description: "Download beautiful wallpapers easily",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
