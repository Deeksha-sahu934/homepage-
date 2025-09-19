import { Search, Mic } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { useState } from "react";

export function SearchBox() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isListening, setIsListening] = useState(false);

  const handleVoiceSearch = () => {
    setIsListening(!isListening);
    // Voice search functionality would be implemented here
    // For now, just toggle the listening state
  };

  return (
    <div className="w-full max-w-2xl mx-auto relative">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
        <Input
          type="text"
          placeholder="Search for crop recommendations, farming tips, or diseases..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-12 pr-16 py-6 bg-white/95 backdrop-blur-sm border-2 border-green-200 focus:border-green-400 rounded-2xl shadow-lg"
        />
        <Button
          onClick={handleVoiceSearch}
          variant="ghost"
          size="sm"
          className={`absolute right-2 top-1/2 transform -translate-y-1/2 p-2 rounded-full hover:bg-green-100 ${
            isListening ? "bg-green-100 text-green-600" : "text-muted-foreground"
          }`}
        >
          <Mic className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}