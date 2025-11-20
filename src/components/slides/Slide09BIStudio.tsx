import { BarChart3, Brain, Cloud } from "lucide-react";
import { Button } from "../ui/button";
import { Slider } from "../ui/slider";
import { useState } from "react";

interface Slide09BIStudioProps {
  hasAnalysts: boolean | null;
  onAnswerAnalysts: (answer: boolean) => void;
  biStudioUsers: number;
  onUsersChange: (users: number) => void;
  onAddBIStudio: () => void;
  biStudioAdded: boolean;
}

export function Slide09BIStudio({ 
  hasAnalysts, 
  onAnswerAnalysts, 
  biStudioUsers, 
  onUsersChange,
  onAddBIStudio,
  biStudioAdded 
}: Slide09BIStudioProps) {
  const [usesOwnBI, setUsesOwnBI] = useState<boolean | null>(null);

  return (
    <div className="h-full flex flex-col justify-center px-8 py-12 overflow-y-auto">
      <div className="max-w-3xl mx-auto w-full">
        <div className="flex items-start gap-4 mb-8">
          <div 
            className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: '#2AC9FF' }}
          >
            <BarChart3 className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-3xl mb-2" style={{ color: '#1C2230', fontWeight: 600 }}>
              BI/AI Keuzevraag
            </h2>
            <p style={{ color: '#333333' }}>
              Eigen BI of onze BI/AI-studio?
            </p>
          </div>
        </div>

        <div 
          className="p-8 rounded-2xl mb-6"
          style={{ backgroundColor: '#F5F7FA' }}
        >
          <p className="text-xl mb-6 text-center" style={{ color: '#1C2230', fontWeight: 500 }}>
            Gebruik je eigen BI of wil je onze BI/AI-studio gebruiken?
          </p>

          <div className="flex gap-4 justify-center mb-8">
            <Button
              onClick={() => setUsesOwnBI(true)}
              variant={usesOwnBI === true ? "default" : "outline"}
              size="lg"
              className="rounded-full px-12"
              style={usesOwnBI === true ? {
                backgroundColor: '#2AC9FF',
                color: '#FFFFFF'
              } : {}}
            >
              Eigen BI
            </Button>
            <Button
              onClick={() => setUsesOwnBI(false)}
              variant={usesOwnBI === false ? "default" : "outline"}
              size="lg"
              className="rounded-full px-12"
              style={usesOwnBI === false ? {
                backgroundColor: '#2AC9FF',
                color: '#FFFFFF'
              } : {}}
            >
              Onze BI/AI-studio
            </Button>
          </div>

          {usesOwnBI === true && (
            <div 
              className="p-6 rounded-2xl"
              style={{ backgroundColor: '#E8F5E9' }}
            >
              <div className="flex items-start gap-3 mb-4">
                <Cloud className="w-6 h-6 flex-shrink-0" style={{ color: '#2AC9FF' }} />
                <div>
                  <h4 className="mb-2" style={{ color: '#1C2230', fontWeight: 600 }}>
                    Eigen BI-omgeving
                  </h4>
                  <p style={{ color: '#333333' }}>
                    Wij leveren een <strong>end-point</strong> waarmee je onze data kunt gebruiken in je eigen BI-tool (bijv. Power BI, Tableau).
                  </p>
                </div>
              </div>
              <p className="text-sm" style={{ color: '#717182' }}>
                💡 Optionele normalisatie/maatwerk kan op regie-basis worden toegevoegd.
              </p>
            </div>
          )}

          {usesOwnBI === false && (
            <>
              <p className="text-xl mb-6 text-center" style={{ color: '#1C2230', fontWeight: 500 }}>
                Heb je analisten of Excel-experts in de organisatie?
              </p>

              <div className="flex gap-4 justify-center">
                <Button
                  onClick={() => onAnswerAnalysts(true)}
                  variant={hasAnalysts === true ? "default" : "outline"}
                  size="lg"
                  className="rounded-full px-12"
                  style={hasAnalysts === true ? {
                    backgroundColor: '#2AC9FF',
                    color: '#FFFFFF'
                  } : {}}
                >
                  Ja
                </Button>
                <Button
                  onClick={() => onAnswerAnalysts(false)}
                  variant={hasAnalysts === false ? "default" : "outline"}
                  size="lg"
                  className="rounded-full px-12"
                  style={hasAnalysts === false ? {
                    backgroundColor: '#2AC9FF',
                    color: '#FFFFFF'
                  } : {}}
                >
                  Nee
                </Button>
              </div>
            </>
          )}
        </div>

        {usesOwnBI === false && hasAnalysts === true && (
          <div 
            className="p-8 rounded-2xl"
            style={{ backgroundColor: '#E8F5E9' }}
          >
            <div className="flex items-center gap-3 mb-4">
              <Brain className="w-6 h-6" style={{ color: '#2AC9FF' }} />
              <h3 style={{ color: '#1C2230', fontWeight: 600 }}>
                Wij adviseren de BI/AI Studio
              </h3>
            </div>
            <p className="mb-6" style={{ color: '#333333' }}>
              Hiermee kunnen jouw analisten zelf dashboards en KPI's maken en via AI met data praten.
            </p>
            
            <div className="mb-6">
              <label className="block mb-3" style={{ color: '#1C2230' }}>
                Aantal gebruikers: <span style={{ fontWeight: 600 }}>{biStudioUsers}</span>
              </label>
              <Slider
                value={[biStudioUsers]}
                onValueChange={(value) => onUsersChange(value[0])}
                min={1}
                max={50}
                step={1}
                className="mb-2"
              />
              <p className="text-sm" style={{ color: '#717182' }}>
                €200 per gebruiker per maand = €{(biStudioUsers * 200).toLocaleString('nl-NL')} totaal
              </p>
            </div>

            <Button
              onClick={onAddBIStudio}
              size="lg"
              className="rounded-full w-full"
              style={{
                backgroundColor: '#2AC9FF',
                color: '#FFFFFF'
              }}
            >
              {biStudioAdded ? 'Gebruikers bijwerken' : 'Toevoegen aan configuratie'}
            </Button>

            <p className="text-sm mt-4 text-center" style={{ color: '#717182' }}>
              💡 Tip: Maandelijkse meetings met onze consultants leveren extra inzichten op
            </p>
          </div>
        )}

        {usesOwnBI === false && hasAnalysts === false && (
          <div 
            className="p-6 rounded-2xl"
            style={{ backgroundColor: '#FFF4E6', borderLeft: '4px solid #FF9800' }}
          >
            <p className="mb-2" style={{ color: '#1C2230', fontWeight: 600 }}>
              Geen analisten in huis?
            </p>
            <p style={{ color: '#333333' }}>
              Zie de volgende slide voor dashboard op maat opties
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
