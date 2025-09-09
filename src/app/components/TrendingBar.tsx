// src/components/TrendingBar.tsx
export default function TrendingBar() {
  return (
    <div className="w-full bg-pink-600 text-white text-sm font-semibold flex items-center gap-2 px-4 py-2">
      <img
        src="https://images.1851dev.com/supplier-db/static/flame.svg"
        alt=""
        className="w-4 h-4 object-contain"
      />
      <span className="uppercase">Trending</span>
      <span className="font-normal truncate">
        Build Wealth and Shape the Future: Why Children’s Education Franchises Are a Top Choice
      </span>
    </div>
  );
}
