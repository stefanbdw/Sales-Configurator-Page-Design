import { HeadphonesIcon, Lightbulb } from "lucide-react";
import { Slider } from "../ui/slider";
import { Button } from "../ui/button";

interface Slide13ConsultancyProps {
  consultancyHours: number;
  onHoursChange: (hours: number) => void;
  onAddConsultancy: () => void;
  consultancyAdded: boolean;
}

export function Slide13Consultancy({ 
  consultancyHours, 
  onHoursChange, 
  onAddConsultancy,
  consultancyAdded 
}: Slide13ConsultancyProps) {
  const monthlyCost = consultancyHours * 135;

  return (
    <div className="h-full flex flex-col justify-center px-8 py-12">
      <div className="max-w-3xl mx-auto w-full">
        <div className="flex items-start gap-4 mb-8">
          <div 
            className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: '#2AC9FF' }}
          >
            <HeadphonesIcon className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-3xl mb-2" style={{ color: '#1C2230', fontWeight: 600 }}>
              Data Consultancy & begeleiding
            </h2>
            <p style={{ color: '#333333' }}>
              Van inzicht naar actie: advies en begeleiding
            </p>
          </div>
        </div>

        <div 
          className="p-8 rounded-2xl mb-6"
          style={{ backgroundColor: '#F5F7FA' }}
        >
          <h3 className="mb-4" style={{ color: '#1C2230', fontWeight: 600 }}>
            We interpreteren trends, achterhalen oorzaken en vertalen inzicht naar concrete acties
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="flex items-start gap-3">
              <Lightbulb className="w-5 h-5 flex-shrink-0 mt-1" style={{ color: '#2AC9FF' }} />
              <div>
                <h4 style={{ color: '#1C2230', fontWeight: 500 }}>Trends interpreteren</h4>
                <p className="text-sm" style={{ color: '#717182' }}>Wat zeggen de cijfers écht?</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Lightbulb className="w-5 h-5 flex-shrink-0 mt-1" style={{ color: '#2AC9FF' }} />
              <div>
                <h4 style={{ color: '#1C2230', fontWeight: 500 }}>Oorzaken achterhalen</h4>
                <p className="text-sm" style={{ color: '#717182' }}>Waarom gebeurt wat gebeurt?</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Lightbulb className="w-5 h-5 flex-shrink-0 mt-1" style={{ color: '#2AC9FF' }} />
              <div>
                <h4 style={{ color: '#1C2230', fontWeight: 500 }}>Concrete acties</h4>
                <p className="text-sm" style={{ color: '#717182' }}>Van inzicht naar resultaat</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Lightbulb className="w-5 h-5 flex-shrink-0 mt-1" style={{ color: '#2AC9FF' }} />
              <div>
                <h4 style={{ color: '#1C2230', fontWeight: 500 }}>Begeleiding</h4>
                <p className="text-sm" style={{ color: '#717182' }}>Eenmalig of maandelijks abonnement</p>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <label className="block mb-4 text-center" style={{ color: '#1C2230' }}>
              Aantal uren per maand: <span style={{ fontWeight: 600, color: '#2AC9FF' }}>{consultancyHours}</span>
            </label>
            <Slider
              value={[consultancyHours]}
              onValueChange={(value) => onHoursChange(value[0])}
              min={10}
              max={100}
              step={10}
              className="mb-4"
            />
            <p className="text-sm text-center" style={{ color: '#717182' }}>
              Tarief: €135 per uur
            </p>
          </div>

          <div 
            className="p-6 rounded-2xl mb-6 text-center"
            style={{ backgroundColor: '#2AC9FF' }}
          >
            <p className="text-white mb-2">Totale maandelijkse consultancy:</p>
            <p className="text-4xl text-white">
              €{monthlyCost.toLocaleString('nl-NL')}
            </p>
            <p className="text-white/80 text-sm mt-2">
              {consultancyHours} uur × €135
            </p>
          </div>

          <Button
            onClick={onAddConsultancy}
            size="lg"
            className="rounded-full w-full"
            style={{
              backgroundColor: '#1C2230',
              color: '#FFFFFF'
            }}
          >
            {consultancyAdded ? 'Uren bijwerken' : 'Toevoegen aan configuratie'}
          </Button>
        </div>

        <div 
          className="p-6 rounded-2xl"
          style={{ backgroundColor: '#FFF4E6', borderLeft: '4px solid #FF9800' }}
        >
          <p style={{ color: '#1C2230' }}>
            <strong>Aanbeveling:</strong> Start met minimaal 10 uur per maand voor optimale resultaten
          </p>
        </div>
      </div>
    </div>
  );
}
