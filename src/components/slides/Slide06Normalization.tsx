import { Zap, Plus } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useState } from "react";

interface Slide06NormalizationProps {
  customHours?: number;
  onCustomHoursChange?: (hours: number) => void;
  onAddNormalization?: () => void;
  normalizationAdded?: boolean;
}

export function Slide06Normalization({ 
  customHours = 0,
  onCustomHoursChange,
  onAddNormalization,
  normalizationAdded = false
}: Slide06NormalizationProps) {
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [hours, setHours] = useState("");

  const handleAddCustom = () => {
    if (hours && onCustomHoursChange && onAddNormalization) {
      onCustomHoursChange(parseFloat(hours));
      onAddNormalization();
      setShowCustomForm(false);
    }
  };

  const hourlyRate = 135;
  const totalCost = customHours * hourlyRate;

  return (
    <div className="h-full flex flex-col justify-center px-8 py-12 overflow-y-auto">
      <div className="max-w-3xl mx-auto w-full">
        <div className="flex items-start gap-4 mb-8">
          <div 
            className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: '#2AC9FF' }}
          >
            <Zap className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-3xl mb-2" style={{ color: '#1C2230', fontWeight: 600 }}>
              Data Normalisatie
            </h2>
          </div>
        </div>

        <div 
          className="p-8 rounded-2xl mb-6"
          style={{ backgroundColor: '#F5F7FA' }}
        >
          <p className="text-lg mb-4" style={{ color: '#1C2230', fontWeight: 500 }}>
            Standaardtabellen zijn inbegrepen
          </p>
          <p className="mb-4" style={{ color: '#333333' }}>
            De meeste databronnen hebben gestandaardiseerde structuren die direct werken met onze normalisatie-tabellen.
          </p>
          <p style={{ color: '#717182' }}>
            <strong>End-point optie:</strong> Wil je een eigen BI-omgeving gebruiken? We kunnen ook een end-point leveren voor specifieke datavormen.
          </p>
        </div>

        <div 
          className="p-6 rounded-2xl border-2 mb-6"
          style={{ borderColor: '#FF9800', backgroundColor: '#FFF4E6' }}
        >
          <p className="mb-2" style={{ color: '#1C2230', fontWeight: 600 }}>
            Afwijkende datavormen of custom data stromen
          </p>
          <p className="mb-4" style={{ color: '#333333' }}>
            Heb je complexe of afwijkende datastructuren die normalisatie vereisen? Dan werken we op <strong>consultancy/regie-basis</strong>.
          </p>
          <p className="text-sm mb-4" style={{ color: '#717182' }}>
            💡 Dit wordt in de Assessment & Data Discovery fase gescoped, zodat je een duidelijk beeld hebt van de kosten.
          </p>

          {customHours > 0 && normalizationAdded ? (
            <div 
              className="p-4 rounded-xl mb-4"
              style={{ backgroundColor: '#FFFFFF' }}
            >
              <div className="flex justify-between items-center mb-2">
                <span style={{ color: '#1C2230', fontWeight: 500 }}>
                  Custom normalisatie uren
                </span>
                <span style={{ color: '#2AC9FF', fontWeight: 600 }}>
                  {customHours} uur
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm" style={{ color: '#717182' }}>
                  Eenmalige kosten
                </span>
                <span style={{ color: '#1C2230', fontWeight: 600 }}>
                  €{totalCost.toLocaleString('nl-NL')}
                </span>
              </div>
            </div>
          ) : null}

          {showCustomForm ? (
            <div className="space-y-3">
              <div>
                <label className="block text-sm mb-2" style={{ color: '#1C2230' }}>
                  Aantal uren voor custom normalisatie
                </label>
                <Input
                  type="number"
                  placeholder="Aantal uren"
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                  min="1"
                  step="1"
                />
                <p className="text-xs mt-1" style={{ color: '#717182' }}>
                  Tarief: €{hourlyRate}/uur
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={handleAddCustom}
                  size="sm"
                  className="flex-1 rounded-xl"
                  style={{ backgroundColor: '#2AC9FF', color: '#FFFFFF' }}
                  disabled={!hours || parseFloat(hours) <= 0}
                >
                  Toevoegen
                </Button>
                <Button
                  onClick={() => {
                    setShowCustomForm(false);
                    setHours("");
                  }}
                  size="sm"
                  variant="outline"
                  className="rounded-xl"
                >
                  Annuleren
                </Button>
              </div>
            </div>
          ) : (
            <Button
              onClick={() => setShowCustomForm(true)}
              size="sm"
              variant="outline"
              className="w-full rounded-xl"
            >
              <Plus className="w-4 h-4 mr-2" />
              Custom normalisatie uren toevoegen
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
