"use client";

type Props = {
  src: string;
  title: string;
};

export default function WallpaperCard({ src, title }: Props) {
  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <img
        src={src}
        alt={title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4 flex justify-between items-center">
        <h2 className="text-lg font-semibold">{title}</h2>
        <a
          href={src}
          download
          className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Download
        </a>
      </div>
    </div>
  );
}
