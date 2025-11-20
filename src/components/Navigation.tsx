import { Building2 } from "lucide-react";
import { Button } from "./ui/button";

interface NavigationProps {
  onSubmit: () => void;
}

export function Navigation({ onSubmit }: NavigationProps) {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <Building2 className="w-8 h-8" style={{ color: '#2AC9FF' }} />
            <span className="text-xl" style={{ color: '#1C2230', fontWeight: 600 }}>
              Specifai Building
            </span>
          </div>
          <Button 
            onClick={onSubmit}
            className="rounded-full px-6"
            style={{ 
              backgroundColor: '#2AC9FF',
              color: '#FFFFFF'
            }}
          >
            Aanvraag indienen
          </Button>
        </div>
      </div>
    </nav>
  );
}
