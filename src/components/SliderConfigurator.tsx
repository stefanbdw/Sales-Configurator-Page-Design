import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { InvoiceItem } from "./InvoicePanel";

// Import all slides
import { Slide01Intro } from "./slides/Slide01Intro";
import { Slide02ProductProcess } from "./slides/Slide02ProductProcess";
import { Slide03Problem } from "./slides/Slide03Problem";
import { Slide04DataMapping } from "./slides/Slide04DataMapping";
import { Slide05APISelection } from "./slides/Slide05APISelection";
import { Slide06Normalization } from "./slides/Slide06Normalization";
import { Slide07Datawarehouse } from "./slides/Slide07Datawarehouse";
import { Slide08BasisComplete } from "./slides/Slide08BasisComplete";
import { Slide09BIStudio } from "./slides/Slide09BIStudio";
import { Slide10DashboardCustom } from "./slides/Slide10DashboardCustom";
import { Slide11ManagementAccount } from "./slides/Slide11ManagementAccount";
import { Slide12UserLicenses } from "./slides/Slide12UserLicenses";
import { Slide13Consultancy } from "./slides/Slide13Consultancy";
import { Slide14Summary } from "./slides/Slide14Summary";

interface CustomConnector {
  id: string;
  name: string;
  price: number;
  monthly: number;
}

interface CustomDashboard {
  id: string;
  hours: number;
  monthlyFee: number;
}

interface SliderConfiguratorProps {
  onAddItem: (item: InvoiceItem) => void;
  onRemoveItem: (id: string) => void;
  items: InvoiceItem[];
  billingPeriod: 'monthly' | 'yearly';
  onBillingPeriodChange: (period: 'monthly' | 'yearly') => void;
  onSubmit: () => void;
}

