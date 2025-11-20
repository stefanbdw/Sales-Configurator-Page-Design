import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { Slider } from "./ui/slider";
import { AlertCircle, CheckCircle, Database, BarChart3, Users, Settings } from "lucide-react";
import { InvoiceItem } from "./InvoicePanel";

interface ConfiguratorStepsProps {
  onAddItem: (item: InvoiceItem) => void;
  onRemoveItem: (id: string) => void;
  items: InvoiceItem[];
}

const APIs = [
  { name: "Zendesk", logo: "💬" },
  { name: "AFAS", logo: "📊" },
  { name: "Google Analytics", logo: "📈" },
  { name: "Exact Online", logo: "💼" },
  { name: "Salesforce", logo: "☁️" },
  { name: "Microsoft Dynamics", logo: "🔷" },
  { name: "HubSpot", logo: "🧡" },
  { name: "Mailchimp", logo: "📧" },
];

export function ConfiguratorSteps({ onAddItem, onRemoveItem, items }: ConfiguratorStepsProps) {
  const [hasDataMapping, setHasDataMapping] = useState<boolean | null>(null);
  const [hasAnalysts, setHasAnalysts] = useState<boolean | null>(null);
  const [selectedAPIs, setSelectedAPIs] = useState<string[]>([]);
  const [dataWarehouseAdded, setDataWarehouseAdded] = useState(false);
  const [biStudioUsers, setBiStudioUsers] = useState(1);
  const [biStudioAdded, setBiStudioAdded] = useState(false);
  const [consultancyHours, setConsultancyHours] = useState(10);
  const [consultancyAdded, setConsultancyAdded] = useState(false);
  const [managementAccountAdded, setManagementAccountAdded] = useState(false);

  const handleDataMappingAnswer = (answer: boolean) => {
    setHasDataMapping(answer);
    if (!answer) {
      const footprintExists = items.some(item => item.id === 'data-footprint');
      if (!footprintExists) {
        onAddItem({
          id: 'data-footprint',
          name: 'Data Footprint Onderzoek',
          oneTime: 1500,
          monthly: 0,
        });
      }
    } else {
      onRemoveItem('data-footprint');
    }
  };

  const handleAPIToggle = (apiName: string) => {
    const itemId = `api-${apiName.toLowerCase().replace(/\s+/g, '-')}`;
    
    if (selectedAPIs.includes(apiName)) {
      setSelectedAPIs(selectedAPIs.filter(name => name !== apiName));
      onRemoveItem(itemId);
    } else {
      setSelectedAPIs([...selectedAPIs, apiName]);
      onAddItem({
        id: itemId,
        name: `${apiName} API Connector`,
        oneTime: 1000,
        monthly: 600,
      });
    }
  };

  const handleAddDataWarehouse = () => {
    if (!dataWarehouseAdded) {
      onAddItem({
        id: 'datawarehouse',
        name: 'Datawarehouse (tot 1TB)',
        oneTime: 0,
        monthly: 450,
      });
      setDataWarehouseAdded(true);
    }
  };

  const handleAddBIStudio = () => {
    if (!biStudioAdded) {
      onAddItem({
        id: 'bi-studio',
        name: 'BI/AI Studio',
        oneTime: 0,
        monthly: 200,
        quantity: biStudioUsers,
      });
      setBiStudioAdded(true);
    } else {
      onRemoveItem('bi-studio');
      onAddItem({
        id: 'bi-studio',
        name: 'BI/AI Studio',
        oneTime: 0,
        monthly: 200,
        quantity: biStudioUsers,
      });
    }
  };

  const handleAddConsultancy = () => {
    if (!consultancyAdded) {
      onAddItem({
        id: 'consultancy',
        name: `Consultancy (${consultancyHours} uur/maand)`,
        oneTime: 0,
        monthly: (consultancyHours / 10) * 350,
      });
      setConsultancyAdded(true);
    } else {
      onRemoveItem('consultancy');
      onAddItem({
        id: 'consultancy',
        name: `Consultancy (${consultancyHours} uur/maand)`,
        oneTime: 0,
        monthly: (consultancyHours / 10) * 350,
      });
    }
  };

  const handleAddManagementAccount = () => {
    if (!managementAccountAdded) {
      onAddItem({
        id: 'management-account',
        name: 'Beheeraccount (>15 gebruikers)',
        oneTime: 500,
        monthly: 150,
      });
      setManagementAccountAdded(true);
    } else {
      onRemoveItem('management-account');
      setManagementAccountAdded(false);
    }
  };

  return (
    <div className="space-y-8" id="configurator">
      {/* Step 1: Data Mapping Question */}
      <Card className="p-8 rounded-2xl border-0 shadow-sm" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="flex items-start gap-4 mb-6">
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: '#2AC9FF' }}
          >
            <Database className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="mb-2" style={{ color: '#1C2230' }}>
              Stap 1: Data Mapping
            </h3>
            <p style={{ color: '#333333' }}>
              Heb je al in kaart welke systemen belangrijk zijn en waar de belangrijkste data staat?
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <Button
            onClick={() => handleDataMappingAnswer(true)}
            variant={hasDataMapping === true ? "default" : "outline"}
            className="rounded-full"
            style={hasDataMapping === true ? {
              backgroundColor: '#2AC9FF',
              color: '#FFFFFF'
            } : {}}
          >
            Ja
          </Button>
          <Button
            onClick={() => handleDataMappingAnswer(false)}
            variant={hasDataMapping === false ? "default" : "outline"}
            className="rounded-full"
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
            className="mt-6 p-4 rounded-xl flex items-start gap-3"
            style={{ backgroundColor: '#FFF4E6', borderLeft: '4px solid #FF9800' }}
          >
            <AlertCircle className="w-5 h-5 flex-shrink-0" style={{ color: '#FF9800' }} />
            <div>
              <p style={{ color: '#1C2230', fontWeight: 500 }}>
                Wij adviseren een Data Footprint-onderzoek
              </p>
              <p className="text-sm mt-1" style={{ color: '#333333' }}>
                Dit onderzoek geeft inzicht in je datalandschap en identificeert de belangrijkste databronnen.
              </p>
            </div>
          </div>
        )}
      </Card>

      {/* Step 2: API Selection */}
      <Card className="p-8 rounded-2xl border-0 shadow-sm" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="flex items-start gap-4 mb-6">
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: '#2AC9FF' }}
          >
            <Settings className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="mb-2" style={{ color: '#1C2230' }}>
              Stap 2: API/Connector Selectie
            </h3>
            <p style={{ color: '#333333' }}>
              Selecteer de systemen die je wilt koppelen aan Specifai Building
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {APIs.map((api) => {
            const isSelected = selectedAPIs.includes(api.name);
            return (
              <div
                key={api.name}
                onClick={() => handleAPIToggle(api.name)}
                className="p-6 rounded-xl cursor-pointer transition-all hover:shadow-md"
                style={{
                  backgroundColor: isSelected ? '#2AC9FF' : '#F5F7FA',
                  border: isSelected ? '2px solid #2AC9FF' : '2px solid transparent',
                }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{api.logo}</span>
                  <div className="flex-1">
                    <h4 
                      className="mb-1"
                      style={{ color: isSelected ? '#FFFFFF' : '#1C2230' }}
                    >
                      {api.name}
                    </h4>
                  </div>
                  {isSelected && (
                    <CheckCircle className="w-5 h-5 text-white flex-shrink-0" />
                  )}
                </div>
                <p 
                  className="text-sm"
                  style={{ color: isSelected ? '#FFFFFF' : '#333333' }}
                >
                  €600/maand + €1000 setup
                </p>
              </div>
            );
          })}
        </div>

        {selectedAPIs.length > 0 && (
          <div 
            className="mt-6 p-4 rounded-xl"
            style={{ backgroundColor: '#E8F5E9' }}
          >
            <p style={{ color: '#1C2230', fontWeight: 500 }}>
              {selectedAPIs.length} connector{selectedAPIs.length > 1 ? 's' : ''} geselecteerd
            </p>
          </div>
        )}
      </Card>

      {/* Step 3: Data Warehouse */}
      <Card className="p-8 rounded-2xl border-0 shadow-sm" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="flex items-start gap-4 mb-6">
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: '#2AC9FF' }}
          >
            <Database className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="mb-2" style={{ color: '#1C2230' }}>
              Stap 3: Datawarehouse
            </h3>
            <p style={{ color: '#333333' }}>
              Het configureren van het datawarehouse is inbegrepen. Standaardprijs: €450 per maand voor opslag en rekenkracht (tot 1 TB).
            </p>
          </div>
        </div>

        <Button
          onClick={handleAddDataWarehouse}
          disabled={dataWarehouseAdded}
          className="rounded-full"
          style={{
            backgroundColor: dataWarehouseAdded ? '#E0E0E0' : '#2AC9FF',
            color: '#FFFFFF'
          }}
        >
          {dataWarehouseAdded ? '✓ Toegevoegd' : 'Toevoegen aan configuratie'}
        </Button>
      </Card>

      {/* Step 4: BI/AI Studio */}
      <Card className="p-8 rounded-2xl border-0 shadow-sm" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="flex items-start gap-4 mb-6">
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: '#2AC9FF' }}
          >
            <BarChart3 className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="mb-4" style={{ color: '#1C2230' }}>
              Stap 4: Datadriven uitbreiding
            </h3>
            <p className="mb-4" style={{ color: '#333333' }}>
              Heb je analisten of Excel-experts in de organisatie?
            </p>

            <div className="flex gap-4 mb-6">
              <Button
                onClick={() => setHasAnalysts(true)}
                variant={hasAnalysts === true ? "default" : "outline"}
                className="rounded-full"
                style={hasAnalysts === true ? {
                  backgroundColor: '#2AC9FF',
                  color: '#FFFFFF'
                } : {}}
              >
                Ja
              </Button>
              <Button
                onClick={() => setHasAnalysts(false)}
                variant={hasAnalysts === false ? "default" : "outline"}
                className="rounded-full"
                style={hasAnalysts === false ? {
                  backgroundColor: '#2AC9FF',
                  color: '#FFFFFF'
                } : {}}
              >
                Nee
              </Button>
            </div>

            {hasAnalysts === true && (
              <div 
                className="p-6 rounded-xl"
                style={{ backgroundColor: '#F5F7FA' }}
              >
                <p className="mb-4" style={{ color: '#1C2230', fontWeight: 500 }}>
                  Neem de BI/AI Studio – hiermee kunnen je analisten zelf dashboards en KPI's maken en via AI met data praten.
                </p>
                <div className="mb-4">
                  <label className="block mb-2" style={{ color: '#333333' }}>
                    Aantal gebruikers: {biStudioUsers}
                  </label>
                  <Slider
                    value={[biStudioUsers]}
                    onValueChange={(value) => setBiStudioUsers(value[0])}
                    min={1}
                    max={50}
                    step={1}
                    className="mb-2"
                  />
                  <p className="text-sm" style={{ color: '#717182' }}>
                    €200 per gebruiker per maand
                  </p>
                </div>
                <Button
                  onClick={handleAddBIStudio}
                  className="rounded-full"
                  style={{
                    backgroundColor: '#2AC9FF',
                    color: '#FFFFFF'
                  }}
                >
                  {biStudioAdded ? 'Gebruikers bijwerken' : 'Toevoegen aan configuratie'}
                </Button>
              </div>
            )}

            {hasAnalysts === false && (
              <div 
                className="p-6 rounded-xl"
                style={{ backgroundColor: '#FFF4E6', borderLeft: '4px solid #FF9800' }}
              >
                <p className="mb-2" style={{ color: '#1C2230', fontWeight: 500 }}>
                  Wij kunnen dashboards voor je ontwerpen
                </p>
                <p className="text-sm" style={{ color: '#333333' }}>
                  Voor elk dashboard plannen we een inventarisatie om je behoefte te bepalen. Projecten &lt;5 uur zijn gratis. Anders €350 per 10 uur.
                </p>
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Step 5: Management Account */}
      <Card className="p-8 rounded-2xl border-0 shadow-sm" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="flex items-start gap-4 mb-6">
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: '#2AC9FF' }}
          >
            <Users className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="mb-2" style={{ color: '#1C2230' }}>
              Stap 5: Beheeraccount
            </h3>
            <p style={{ color: '#333333' }}>
              Met een beheeraccount kun je zelf gebruikers toevoegen en verwijderen. Aanbevolen bij meer dan 15 gebruikers om supportkosten te verlagen.
            </p>
          </div>
        </div>

        <Button
          onClick={handleAddManagementAccount}
          variant={managementAccountAdded ? "outline" : "default"}
          className="rounded-full"
          style={!managementAccountAdded ? {
            backgroundColor: '#2AC9FF',
            color: '#FFFFFF'
          } : {}}
        >
          {managementAccountAdded ? '✓ Toegevoegd' : 'Beheeraccount toevoegen'}
        </Button>
      </Card>

      {/* Step 6: Consultancy */}
      <Card className="p-8 rounded-2xl border-0 shadow-sm" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="flex items-start gap-4 mb-6">
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: '#2AC9FF' }}
          >
            <Users className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="mb-2" style={{ color: '#1C2230' }}>
              Stap 6: Consultancy-uren
            </h3>
            <p className="mb-6" style={{ color: '#333333' }}>
              Onze consultants helpen je maandelijkse inzichten te verbeteren. Prijs: €350 per 10 uur.
            </p>

            <div className="mb-6">
              <label className="block mb-2" style={{ color: '#333333' }}>
                Aantal uren per maand: {consultancyHours}
              </label>
              <Slider
                value={[consultancyHours]}
                onValueChange={(value) => setConsultancyHours(value[0])}
                min={10}
                max={100}
                step={10}
                className="mb-2"
              />
              <p className="text-sm" style={{ color: '#717182' }}>
                Totaal: €{((consultancyHours / 10) * 350).toLocaleString('nl-NL')} per maand
              </p>
            </div>

            <Button
              onClick={handleAddConsultancy}
              className="rounded-full"
              style={{
                backgroundColor: '#2AC9FF',
                color: '#FFFFFF'
              }}
            >
              {consultancyAdded ? 'Uren bijwerken' : 'Toevoegen aan configuratie'}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
