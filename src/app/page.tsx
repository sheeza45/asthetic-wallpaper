import WallpaperGrid from "../components/WallpaperGrid";

export default function HomePage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Wallpaper Downloader
      </h1>
      <WallpaperGrid />
    </main>
  );
}
