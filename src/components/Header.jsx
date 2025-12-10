import { Sparkles, Zap } from "lucide-react";

export default function Header() {
  return (
    <div className="text-center mb-8">
      <div className="inline-flex items-center gap-3 mb-4">
        <Sparkles className="text-pink-400 animate-pulse" size={40} />
        <h1 className="text-6xl font-black bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
          TaskFlow
        </h1>
        <Zap className="text-blue-400 animate-pulse" size={40} />
      </div>
      <p className="text-blue-200 text-lg font-medium">Your productivity powerhouse</p>
    </div>
  );
}