import WallpaperCard from "./WallpaperCard";

const wallpapers = [
  { id: 1, src: "/sample-wallpaper.jpg", title: "Sample Wallpaper" },
  { id: 2, src: "https://picsum.photos/id/1018/600/400", title: "Nature" },
  { id: 3, src: "https://picsum.photos/id/1025/600/400", title: "Dog" },
  { id: 4, src: "https://picsum.photos/id/1035/600/400", title: "Mountains" },
];

export default function WallpaperGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {wallpapers.map((wallpaper) => (
        <WallpaperCard
          key={wallpaper.id}
          src={wallpaper.src}
          title={wallpaper.title}
        />
      ))}
    </div>
  );
}
