import { Database, ArrowRight, BarChart3, Brain, Users, Settings, CheckCircle2, TrendingUp } from "lucide-react";

const steps = [
  { icon: Database, label: "Data ophalen" },
  { icon: ArrowRight, label: "API/Connector" },
  { icon: Database, label: "Datawarehouse" },
  { icon: Settings, label: "Normaliseren" },
  { icon: BarChart3, label: "Analyseren" },
  { icon: Brain, label: "AI/BI Studio" },
  { icon: Users, label: "Dashboards" },
  { icon: TrendingUp, label: "Inzichten" },
];

export function HeroSection() {
  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-12">
          <h1 
            className="text-4xl md:text-5xl mb-6"
            style={{ color: '#1C2230', fontWeight: 600 }}
          >
            De 8 stappen waarmee Specifai Building <br className="hidden md:block" />
            jouw bedrijf datadriven maakt
          </h1>
          <p className="text-lg" style={{ color: '#333333' }}>
            Van dataverzameling tot verkoopbare inzichten – alles in één platform
          </p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 md:gap-6">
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
                  <p className="text-sm text-center" style={{ color: '#333333' }}>
                    {step.label}
                  </p>
                </div>
              );
            })}
          </div>
          
          <div className="hidden lg:block absolute top-8 left-0 right-0 h-1 -z-10" style={{ backgroundColor: '#F5F7FA' }}>
            <div className="h-full w-[87.5%]" style={{ backgroundColor: '#2AC9FF' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
}
