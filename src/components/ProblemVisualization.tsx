import { ArrowRight, Database, Mail, FileSpreadsheet, Users, ShoppingCart, Briefcase } from "lucide-react";
import { Button } from "./ui/button";

interface ProblemVisualizationProps {
  onStartConfig: () => void;
}

export function ProblemVisualization({ onStartConfig }: ProblemVisualizationProps) {
  const systems = [
    { icon: Users, label: "CRM", color: "#FF6B6B" },
    { icon: Briefcase, label: "ERP", color: "#4ECDC4" },
    { icon: Mail, label: "Email", color: "#95E1D3" },
    { icon: FileSpreadsheet, label: "Excel", color: "#F38181" },
    { icon: ShoppingCart, label: "E-commerce", color: "#AA96DA" },
    { icon: Database, label: "Legacy DB", color: "#FCBAD3" },
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-[1400px] mx-auto">
        <h2 className="text-center mb-12" style={{ color: '#1C2230', fontWeight: 600 }}>
          Van versnipperde data naar één centrale bron
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
          <div>
            <h3 className="mb-6" style={{ color: '#1C2230' }}>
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

          <div className="flex items-center justify-center">
            <ArrowRight className="hidden lg:block w-16 h-16 mx-8" style={{ color: '#2AC9FF' }} />
          </div>

          <div className="lg:col-start-2">
            <h3 className="mb-6" style={{ color: '#1C2230' }}>
              Specifai-oplossing: één centraal platform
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
                Alle data geïntegreerd, geanalyseerd en beheerd op één plek
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="mb-6 text-lg" style={{ color: '#333333' }}>
            Met Specifai Building centraliseer je alles, analyseer je sneller en beheer je alles op één plek
          </p>
          <Button 
            onClick={onStartConfig}
            size="lg"
            className="rounded-full px-8"
            style={{ 
              backgroundColor: '#2AC9FF',
              color: '#FFFFFF'
            }}
          >
            Start je configuratie
          </Button>
        </div>
      </div>
    </section>
  );
}
