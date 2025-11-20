import { Server, Database, Users, Settings, Cloud, Zap } from "lucide-react";
import { Button } from "../ui/button";

interface Slide07DatawarehouseProps {
  isAdded: boolean;
  onAdd: () => void;
}

export function Slide07Datawarehouse({ isAdded, onAdd }: Slide07DatawarehouseProps) {
  return (
    <div className="h-full flex flex-col justify-center px-8 py-12 overflow-y-auto">
      <div className="max-w-4xl mx-auto w-full">
        <div className="flex items-start gap-4 mb-8">
          <div 
            className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: '#2AC9FF' }}
          >
            <Server className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-3xl mb-2" style={{ color: '#1C2230', fontWeight: 600 }}>
              Platform Hosting License
            </h2>
            <p style={{ color: '#333333' }}>
              De basis om data op te slaan en het platform te gebruiken
            </p>
          </div>
        </div>

        <div 
          className="p-8 rounded-2xl mb-6"
          style={{ backgroundColor: '#F5F7FA' }}
        >
          <h3 className="mb-6 text-center" style={{ color: '#1C2230', fontWeight: 600 }}>
            Wat is inbegrepen in de Platform Hosting License?
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div 
              className="p-6 rounded-xl flex items-start gap-3"
              style={{ backgroundColor: '#FFFFFF' }}
            >
              <Database className="w-6 h-6 flex-shrink-0" style={{ color: '#2AC9FF' }} />
              <div>
                <h4 className="mb-1" style={{ color: '#1C2230', fontWeight: 600 }}>
                  Data warehousing
                </h4>
                <p className="text-sm" style={{ color: '#717182' }}>
                  Opslag tot 1 TB inbegrepen
                </p>
              </div>
            </div>

            <div 
              className="p-6 rounded-xl flex items-start gap-3"
              style={{ backgroundColor: '#FFFFFF' }}
            >
              <Settings className="w-6 h-6 flex-shrink-0" style={{ color: '#2AC9FF' }} />
              <div>
                <h4 className="mb-1" style={{ color: '#1C2230', fontWeight: 600 }}>
                  Theme builder
                </h4>
                <p className="text-sm" style={{ color: '#717182' }}>
                  Pas je omgeving aan
                </p>
              </div>
            </div>

            <div 
              className="p-6 rounded-xl flex items-start gap-3"
              style={{ backgroundColor: '#FFFFFF' }}
            >
              <Users className="w-6 h-6 flex-shrink-0" style={{ color: '#2AC9FF' }} />
              <div>
                <h4 className="mb-1" style={{ color: '#1C2230', fontWeight: 600 }}>
                  User management
                </h4>
                <p className="text-sm" style={{ color: '#717182' }}>
                  Beheer gebruikers en rechten
                </p>
              </div>
            </div>

            <div 
              className="p-6 rounded-xl flex items-start gap-3"
              style={{ backgroundColor: '#FFFFFF' }}
            >
              <Users className="w-6 h-6 flex-shrink-0" style={{ color: '#2AC9FF' }} />
              <div>
                <h4 className="mb-1" style={{ color: '#1C2230', fontWeight: 600 }}>
                  Beheeraccounts
                </h4>
                <p className="text-sm" style={{ color: '#717182' }}>
                  Inbegrepen in basistarief
                </p>
              </div>
            </div>

            <div 
              className="p-6 rounded-xl flex items-start gap-3"
              style={{ backgroundColor: '#FFFFFF' }}
            >
              <Zap className="w-6 h-6 flex-shrink-0" style={{ color: '#2AC9FF' }} />
              <div>
                <h4 className="mb-1" style={{ color: '#1C2230', fontWeight: 600 }}>
                  Datapijplijnen
                </h4>
                <p className="text-sm" style={{ color: '#717182' }}>
                  Geautomatiseerde data flows
                </p>
              </div>
            </div>

            <div 
              className="p-6 rounded-xl flex items-start gap-3"
              style={{ backgroundColor: '#FFFFFF' }}
            >
              <Cloud className="w-6 h-6 flex-shrink-0" style={{ color: '#2AC9FF' }} />
              <div>
                <h4 className="mb-1" style={{ color: '#1C2230', fontWeight: 600 }}>
                  API end-point
                </h4>
                <p className="text-sm" style={{ color: '#717182' }}>
                  Voor eigen BI-koppelingen
                </p>
              </div>
            </div>
          </div>

          <div 
            className="p-6 rounded-2xl mb-6 text-center"
            style={{ backgroundColor: '#2AC9FF' }}
          >
            <p className="text-white mb-2">Maandtarief Platform Hosting License:</p>
            <p className="text-5xl text-white mb-2">
              €350
            </p>
            <p className="text-white/80 text-sm">
              per maand (basistarief)
            </p>
          </div>

          <div 
            className="p-4 rounded-xl mb-6"
            style={{ backgroundColor: '#E8F5E9' }}
          >
            <p className="text-sm" style={{ color: '#1C2230' }}>
              💡 <strong>Opmerking:</strong> Opslag/rekenkracht tiers kunnen als upsell worden aangeboden (bijv. tot 1 TB, 1-5 TB, {'>'} 5 TB)
            </p>
          </div>

          <Button
            onClick={onAdd}
            disabled={isAdded}
            size="lg"
            className="rounded-full w-full"
            style={{
              backgroundColor: isAdded ? '#E0E0E0' : '#2AC9FF',
              color: '#FFFFFF'
            }}
          >
            {isAdded ? '✓ Toegevoegd aan configuratie' : 'Toevoegen aan configuratie'}
          </Button>
        </div>

        <div 
          className="p-6 rounded-2xl"
          style={{ backgroundColor: '#FFF4E6', borderLeft: '4px solid #FF9800' }}
        >
          <p style={{ color: '#1C2230' }}>
            <strong>Let op:</strong> Dit is de basis-licentie die nodig is om het platform te gebruiken. Zonder deze licentie kunnen de andere diensten niet functioneren.
          </p>
        </div>
      </div>
    </div>
  );
}
