import { Search, AlertCircle } from "lucide-react";
import { Button } from "../ui/button";
import { InvoiceItem } from "../InvoicePanel";
import { useState } from "react";

interface Slide04DataMappingProps {
  hasDataMapping: boolean | null;
  onAnswer: (answer: boolean) => void;
  onAddItem: (item: InvoiceItem) => void;
  onRemoveItem: (id: string) => void;
}

export function Slide04DataMapping({ hasDataMapping, onAnswer, onAddItem, onRemoveItem }: Slide04DataMappingProps) {
  const [hasOwnBI, setHasOwnBI] = useState<boolean | null>(null);
  const [wantsEndpoint, setWantsEndpoint] = useState<boolean | null>(null);
  const [hasAnalysts, setHasAnalysts] = useState<boolean | null>(null);

  const handleAnswer = (answer: boolean) => {
    onAnswer(answer);
    if (!answer) {
      onAddItem({
        id: 'assessment-data-discovery',
        name: 'Assessment & Data Discovery',
        oneTime: 1500,
        monthly: 0,
      });
    } else {
      onRemoveItem('assessment-data-discovery');
    }
  };

  return (
    <div className="h-full flex flex-col justify-center px-8 py-12 overflow-y-auto">
      <div className="max-w-3xl mx-auto w-full">
        <div className="flex items-start gap-4 mb-8">
          <div 
            className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: '#2AC9FF' }}
          >
            <Search className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-3xl mb-2" style={{ color: '#1C2230', fontWeight: 600 }}>
              Assessment & Data Discovery
            </h2>
            <p style={{ color: '#333333' }}>
              Start van de data-reis
            </p>
          </div>
        </div>

        <div 
          className="p-8 rounded-2xl mb-6"
          style={{ backgroundColor: '#F5F7FA' }}
        >
          <p className="text-xl mb-6 text-center" style={{ color: '#1C2230', fontWeight: 500 }}>
            Heb je al in kaart welke systemen kern zijn en waar de belangrijkste data staat?
          </p>

          <div className="flex gap-4 justify-center mb-8">
            <Button
              onClick={() => handleAnswer(true)}
              variant={hasDataMapping === true ? "default" : "outline"}
              size="lg"
              className="rounded-full px-12"
              style={hasDataMapping === true ? {
                backgroundColor: '#2AC9FF',
                color: '#FFFFFF'
              } : {}}
            >
              Ja
            </Button>
            <Button
              onClick={() => handleAnswer(false)}
              variant={hasDataMapping === false ? "default" : "outline"}
              size="lg"
              className="rounded-full px-12"
              style={hasDataMapping === false ? {
                backgroundColor: '#2AC9FF',
                color: '#FFFFFF'
              } : {}}
            >
              Nee
            </Button>
          </div>

          {hasDataMapping === false && (
            <div 
              className="p-6 rounded-2xl flex items-start gap-4 mb-6"
              style={{ backgroundColor: '#FFF4E6', borderLeft: '4px solid #FF9800' }}
            >
              <AlertCircle className="w-6 h-6 flex-shrink-0" style={{ color: '#FF9800' }} />
              <div>
                <p className="mb-2" style={{ color: '#1C2230', fontWeight: 600 }}>
                  Wij adviseren Assessment & Data Discovery
                </p>
                <p style={{ color: '#333333' }}>
                  Voor inzicht in je datalandschap en identificatie van de belangrijkste databronnen.
                </p>
                <p className="mt-3" style={{ color: '#1C2230', fontWeight: 500 }}>
                  Prijsindicatie: €1.500 eenmalig (richtprijs)
                </p>
              </div>
            </div>
          )}
        </div>

        <div 
          className="p-6 rounded-2xl mb-4"
          style={{ backgroundColor: '#E8F5E9' }}
        >
          <h3 className="mb-4" style={{ color: '#1C2230', fontWeight: 600 }}>
            Extra intake-vragen (ter voorbereiding):
          </h3>

          <div className="space-y-4">
            <div>
              <p className="mb-2" style={{ color: '#1C2230' }}>
                Heb je een eigen (Power)BI-omgeving?
              </p>
              <div className="flex gap-3">
                <Button
                  onClick={() => setHasOwnBI(true)}
                  variant={hasOwnBI === true ? "default" : "outline"}
                  size="sm"
                  className="rounded-full"
                  style={hasOwnBI === true ? { backgroundColor: '#2AC9FF', color: '#FFFFFF' } : {}}
                >
                  Ja
                </Button>
                <Button
                  onClick={() => setHasOwnBI(false)}
                  variant={hasOwnBI === false ? "default" : "outline"}
                  size="sm"
                  className="rounded-full"
                  style={hasOwnBI === false ? { backgroundColor: '#2AC9FF', color: '#FFFFFF' } : {}}
                >
                  Nee
                </Button>
              </div>
            </div>

            <div>
              <p className="mb-2" style={{ color: '#1C2230' }}>
                Wil je alleen een API/end-point van ons, of gebruikmaken van onze BI-omgeving?
              </p>
              <div className="flex gap-3">
                <Button
                  onClick={() => setWantsEndpoint(true)}
                  variant={wantsEndpoint === true ? "default" : "outline"}
                  size="sm"
                  className="rounded-full"
                  style={wantsEndpoint === true ? { backgroundColor: '#2AC9FF', color: '#FFFFFF' } : {}}
                >
                  Alleen API/end-point
                </Button>
                <Button
                  onClick={() => setWantsEndpoint(false)}
                  variant={wantsEndpoint === false ? "default" : "outline"}
                  size="sm"
                  className="rounded-full"
                  style={wantsEndpoint === false ? { backgroundColor: '#2AC9FF', color: '#FFFFFF' } : {}}
                >
                  Onze BI-omgeving
                </Button>
              </div>
            </div>

            <div>
              <p className="mb-2" style={{ color: '#1C2230' }}>
                Heb je eigen analisten?
              </p>
              <div className="flex gap-3">
                <Button
                  onClick={() => setHasAnalysts(true)}
                  variant={hasAnalysts === true ? "default" : "outline"}
                  size="sm"
                  className="rounded-full"
                  style={hasAnalysts === true ? { backgroundColor: '#2AC9FF', color: '#FFFFFF' } : {}}
                >
                  Ja
                </Button>
                <Button
                  onClick={() => setHasAnalysts(false)}
                  variant={hasAnalysts === false ? "default" : "outline"}
                  size="sm"
                  className="rounded-full"
                  style={hasAnalysts === false ? { backgroundColor: '#2AC9FF', color: '#FFFFFF' } : {}}
                >
                  Nee
                </Button>
              </div>
            </div>
          </div>

          <p className="text-sm mt-4" style={{ color: '#717182' }}>
            💡 Deze antwoorden helpen ons de juiste configuratie te adviseren
          </p>
        </div>
      </div>
    </div>
  );
}
