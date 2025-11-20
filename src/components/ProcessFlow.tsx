import { ArrowRight, Download, Database, Zap } from "lucide-react";

export function ProcessFlow() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#F5F7FA' }}>
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm">
            <div 
              className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
              style={{ backgroundColor: '#2AC9FF' }}
            >
              <Download className="w-6 h-6 text-white" />
            </div>
            <h3 className="mb-2" style={{ color: '#1C2230' }}>
              1. Data ophalen
            </h3>
            <p style={{ color: '#333333' }}>
              Verbind je systemen via API's en connectoren
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm relative">
            <div 
              className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
              style={{ backgroundColor: '#2AC9FF' }}
            >
              <Database className="w-6 h-6 text-white" />
            </div>
            <h3 className="mb-2" style={{ color: '#1C2230' }}>
              2. Opslaan in datawarehouse
            </h3>
            <p style={{ color: '#333333' }}>
              Centraliseer alle data op één plek
            </p>
            <ArrowRight 
              className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6"
              style={{ color: '#2AC9FF' }}
            />
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm relative">
            <div 
              className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
              style={{ backgroundColor: '#2AC9FF' }}
            >
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h3 className="mb-2" style={{ color: '#1C2230' }}>
              3. Normaliseren & klaarzetten
            </h3>
            <p style={{ color: '#333333' }}>
              Maak data bruikbaar voor analyse
            </p>
            <ArrowRight 
              className="hidden md:block absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6"
              style={{ color: '#2AC9FF' }}
            />
          </div>
        </div>

        <div 
          className="bg-white p-8 rounded-2xl border-2 text-center"
          style={{ borderColor: '#2AC9FF' }}
        >
          <p className="text-lg" style={{ color: '#1C2230', fontWeight: 600 }}>
            Deze drie stappen vormen de fundering van elk datagedreven bedrijf
          </p>
        </div>
      </div>
    </section>
  );
}