export function SliderConfigurator({ 
  onAddItem, 
  onRemoveItem, 
  items,
  billingPeriod,
  onBillingPeriodChange,
  onSubmit
}: SliderConfiguratorProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [hasDataMapping, setHasDataMapping] = useState<boolean | null>(null);
  const [selectedAPIs, setSelectedAPIs] = useState<string[]>([]);
  const [customConnectors, setCustomConnectors] = useState<CustomConnector[]>([]);
  const [normalizationHours, setNormalizationHours] = useState(0);
  const [normalizationAdded, setNormalizationAdded] = useState(false);
  const [dataWarehouseAdded, setDataWarehouseAdded] = useState(false);
  const [hasAnalysts, setHasAnalysts] = useState<boolean | null>(null);
  const [biStudioUsers, setBiStudioUsers] = useState(5);
  const [biStudioAdded, setBiStudioAdded] = useState(false);
  const [customDashboards, setCustomDashboards] = useState<CustomDashboard[]>([]);
  const [managementAccountAdded, setManagementAccountAdded] = useState(false);
  const [userCount, setUserCount] = useState(10);
  const [licensesAdded, setLicensesAdded] = useState(false);
  const [consultancyHours, setConsultancyHours] = useState(10);
  const [consultancyAdded, setConsultancyAdded] = useState(false);

  const totalSlides = 14;

  // Load state from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('specifai-config');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setCurrentSlide(data.currentSlide || 0);
        setHasDataMapping(data.hasDataMapping);
        setSelectedAPIs(data.selectedAPIs || []);
        setCustomConnectors(data.customConnectors || []);
        setNormalizationHours(data.normalizationHours || 0);
        setNormalizationAdded(data.normalizationAdded || false);
        setDataWarehouseAdded(data.dataWarehouseAdded || false);
        setHasAnalysts(data.hasAnalysts);
        setBiStudioUsers(data.biStudioUsers || 5);
        setBiStudioAdded(data.biStudioAdded || false);
        setCustomDashboards(data.customDashboards || []);
        setManagementAccountAdded(data.managementAccountAdded || false);
        setUserCount(data.userCount || 10);
        setLicensesAdded(data.licensesAdded || false);
        setConsultancyHours(data.consultancyHours || 10);
        setConsultancyAdded(data.consultancyAdded || false);
      } catch (e) {
        console.error('Failed to load config from localStorage', e);
      }
    }
  }, []);

  // Save state to localStorage
  useEffect(() => {
    const data = {
      currentSlide,
      hasDataMapping,
      selectedAPIs,
      customConnectors,
      normalizationHours,
      normalizationAdded,
      dataWarehouseAdded,
      hasAnalysts,
      biStudioUsers,
      biStudioAdded,
      customDashboards,
      managementAccountAdded,
      userCount,
      licensesAdded,
      consultancyHours,
      consultancyAdded,
    };
    localStorage.setItem('specifai-config', JSON.stringify(data));
  }, [
    currentSlide,
    hasDataMapping,
    selectedAPIs,
    customConnectors,
    normalizationHours,
    normalizationAdded,
    dataWarehouseAdded,
    hasAnalysts,
    biStudioUsers,
    biStudioAdded,
    customDashboards,
    managementAccountAdded,
    userCount,
    licensesAdded,
    consultancyHours,
    consultancyAdded,
  ]);

  const handleNextSlide = () => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const handlePrevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const handleAPIToggle = (apiName: string) => {
    const itemId = `api-${apiName.toLowerCase().replace(/\s+/g, '-')}`;
    const isCustomAPI = apiName === "Eigen bron / Maatwerk";
    
    if (selectedAPIs.includes(apiName)) {
      setSelectedAPIs(selectedAPIs.filter(name => name !== apiName));
      onRemoveItem(itemId);
    } else {
      setSelectedAPIs([...selectedAPIs, apiName]);
      onAddItem({
        id: itemId,
        name: isCustomAPI ? apiName : `${apiName} API Connector`,
        oneTime: isCustomAPI ? 1500 : 1000,
        monthly: isCustomAPI ? 0 : 600,
      });
    }
  };

  const handleAddDataWarehouse = () => {
    if (!dataWarehouseAdded) {
      onAddItem({
        id: 'platform-hosting-license',
        name: 'Platform Hosting License',
        oneTime: 0,
        monthly: 350,
      });
      setDataWarehouseAdded(true);
    }
  };

  const handleAddBIStudio = () => {
    onRemoveItem('bi-studio');
    onAddItem({
      id: 'bi-studio',
      name: `BI/AI Studio (${biStudioUsers} gebruikers)`,
      oneTime: 0,
      monthly: 200,
      quantity: biStudioUsers,
    });
    setBiStudioAdded(true);
  };

  const handleToggleManagementAccount = () => {
    // Beheeraccounts zijn nu inbegrepen in Platform Hosting License
    // Deze functie doet nu niets meer, maar we houden het voor backwards compatibility
  };

  const handleAddLicenses = () => {
    onRemoveItem('user-licenses');
    onAddItem({
      id: 'user-licenses',
      name: `Gebruikerslicenties (${userCount} gebruikers)`,
      oneTime: 0,
      monthly: 25,
      quantity: userCount,
    });
    setLicensesAdded(true);
  };

  const handleAddConsultancy = () => {
    onRemoveItem('consultancy');
    onAddItem({
      id: 'consultancy',
      name: `Data Consultancy (${consultancyHours} uur/maand)`,
      oneTime: 0,
      monthly: consultancyHours * 135,
    });
    setConsultancyAdded(true);
  };

  const handleAddCustomConnector = (name: string, price: number, monthly: number) => {
    const id = `custom-connector-${Date.now()}`;
    const newConnector: CustomConnector = { id, name, price, monthly };
    setCustomConnectors([...customConnectors, newConnector]);
    
    onAddItem({
      id: `api-${id}`,
      name: `${name} (Custom Connector)`,
      oneTime: price,
      monthly: monthly,
    });
  };

  const handleRemoveCustomConnector = (id: string) => {
    setCustomConnectors(customConnectors.filter(c => c.id !== id));
    onRemoveItem(`api-${id}`);
  };

  const handleAddNormalization = () => {
    onRemoveItem('normalization-custom');
    if (normalizationHours > 0) {
      onAddItem({
        id: 'normalization-custom',
        name: `Custom normalisatie (${normalizationHours} uur)`,
        oneTime: normalizationHours * 135,
        monthly: 0,
      });
      setNormalizationAdded(true);
    }
  };

  const handleAddDashboard = (hours: number, monthlyFee: number) => {
    const id = `dashboard-${Date.now()}`;
    const calculateCost = (h: number) => {
      if (h < 5) return 0;
      return Math.ceil(h / 10) * 350;
    };
    
    const newDashboard: CustomDashboard = { id, hours, monthlyFee };
    setCustomDashboards([...customDashboards, newDashboard]);
    
    onAddItem({
      id: `invoice-${id}`,
      name: `Dashboard op maat (${hours} uur)`,
      oneTime: calculateCost(hours),
      monthly: monthlyFee,
    });
  };

  const handleRemoveDashboard = (id: string) => {
    setCustomDashboards(customDashboards.filter(d => d.id !== id));
    onRemoveItem(`invoice-${id}`);
  };

  const renderSlide = () => {
    switch (currentSlide) {
      case 0:
        return <Slide01Intro />;
      case 1:
        return <Slide02ProductProcess />;
      case 2:
        return <Slide03Problem />;
      case 3:
        return (
          <Slide04DataMapping
            hasDataMapping={hasDataMapping}
            onAnswer={setHasDataMapping}
            onAddItem={onAddItem}
            onRemoveItem={onRemoveItem}
          />
        );
      case 4:
        return (
          <Slide05APISelection
            selectedAPIs={selectedAPIs}
            onToggleAPI={handleAPIToggle}
            customConnectors={customConnectors}
            onAddCustomConnector={handleAddCustomConnector}
            onRemoveCustomConnector={handleRemoveCustomConnector}
          />
        );
      case 5:
        return (
          <Slide06Normalization
            customHours={normalizationHours}
            onCustomHoursChange={setNormalizationHours}
            onAddNormalization={handleAddNormalization}
            normalizationAdded={normalizationAdded}
          />
        );
      case 6:
        return (
          <Slide07Datawarehouse
            isAdded={dataWarehouseAdded}
            onAdd={handleAddDataWarehouse}
          />
        );
      case 7:
        return <Slide08BasisComplete />;
      case 8:
        return (
          <Slide09BIStudio
            hasAnalysts={hasAnalysts}
            onAnswerAnalysts={setHasAnalysts}
            biStudioUsers={biStudioUsers}
            onUsersChange={setBiStudioUsers}
            onAddBIStudio={handleAddBIStudio}
            biStudioAdded={biStudioAdded}
          />
        );
      case 9:
        return (
          <Slide10DashboardCustom
            customDashboards={customDashboards}
            onAddDashboard={handleAddDashboard}
            onRemoveDashboard={handleRemoveDashboard}
          />
        );
      case 10:
        return (
          <Slide11ManagementAccount
            isAdded={managementAccountAdded}
            onToggle={handleToggleManagementAccount}
          />
        );
      case 11:
        return (
          <Slide12UserLicenses
            userCount={userCount}
            onUserCountChange={setUserCount}
            onAddLicenses={handleAddLicenses}
            licensesAdded={licensesAdded}
          />
        );
      case 12:
        return (
          <Slide13Consultancy
            consultancyHours={consultancyHours}
            onHoursChange={setConsultancyHours}
            onAddConsultancy={handleAddConsultancy}
            consultancyAdded={consultancyAdded}
          />
        );
      case 13:
        return (
          <Slide14Summary
            items={items}
            billingPeriod={billingPeriod}
            onBillingPeriodChange={onBillingPeriodChange}
            onSubmit={onSubmit}
          />
        );
      default:
        return <Slide01Intro />;
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Slide content */}
      <div className="flex-1 overflow-hidden">
        <div 
          className="h-full transition-opacity duration-300"
          style={{ minHeight: '600px' }}
        >
          {renderSlide()}
        </div>
      </div>

      {/* Navigation */}
      <div className="py-6 px-8 border-t" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Button
            onClick={handlePrevSlide}
            disabled={currentSlide === 0}
            variant="outline"
            size="lg"
            className="rounded-full"
          >
            <ChevronLeft className="w-5 h-5 mr-2" />
            Vorige
          </Button>

          <div className="flex gap-2">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className="w-2 h-2 rounded-full transition-all"
                style={{
                  backgroundColor: index === currentSlide ? '#2AC9FF' : '#E0E0E0',
                  width: index === currentSlide ? '24px' : '8px',
                }}
                aria-label={`Ga naar slide ${index + 1}`}
              />
            ))}
          </div>

          <Button
            onClick={handleNextSlide}
            disabled={currentSlide === totalSlides - 1}
            size="lg"
            className="rounded-full"
            style={{
              backgroundColor: '#2AC9FF',
              color: '#FFFFFF'
            }}
          >
            Volgende
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </div>

        <p className="text-center mt-4 text-sm" style={{ color: '#717182' }}>
          Slide {currentSlide + 1} van {totalSlides}
        </p>
      </div>
    </div>
  );
}
