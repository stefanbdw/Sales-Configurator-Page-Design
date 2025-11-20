import { Monitor, Calendar, Plus, Trash2 } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useState } from "react";

interface CustomDashboard {
  id: string;
  hours: number;
  monthlyFee: number;
}

interface Slide10DashboardCustomProps {
  customDashboards?: CustomDashboard[];
  onAddDashboard?: (hours: number, monthlyFee: number) => void;
  onRemoveDashboard?: (id: string) => void;
}

export function Slide10DashboardCustom({
  customDashboards = [],
  onAddDashboard,
  onRemoveDashboard
}: Slide10DashboardCustomProps) {
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [hours, setHours] = useState("");
  const [monthlyFee, setMonthlyFee] = useState("");

  const hourlyRate = 35; // €350 per 10 uur = €35 per uur

  const handleAddDashboard = () => {
    if (hours && onAddDashboard) {
      const hoursNum = parseFloat(hours);
      const monthlyNum = monthlyFee ? parseFloat(monthlyFee) : 0;
      onAddDashboard(hoursNum, monthlyNum);
      setHours("");
      setMonthlyFee("");
      setShowCustomForm(false);
    }
  };

  const calculateCost = (hours: number) => {
    if (hours < 5) return 0; // Gratis tot 5 uur
    return Math.ceil(hours / 10) * 350; // €350 per 10 uur
  };

  return (
    <div className="h-full flex flex-col justify-start px-8 py-8 overflow-y-auto">
      <div className="max-w-3xl mx-auto w-full">
        <div className="flex items-start gap-4 mb-8">
          <div 
            className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: '#2AC9FF' }}
          >
            <Monitor className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-3xl mb-2" style={{ color: '#1C2230', fontWeight: 600 }}>
              Dashboard op maat
            </h2>
            <p style={{ color: '#333333' }}>
              Geen analisten? Wij realiseren dashboards op maat.
            </p>
          </div>
        </div>

        <div 
          className="p-8 rounded-2xl mb-6"
          style={{ backgroundColor: '#F5F7FA' }}
        >
          <h3 className="mb-4" style={{ color: '#1C2230', fontWeight: 600 }}>
            Maatwerk dashboards op regie-basis
          </h3>
          
          <p className="mb-6" style={{ color: '#333333' }}>
            Voor elk dashboard plannen we een <strong>intake</strong> (mini-A&DD) om je behoefte scherp te scopen en verrassingen te vermijden.
          </p>

          <div 
            className="p-6 rounded-2xl mb-6"
            style={{ backgroundColor: '#FFFFFF' }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="text-center p-4">
                <p className="text-3xl mb-2" style={{ color: '#2AC9FF', fontWeight: 600 }}>
                  &lt; 5 uur
                </p>
                <p style={{ color: '#1C2230', fontWeight: 500 }}>
                  Gratis
                </p>
              </div>
              <div className="text-center p-4">
                <p className="text-3xl mb-2" style={{ color: '#2AC9FF', fontWeight: 600 }}>
                  &gt; 5 uur
                </p>
                <p style={{ color: '#1C2230', fontWeight: 500 }}>
                  €350 per 10 uur
                </p>
              </div>
            </div>
          </div>

          <p className="text-sm mb-6" style={{ color: '#717182' }}>
            De meeste standaard dashboards vallen binnen de 5 uur en zijn dus gratis. Complex maatwerk werkt op <strong>regie-basis met plafondprijs</strong> om verrassingen te vermijden.
          </p>

          {/* Custom Dashboards List */}
          {customDashboards.length > 0 && (
            <div className="space-y-3 mb-6">
              {customDashboards.map((dashboard, index) => {
                const setupCost = calculateCost(dashboard.hours);
                return (
                  <div 
                    key={dashboard.id}
                    className="p-4 rounded-xl flex items-center justify-between"
                    style={{ backgroundColor: '#FFFFFF', border: '2px solid #2AC9FF' }}
                  >
                    <div className="flex-1">
                      <p style={{ color: '#1C2230', fontWeight: 500 }}>
                        Dashboard {index + 1}
                      </p>
                      <div className="text-sm" style={{ color: '#717182' }}>
                        <p>{dashboard.hours} uur × €{hourlyRate} = €{setupCost.toLocaleString('nl-NL')} setup</p>
                        {dashboard.monthlyFee > 0 && (
                          <p>€{dashboard.monthlyFee.toLocaleString('nl-NL')}/maand onderhoud</p>
                        )}
                      </div>
                    </div>
                    {onRemoveDashboard && (
                      <button
                        onClick={() => onRemoveDashboard(dashboard.id)}
                        className="p-2 rounded-full hover:bg-red-50 transition-colors ml-2"
                      >
                        <Trash2 className="w-4 h-4" style={{ color: '#d4183d' }} />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Custom Dashboard Form */}
          {showCustomForm ? (
            <div className="space-y-3 mb-4">
              <div>
                <label className="block text-sm mb-2" style={{ color: '#1C2230' }}>
                  Aantal uren voor dashboard ontwikkeling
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
                  {hours && parseFloat(hours) > 0 
                    ? `Kosten: €${calculateCost(parseFloat(hours)).toLocaleString('nl-NL')} (${parseFloat(hours) < 5 ? 'gratis' : `€350 per 10 uur`})`
                    : 'Tot 5 uur gratis, daarna €350 per 10 uur'
                  }
                </p>
              </div>
              <div>
                <label className="block text-sm mb-2" style={{ color: '#1C2230' }}>
                  Maandelijks onderhoud (optioneel)
                </label>
                <Input
                  type="number"
                  placeholder="Maandbedrag (€)"
                  value={monthlyFee}
                  onChange={(e) => setMonthlyFee(e.target.value)}
                  min="0"
                  step="1"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={handleAddDashboard}
                  size="sm"
                  className="flex-1 rounded-xl"
                  style={{ backgroundColor: '#2AC9FF', color: '#FFFFFF' }}
                  disabled={!hours || parseFloat(hours) <= 0}
                >
                  Dashboard toevoegen
                </Button>
                <Button
                  onClick={() => {
                    setShowCustomForm(false);
                    setHours("");
                    setMonthlyFee("");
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
              className="w-full rounded-xl mb-4"
            >
              <Plus className="w-4 h-4 mr-2" />
              Custom dashboard toevoegen
            </Button>
          )}

          <Button
            size="lg"
            className="rounded-full w-full"
            style={{
              backgroundColor: '#2AC9FF',
              color: '#FFFFFF'
            }}
          >
            <Calendar className="w-5 h-5 mr-2" />
            Plan intake met expert
          </Button>
        </div>

        <div 
          className="p-6 rounded-2xl"
          style={{ backgroundColor: '#E8F5E9' }}
        >
          <p style={{ color: '#1C2230' }}>
            💡 <strong>Let op:</strong> Dit is optioneel. Je kunt ook altijd later dashboards laten maken.
          </p>
        </div>
      </div>
    </div>
  );
}
