import { Settings, CheckCircle, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { InvoiceItem } from "../InvoicePanel";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

interface CustomConnector {
  id: string;
  name: string;
  price: number;
  monthly: number;
}

interface Slide05APISelectionProps {
  selectedAPIs: string[];
  onToggleAPI: (apiName: string) => void;
  customConnectors?: CustomConnector[];
  onAddCustomConnector?: (name: string, price: number, monthly: number) => void;
  onRemoveCustomConnector?: (id: string) => void;
}

const APIs = [
  { name: "AFAS", logo: "📊", isStandard: true },
  { name: "Facman", logo: "💬", isStandard: true },
  { name: "Sequrix", logo: "📈", isStandard: true },
  { name: "ABB", logo: "💼", isStandard: true },
];

export function Slide05APISelection({
  selectedAPIs,
  onToggleAPI,
  customConnectors = [],
  onAddCustomConnector,
  onRemoveCustomConnector,
}: Slide05APISelectionProps) {
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [customName, setCustomName] = useState("");
  const [customPrice, setCustomPrice] = useState("");
  const [customMonthly, setCustomMonthly] = useState("");

  // Calculate volume discount
  const totalConnectors = selectedAPIs.length + customConnectors.length;
  const getDiscountRate = () => {
    if (totalConnectors >= 5) return 0.15; // 15% discount for 5+
    if (totalConnectors >= 3) return 0.10; // 10% discount for 3-4
    return 0;
  };
  
  const discountRate = getDiscountRate();

  const handleAddCustom = () => {
    if (customName && customPrice && onAddCustomConnector) {
      onAddCustomConnector(
        customName, 
        parseFloat(customPrice), 
        customMonthly ? parseFloat(customMonthly) : 0
      );
      setCustomName("");
      setCustomPrice("");
      setCustomMonthly("");
      setShowCustomForm(false);
    }
  };

  return (
    <div className="h-full flex flex-col justify-start px-8 py-8 overflow-y-auto">
      <div className="max-w-5xl mx-auto w-full">
        <div className="flex items-start gap-4 mb-8">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: "#2AC9FF" }}
          >
            <Settings className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h2
              className="text-3xl mb-2"
              style={{ color: "#1C2230", fontWeight: 600 }}
            >
              API/Connector Selectie
            </h2>
            <p style={{ color: "#333333" }}>
              Selecteer de systemen die je wilt koppelen aan
              Specifai Building
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {APIs.map((api) => {
            const isSelected = selectedAPIs.includes(api.name);
            const isCustom = !api.isStandard;
            return (
              <div
                key={api.name}
                onClick={() => onToggleAPI(api.name)}
                className="p-6 rounded-2xl cursor-pointer transition-all hover:shadow-lg"
                style={{
                  backgroundColor: isSelected ? "#2AC9FF" : "#F5F7FA",
                  border: isSelected ? "2px solid #2AC9FF" : "2px solid transparent",
                }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-4xl">{api.logo}</span>
                  <div className="flex-1">
                    <h4
                      className="mb-1"
                      style={{
                        color: isSelected
                          ? "#FFFFFF"
                          : "#1C2230",
                        fontWeight: 600,
                      }}
                    >
                      {api.name}
                    </h4>
                  </div>
                  {isSelected && (
                    <CheckCircle className="w-6 h-6 text-white flex-shrink-0" />
                  )}
                </div>
                <p
                  className="text-sm"
                  style={{
                    color: isSelected ? "#FFFFFF" : "#333333",
                  }}
                >
                  €600/maand
                  <br />
                  €1.000 setup
                </p>
              </div>
            );
          })}
        </div>

        {/* Custom Connectors Section */}
        <div 
          className="p-6 rounded-2xl mb-6"
          style={{ backgroundColor: '#FFF4E6', border: '2px solid #FF9800' }}
        >
          <h3 className="mb-4" style={{ color: '#1C2230', fontWeight: 600 }}>
            Custom / Eigen Connectors
          </h3>
          
          {customConnectors.length > 0 && (
            <div className="space-y-3 mb-4">
              {customConnectors.map((connector) => (
                <div 
                  key={connector.id}
                  className="p-4 rounded-xl flex items-center justify-between"
                  style={{ backgroundColor: '#FFFFFF' }}
                >
                  <div>
                    <p style={{ color: '#1C2230', fontWeight: 500 }}>{connector.name}</p>
                    <div className="text-sm" style={{ color: '#717182' }}>
                      <p>€{connector.price.toLocaleString('nl-NL')} setup</p>
                      {connector.monthly > 0 && (
                        <p>€{connector.monthly.toLocaleString('nl-NL')}/maand</p>
                      )}
                    </div>
                  </div>
                  {onRemoveCustomConnector && (
                    <button
                      onClick={() => onRemoveCustomConnector(connector.id)}
                      className="p-2 rounded-full hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" style={{ color: '#d4183d' }} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          {showCustomForm ? (
            <div className="space-y-3">
              <Input
                placeholder="Connector naam"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
              />
              <Input
                type="number"
                placeholder="Setup prijs (€)"
                value={customPrice}
                onChange={(e) => setCustomPrice(e.target.value)}
              />
              <Input
                type="number"
                placeholder="Maandbedrag (€) - optioneel"
                value={customMonthly}
                onChange={(e) => setCustomMonthly(e.target.value)}
              />
              <div className="flex gap-2">
                <Button
                  onClick={handleAddCustom}
                  size="sm"
                  className="flex-1 rounded-xl"
                  style={{ backgroundColor: '#2AC9FF', color: '#FFFFFF' }}
                  disabled={!customName || !customPrice}
                >
                  Toevoegen
                </Button>
                <Button
                  onClick={() => {
                    setShowCustomForm(false);
                    setCustomName("");
                    setCustomPrice("");
                    setCustomMonthly("");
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
              Custom connector toevoegen
            </Button>
          )}
        </div>

        {/* Volume Discount Info */}
        {totalConnectors >= 3 && (
          <div
            className="p-4 rounded-2xl mb-4"
            style={{ backgroundColor: "#E8F5E9" }}
          >
            <p style={{ color: "#1C2230", fontWeight: 600 }}>
              🎉 Staffelkorting actief: {(discountRate * 100).toFixed(0)}% korting bij {totalConnectors} connectors
            </p>
            <p className="text-sm mt-1" style={{ color: "#333333" }}>
              {totalConnectors >= 5 
                ? "Maximale korting bereikt!" 
                : `Nog ${5 - totalConnectors} connector(s) voor 15% korting`}
            </p>
          </div>
        )}

        {(selectedAPIs.length > 0 || customConnectors.length > 0) && (
          <div
            className="p-4 rounded-2xl text-center"
            style={{ backgroundColor: "#E8F5E9" }}
          >
            <p style={{ color: "#1C2230", fontWeight: 600 }}>
              ✓ {totalConnectors} connector
              {totalConnectors > 1 ? "s" : ""} geselecteerd
            </p>
          </div>
        )}
      </div>
    </div>
  );
}