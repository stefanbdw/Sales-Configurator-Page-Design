import { Search, Database, Warehouse, Zap, BarChart3, Eye, Users, Settings, TrendingUp } from "lucide-react";

const steps = [
  { icon: Search, label: "Assessment & Data Discovery" },
  { icon: Database, label: "Data ophalen" },
  { icon: Warehouse, label: "Datawarehouse" },
  { icon: Zap, label: "Normalisatie" },
  { icon: BarChart3, label: "BI/AI-studio" },
  { icon: Eye, label: "Dashboards & Inzichten" },
  { icon: Users, label: "Data Consultancy Dienstverlening" },
  { icon: Settings, label: "Beheer" },
  { icon: TrendingUp, label: "Optimalisatie" },
];

export function Slide01Intro() {
  return (
    <div className="h-full flex flex-col justify-center px-8 py-12">
      <div className="max-w-6xl mx-auto w-full">
        <h1 
          className="text-4xl md:text-5xl mb-6 text-center"
          style={{ color: '#1C2230', fontWeight: 600 }}
        >
          De data-reis waarmee Specifai Building <br />
          jouw organisatie datagedreven maakt
        </h1>
        <p className="text-lg text-center mb-12" style={{ color: '#333333' }}>
          Van ruwe data naar waardevolle beslissingen in één platform
        </p>

        <div className="relative mb-8">
          <div className="grid grid-cols-3 md:grid-cols-9 gap-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="flex flex-col items-center">
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-3 relative"
                    style={{ backgroundColor: '#2AC9FF' }}
                  >
                    <Icon className="w-8 h-8 text-white" />
                    <div 
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs"
                      style={{ 
                        backgroundColor: '#1C2230',
                        color: '#FFFFFF',
                        fontWeight: 600
                      }}
                    >
                      {index + 1}
                    </div>
                  </div>
                  <p className="text-xs text-center" style={{ color: '#333333' }}>
                    {step.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
