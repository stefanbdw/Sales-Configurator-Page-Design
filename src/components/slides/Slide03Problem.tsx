import { Database, Mail, FileSpreadsheet, Users, ShoppingCart, Briefcase, ArrowRight } from "lucide-react";

export function Slide03Problem() {
  const systems = [
    { icon: Users, label: "CRM", color: "#FF6B6B" },
    { icon: Briefcase, label: "ERP", color: "#4ECDC4" },
    { icon: Mail, label: "Email", color: "#95E1D3" },
    { icon: FileSpreadsheet, label: "Excel", color: "#F38181" },
    { icon: ShoppingCart, label: "E-commerce", color: "#AA96DA" },
    { icon: Database, label: "Legacy DB", color: "#FCBAD3" },
  ];

  return (
    <div className="h-full flex flex-col justify-center px-8 py-12">
      <div className="max-w-5xl mx-auto w-full">
        <h2 
          className="text-3xl md:text-4xl mb-12 text-center"
          style={{ color: '#1C2230', fontWeight: 600 }}
        >
          Van versnipperde data naar één centrale bron
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="mb-6 text-center" style={{ color: '#1C2230' }}>
              Veel organisaties hebben data verspreid
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {systems.map((system, index) => {
                const Icon = system.icon;
                return (
                  <div 
                    key={index}
                    className="p-6 rounded-2xl flex flex-col items-center justify-center gap-2"
                    style={{ backgroundColor: '#F5F7FA' }}
                  >
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: system.color }}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-sm" style={{ color: '#333333' }}>{system.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-center" style={{ color: '#1C2230' }}>
              Specifai: één centraal platform
            </h3>
            <div 
              className="p-8 rounded-2xl text-center"
              style={{ backgroundColor: '#2AC9FF' }}
            >
              <Database className="w-16 h-16 text-white mx-auto mb-4" />
              <h4 className="text-white mb-4">Specifai Building Datawarehouse</h4>
              <div className="grid grid-cols-2 gap-2 mb-4">
                {systems.map((system, index) => (
                  <div 
                    key={index}
                    className="text-xs py-2 px-3 rounded-lg bg-white/20 text-white"
                  >
                    {system.label}
                  </div>
                ))}
              </div>
              <p className="text-sm text-white/90">
                Alle data geïntegreerd, geanalyseerd en beheerd
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div 
            className="p-6 rounded-2xl border-l-4"
            style={{ backgroundColor: '#F5F7FA', borderColor: '#2AC9FF' }}
          >
            <h4 className="mb-2" style={{ color: '#1C2230', fontWeight: 600 }}>
              ✓ Eén centrale bron
            </h4>
            <p className="text-sm" style={{ color: '#333333' }}>
              Minder reconciliatie, minder fouten
            </p>
          </div>

          <div 
            className="p-6 rounded-2xl border-l-4"
            style={{ backgroundColor: '#F5F7FA', borderColor: '#2AC9FF' }}
          >
            <h4 className="mb-2" style={{ color: '#1C2230', fontWeight: 600 }}>
              ✓ Snellere time-to-insight
            </h4>
            <p className="text-sm" style={{ color: '#333333' }}>
              Standaards + uitbreidbaar met maatwerk
            </p>
          </div>

          <div 
            className="p-6 rounded-2xl border-l-4"
            style={{ backgroundColor: '#F5F7FA', borderColor: '#2AC9FF' }}
          >
            <h4 className="mb-2" style={{ color: '#1C2230', fontWeight: 600 }}>
              ✓ Schaalbaar
            </h4>
            <p className="text-sm" style={{ color: '#333333' }}>
              Groei in gebruikers, bronnen en rekenkracht
            </p>
          </div>

          <div 
            className="p-6 rounded-2xl border-l-4"
            style={{ backgroundColor: '#F5F7FA', borderColor: '#2AC9FF' }}
          >
            <h4 className="mb-2" style={{ color: '#1C2230', fontWeight: 600 }}>
              ✓ Beveiligd en beheersbaar
            </h4>
            <p className="text-sm" style={{ color: '#333333' }}>
              Rechten, rollen en audit
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
