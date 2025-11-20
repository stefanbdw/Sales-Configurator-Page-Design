import { Search, Download, Database, Settings, BarChart3, LineChart, FileText, TrendingUp, MessageSquare, Zap, Maximize, Shield, CheckCircle, X, ArrowRight } from "lucide-react";
import { Button } from "../ui/button";

export function Slide02ProductProcess() {
  const flowSteps = [
    {
      title: "Assessment & Data Discovery",
      description: "doelen, bronnen, datakwaliteit, risico's",
      icon: Search,
      gradient: "linear-gradient(135deg, #7FDBCA 0%, #A8D5BA 100%)" // mint
    },
    {
      title: "Connect & Ingest",
      description: "150+ bronnen, veilige inname",
      icon: Download,
      gradient: "linear-gradient(135deg, #A8D5BA 0%, #C4D6A4 100%)" // mint→olive
    },
    {
      title: "Model & Normalize",
      description: "standaardtabellen, herbruikbare modellen",
      icon: Database,
      gradient: "linear-gradient(135deg, #C4D6A4 0%, #D9C88A 100%)" // olive
    },
    {
      title: "Configure & Build",
      description: "rollen/rechten, governance, data-producten",
      icon: Settings,
      gradient: "linear-gradient(135deg, #D9C88A 0%, #E6BB70 100%)" // olive→ochre
    },
    {
      title: "Analyze & Decide",
      description: "self-service of door ons gebouwd",
      icon: BarChart3,
      gradient: "linear-gradient(135deg, #E6BB70 0%, #F0AD5E 100%)" // ochre
    }
  ];

  const outputs = [
    { label: "Dashboards", icon: BarChart3 },
    { label: "Track KPIs", icon: LineChart },
    { label: "Reports", icon: FileText },
    { label: "Forecasting", icon: TrendingUp },
    { label: "Ask AIDA", icon: MessageSquare }
  ];

  const badges = [
    { icon: Zap, text: "Snel live met templates" },
    { icon: Maximize, text: "Schaalbaar: warehouse, pipelines, API, users" },
    { icon: Shield, text: "Transparant: licentie + uren, geen lock-in" }
  ];

  const notItems = [
    "Tool die alles oplost",
    "Zwaar maatwerk",
    "Resell zonder waarde"
  ];

  return (
    <div className="h-full flex flex-col justify-start px-8 py-8 overflow-y-auto">
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 
            className="text-3xl md:text-4xl mb-3"
            style={{ color: '#1C2230', fontWeight: 600 }}
          >
            Wij zijn data-adviseurs met een tool
          </h2>
          <p 
            className="text-lg mb-6"
            style={{ color: '#333333' }}
          >
            Samen configureren. Waarde leveren. Geen zwaar maatwerk.
          </p>
          
          {/* Core message */}
          <div 
            className="inline-block px-6 py-3 rounded-xl mb-8"
            style={{ backgroundColor: '#F5F7FA' }}
          >
            <div className="space-y-1" style={{ color: '#1C2230' }}>
              <p>✓ Standaard platform, configureren i.p.v. programmeren</p>
              <p>✓ Consultancy/regie-uren voor inrichting en adoptie</p>
              <p>✓ Waarde eerst: tijdwinst, betere beslissingen, lagere kosten</p>
            </div>
          </div>
        </div>

        {/* Main content: Flow + Outputs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
          {/* Left: S-curve Flow */}
          <div className="lg:col-span-7">
            <div className="space-y-4 relative">
              {flowSteps.map((step, index) => {
                const Icon = step.icon;
                const isLast = index === flowSteps.length - 1;
                
                return (
                  <div key={index} className="relative">
                    <div 
                      className="p-5 rounded-2xl flex items-start gap-4 transition-all hover:scale-[1.02] cursor-pointer"
                      style={{ background: step.gradient }}
                    >
                      <div 
                        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: 'rgba(255,255,255,0.3)' }}
                      >
                        <Icon className="w-6 h-6" style={{ color: '#1C2230' }} />
                      </div>
                      <div className="flex-1">
                        <h3 
                          className="mb-1"
                          style={{ color: '#1C2230', fontWeight: 600 }}
                        >
                          {step.title}
                        </h3>
                        <p 
                          className="text-sm"
                          style={{ color: '#1C2230', opacity: 0.8 }}
                        >
                          {step.description}
                        </p>
                      </div>
                    </div>
                    
                    {/* Arrow to next step */}
                    {!isLast && (
                      <div className="flex justify-center my-2">
                        <ArrowRight 
                          className="w-5 h-5 rotate-90" 
                          style={{ color: '#2AC9FF' }} 
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Outputs */}
          <div className="lg:col-span-5">
            <div 
              className="p-6 rounded-2xl h-full"
              style={{ backgroundColor: '#FFFFFF', border: '2px solid #F5F7FA' }}
            >
              <h3 
                className="mb-6 text-center"
                style={{ color: '#1C2230', fontWeight: 600 }}
              >
                Outputs
              </h3>
              <div className="space-y-4 relative">
                {outputs.map((output, index) => {
                  const Icon = output.icon;
                  return (
                    <div 
                      key={index}
                      className="relative"
                    >
                      {/* Dotted connection line */}
                      {index > 0 && (
                        <div 
                          className="absolute left-6 -top-4 w-0 h-4"
                          style={{ 
                            borderLeft: '2px dashed #2AC9FF',
                            opacity: 0.3
                          }}
                        />
                      )}
                      
                      <div 
                        className="p-4 rounded-xl flex items-center gap-3"
                        style={{ backgroundColor: '#F5F7FA' }}
                      >
                        <div 
                          className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: '#2AC9FF' }}
                        >
                          <Icon className="w-5 h-5" style={{ color: '#FFFFFF' }} />
                        </div>
                        <span style={{ color: '#1C2230', fontWeight: 500 }}>
                          {output.label}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Pricing placeholder */}
              <div 
                className="mt-6 p-4 rounded-xl border-2 border-dashed"
                style={{ borderColor: '#2AC9FF', backgroundColor: 'rgba(42, 201, 255, 0.05)' }}
              >
                <p 
                  className="text-sm text-center"
                  style={{ color: '#1C2230', fontWeight: 500 }}
                >
                  💡 Prijzen volgen in platformsheet
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {badges.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <div 
                key={index}
                className="p-4 rounded-xl flex items-center gap-3"
                style={{ backgroundColor: '#F5F7FA' }}
              >
                <Icon className="w-5 h-5 flex-shrink-0" style={{ color: '#2AC9FF' }} />
                <span className="text-sm" style={{ color: '#1C2230' }}>
                  {badge.text}
                </span>
              </div>
            );
          })}
        </div>

        {/* Not list */}
        <div 
          className="p-5 rounded-xl mb-8"
          style={{ backgroundColor: '#FFFFFF', border: '2px solid #F5F7FA' }}
        >
          <div className="flex flex-wrap gap-4 justify-center items-center">
            {notItems.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <X className="w-4 h-4" style={{ color: '#333333', opacity: 0.5 }} />
                <span className="text-sm" style={{ color: '#333333', opacity: 0.7 }}>
                  {item}
                </span>
                {index < notItems.length - 1 && (
                  <span style={{ color: '#333333', opacity: 0.3 }}>·</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            size="lg"
            className="rounded-xl px-8 group relative"
            style={{ 
              backgroundColor: '#2AC9FF',
              color: '#FFFFFF'
            }}
            title="Kosten afhankelijk van configuratie. Standaardtarieven worden toegevoegd."
          >
            <CheckCircle className="w-5 h-5 mr-2" />
            Start met Assessment
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <p 
            className="text-xs mt-3"
            style={{ color: '#333333', opacity: 0.6 }}
          >
            💡 Kosten afhankelijk van configuratie. Standaardtarieven worden toegevoegd.
          </p>
        </div>
      </div>
    </div>
  );
}
