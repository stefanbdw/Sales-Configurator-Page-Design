import { CheckCircle, Sparkles } from "lucide-react";

export function Slide08BasisComplete() {
  return (
    <div className="h-full flex flex-col justify-center px-8 py-12">
      <div className="max-w-3xl mx-auto w-full text-center">
        <div 
          className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8"
          style={{ backgroundColor: '#2AC9FF' }}
        >
          <CheckCircle className="w-16 h-16 text-white" />
        </div>

        <h2 className="text-4xl mb-6" style={{ color: '#1C2230', fontWeight: 600 }}>
          De basis is compleet!
        </h2>

        <p className="text-xl mb-8" style={{ color: '#333333' }}>
          De basis staat. Nu kun je kiezen hoe je verder wilt.
        </p>

        <div 
          className="p-8 rounded-2xl mb-8"
          style={{ backgroundColor: '#F5F7FA' }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-6 h-6" style={{ color: '#2AC9FF' }} />
            <h3 style={{ color: '#1C2230', fontWeight: 600 }}>
              Kies je vervolgstap
            </h3>
          </div>
          <p className="text-lg text-center mb-6" style={{ color: '#333333' }}>
            <strong>Optie 1:</strong> Gebruik je eigen BI-omgeving met ons <strong>end-point</strong>
          </p>
          <p className="text-lg text-center" style={{ color: '#333333' }}>
            <strong>Optie 2:</strong> Gebruik onze <strong>BI/AI-studio</strong> met governance out-of-the-box
          </p>
        </div>

        <div 
          className="p-6 rounded-2xl"
          style={{ backgroundColor: '#E8F5E9' }}
        >
          <p style={{ color: '#1C2230', fontWeight: 500 }}>
            👉 Klik op "Volgende" om verder te gaan met BI & AI configuratie
          </p>
        </div>
      </div>
    </div>
  );
}
