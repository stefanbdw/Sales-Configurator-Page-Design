import { useState, useEffect } from "react";
import { Navigation } from "./components/Navigation";
import { SliderConfigurator } from "./components/SliderConfigurator";
import { InvoicePanel, InvoiceItem } from "./components/InvoicePanel";
import { toast } from "sonner@2.0.3";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  const [invoiceItems, setInvoiceItems] = useState<InvoiceItem[]>([]);
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  // Load invoice items and billing period from localStorage
  useEffect(() => {
    const savedItems = localStorage.getItem('specifai-invoice-items');
    if (savedItems) {
      try {
        setInvoiceItems(JSON.parse(savedItems));
      } catch (e) {
        console.error('Failed to load invoice items', e);
      }
    }

    const savedPeriod = localStorage.getItem('specifai-billing-period');
    if (savedPeriod && (savedPeriod === 'monthly' || savedPeriod === 'yearly')) {
      setBillingPeriod(savedPeriod);
    }
  }, []);

  // Save invoice items to localStorage
  useEffect(() => {
    localStorage.setItem('specifai-invoice-items', JSON.stringify(invoiceItems));
  }, [invoiceItems]);

  // Save billing period to localStorage
  useEffect(() => {
    localStorage.setItem('specifai-billing-period', billingPeriod);
  }, [billingPeriod]);

  const handleAddItem = (item: InvoiceItem) => {
    setInvoiceItems((prev) => {
      const existingIndex = prev.findIndex((i) => i.id === item.id);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = item;
        return updated;
      }
      return [...prev, item];
    });
  };

  const handleRemoveItem = (id: string) => {
    setInvoiceItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSubmit = () => {
    if (invoiceItems.length === 0) {
      toast.error("Selecteer minimaal één optie in de configurator");
      return;
    }

    const totalOneTime = invoiceItems.reduce((sum, item) => sum + item.oneTime * (item.quantity || 1), 0);
    const totalMonthly = invoiceItems.reduce((sum, item) => sum + item.monthly * (item.quantity || 1), 0);
    const totalYearly = totalMonthly * 12 * 0.9;

    const description = billingPeriod === 'monthly' 
      ? `Eenmalig: €${totalOneTime.toLocaleString('nl-NL')} | Maandelijks: €${totalMonthly.toLocaleString('nl-NL')}`
      : `Eenmalig: €${totalOneTime.toLocaleString('nl-NL')} | Jaarlijks: €${totalYearly.toLocaleString('nl-NL')} (10% korting)`;

    toast.success("Aanvraag succesvol verzonden!", {
      description
    });

    console.log("Configuratie:", {
      items: invoiceItems,
      billingPeriod,
      totalOneTime,
      totalMonthly,
      totalYearly: billingPeriod === 'yearly' ? totalYearly : null,
      timestamp: new Date().toISOString(),
    });
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FFFFFF' }}>
      <Navigation onSubmit={handleSubmit} />
      
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Left side - Slider (70%) */}
        <div className="lg:w-[70%] flex flex-col" style={{ backgroundColor: '#F5F7FA' }}>
          <SliderConfigurator 
            onAddItem={handleAddItem}
            onRemoveItem={handleRemoveItem}
            items={invoiceItems}
            billingPeriod={billingPeriod}
            onBillingPeriodChange={setBillingPeriod}
            onSubmit={handleSubmit}
          />
        </div>

        {/* Right side - Invoice Panel (30%) */}
        <div 
          className="lg:w-[30%] p-4 lg:p-6 border-t lg:border-t-0 lg:border-l"
          style={{ backgroundColor: '#FFFFFF' }}
        >
          <InvoicePanel 
            items={invoiceItems}
            onRemoveItem={handleRemoveItem}
            onSubmit={handleSubmit}
            billingPeriod={billingPeriod}
            onBillingPeriodChange={setBillingPeriod}
          />
        </div>
      </div>

      <Toaster />
    </div>
  );
}
