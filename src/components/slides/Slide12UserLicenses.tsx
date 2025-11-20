import { Users } from "lucide-react";
import { Slider } from "../ui/slider";
import { Button } from "../ui/button";

interface Slide12UserLicensesProps {
  userCount: number;
  onUserCountChange: (count: number) => void;
  onAddLicenses: () => void;
  licensesAdded: boolean;
}

export function Slide12UserLicenses({ 
  userCount, 
  onUserCountChange, 
  onAddLicenses,
  licensesAdded 
}: Slide12UserLicensesProps) {
  return (
    <div className="h-full flex flex-col justify-center px-8 py-12">
      <div className="max-w-3xl mx-auto w-full">
        <div className="flex items-start gap-4 mb-8">
          <div 
            className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: '#2AC9FF' }}
          >
            <Users className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-3xl mb-2" style={{ color: '#1C2230', fontWeight: 600 }}>
              Gebruikerslicenties
            </h2>
            <p style={{ color: '#333333' }}>
              Specifai gebruikersomgeving
            </p>
          </div>
        </div>

        <div 
          className="p-8 rounded-2xl mb-6"
          style={{ backgroundColor: '#F5F7FA' }}
        >
          <p className="text-lg mb-8 text-center" style={{ color: '#1C2230', fontWeight: 500 }}>
            Elke gebruiker in de omgeving kost €25 per maand
          </p>

          <div className="mb-8">
            <label className="block mb-4 text-center text-xl" style={{ color: '#1C2230' }}>
              Aantal gebruikers: <span style={{ fontWeight: 600, color: '#2AC9FF' }}>{userCount}</span>
            </label>
            <Slider
              value={[userCount]}
              onValueChange={(value) => onUserCountChange(value[0])}
              min={1}
              max={100}
              step={1}
              className="mb-4"
            />
          </div>

          <div 
            className="p-6 rounded-2xl mb-6 text-center"
            style={{ backgroundColor: '#2AC9FF' }}
          >
            <p className="text-white mb-2">Totale maandelijkse kosten gebruikers:</p>
            <p className="text-4xl text-white">
              €{(userCount * 25).toLocaleString('nl-NL')}
            </p>
            <p className="text-white/80 text-sm mt-2">
              {userCount} gebruiker{userCount > 1 ? 's' : ''} × €25
            </p>
          </div>

          <Button
            onClick={onAddLicenses}
            size="lg"
            className="rounded-full w-full"
            style={{
              backgroundColor: '#1C2230',
              color: '#FFFFFF'
            }}
          >
            {licensesAdded ? 'Aantal gebruikers bijwerken' : 'Toevoegen aan configuratie'}
          </Button>
        </div>

        <div 
          className="p-6 rounded-2xl"
          style={{ backgroundColor: '#E8F5E9' }}
        >
          <p style={{ color: '#1C2230' }}>
            💡 <strong>Tip:</strong> Je kunt het aantal gebruikers later altijd aanpassen via je beheeraccount of support.
          </p>
        </div>
      </div>
    </div>
  );
}
