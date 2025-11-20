import { useState } from "react";
import { X, ChevronDown, ChevronUp, Calendar, CalendarCheck } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

export interface InvoiceItem {
  id: string;
  name: string;
  oneTime: number;
  monthly: number;
  quantity?: number;
}

interface InvoicePanelProps {
  items: InvoiceItem[];
  onRemoveItem: (id: string) => void;
  onSubmit: () => void;
  billingPeriod?: 'monthly' | 'yearly';
  onBillingPeriodChange?: (period: 'monthly' | 'yearly') => void;
}

export function InvoicePanel({ 
  items, 
  onRemoveItem, 
  onSubmit,
  billingPeriod = 'monthly',
  onBillingPeriodChange
}: InvoicePanelProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const totalOneTime = items.reduce((sum, item) => sum + item.oneTime * (item.quantity || 1), 0);
  const totalMonthly = items.reduce((sum, item) => sum + item.monthly * (item.quantity || 1), 0);
  
  // Calculate yearly with 10% discount
  const totalYearly = totalMonthly * 12 * 0.9;
  const yearlyDiscount = totalMonthly * 12 * 0.1;

  return (
    <div className="lg:sticky lg:top-20 h-fit">
      <Card className="p-6 rounded-2xl shadow-lg border-0">
        <div className="flex items-center justify-between mb-6">
          <h2 style={{ color: '#1C2230' }}>
            Jouw configuratie
          </h2>
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="lg:hidden p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            {isCollapsed ? (
              <ChevronDown className="w-5 h-5" style={{ color: '#1C2230' }} />
            ) : (
              <ChevronUp className="w-5 h-5" style={{ color: '#1C2230' }} />
            )}
          </button>
        </div>

        {!isCollapsed && (
          <>
            {items.length === 0 ? (
              <div className="text-center py-12" style={{ color: '#717182' }}>
                <p>Selecteer opties om je configuratie te starten</p>
              </div>
            ) : (
              <>
            <div className="space-y-4 mb-6 max-h-[400px] overflow-y-auto">
              {items.map((item) => (
                <div 
                  key={item.id}
                  className="p-4 rounded-xl relative"
                  style={{ backgroundColor: '#F5F7FA' }}
                >
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="absolute top-2 right-2 p-1 rounded-full hover:bg-white transition-colors"
                  >
                    <X className="w-4 h-4" style={{ color: '#333333' }} />
                  </button>
                  
                  <div className="pr-8">
                    <p className="mb-2" style={{ color: '#1C2230', fontWeight: 500 }}>
                      {item.name}
                      {item.quantity && item.quantity > 1 && (
                        <span className="ml-2 text-sm" style={{ color: '#717182' }}>
                          x{item.quantity}
                        </span>
                      )}
                    </p>
                    <div className="flex justify-between text-sm">
                      {item.oneTime > 0 && (
                        <span style={{ color: '#333333' }}>
                          Eenmalig: €{(item.oneTime * (item.quantity || 1)).toLocaleString('nl-NL')}
                        </span>
                      )}
                      {item.monthly > 0 && (
                        <span style={{ color: '#333333' }}>
                          Maandelijks: €{(item.monthly * (item.quantity || 1)).toLocaleString('nl-NL')}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Separator className="my-6" />

            {/* Billing Period Toggle */}
            {onBillingPeriodChange && totalMonthly > 0 && (
              <div className="mb-6">
                <label className="block mb-3 text-sm" style={{ color: '#333333' }}>
                  Facturatieperiode:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onBillingPeriodChange('monthly')}
                    className="p-3 rounded-xl flex items-center justify-center gap-2 transition-all"
                    style={{
                      backgroundColor: billingPeriod === 'monthly' ? '#2AC9FF' : '#F5F7FA',
                      color: billingPeriod === 'monthly' ? '#FFFFFF' : '#1C2230',
                      border: billingPeriod === 'monthly' ? '2px solid #2AC9FF' : '2px solid transparent'
                    }}
                  >
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">Per maand</span>
                  </button>
                  <button
                    onClick={() => onBillingPeriodChange('yearly')}
                    className="p-3 rounded-xl flex flex-col items-center justify-center transition-all relative"
                    style={{
                      backgroundColor: billingPeriod === 'yearly' ? '#2AC9FF' : '#F5F7FA',
                      color: billingPeriod === 'yearly' ? '#FFFFFF' : '#1C2230',
                      border: billingPeriod === 'yearly' ? '2px solid #2AC9FF' : '2px solid transparent'
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <CalendarCheck className="w-4 h-4" />
                      <span className="text-sm">Per jaar</span>
                    </div>
                    <span className="text-xs mt-1" style={{ opacity: 0.8 }}>
                      10% korting
                    </span>
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-3">
              <div className="flex justify-between">
                <span style={{ color: '#333333' }}>Subtotaal Eenmalig:</span>
                <span style={{ color: '#1C2230', fontWeight: 600 }}>
                  €{totalOneTime.toLocaleString('nl-NL')}
                </span>
              </div>
              
              {billingPeriod === 'monthly' ? (
                <div className="flex justify-between">
                  <span style={{ color: '#333333' }}>Subtotaal Maandelijks:</span>
                  <span style={{ color: '#1C2230', fontWeight: 600 }}>
                    €{totalMonthly.toLocaleString('nl-NL')}
                  </span>
                </div>
              ) : (
                <>
                  <div className="flex justify-between text-sm">
                    <span style={{ color: '#717182' }}>Maandelijks (×12):</span>
                    <span style={{ color: '#717182' }}>
                      €{(totalMonthly * 12).toLocaleString('nl-NL')}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span style={{ color: '#2AC9FF' }}>Jaarkorting (10%):</span>
                    <span style={{ color: '#2AC9FF' }}>
                      -€{yearlyDiscount.toLocaleString('nl-NL')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: '#333333' }}>Subtotaal Jaarlijks:</span>
                    <span style={{ color: '#1C2230', fontWeight: 600 }}>
                      €{totalYearly.toLocaleString('nl-NL')}
                    </span>
                  </div>
                </>
              )}
              
              <Separator className="my-4" />
              
              <div 
                className="p-4 rounded-xl"
                style={{ backgroundColor: '#2AC9FF' }}
              >
                <div className="flex justify-between items-center text-white mb-2">
                  <span className="text-lg">Totaal Eenmalig:</span>
                  <span className="text-2xl">€{totalOneTime.toLocaleString('nl-NL')}</span>
                </div>
                <div className="flex justify-between items-center text-white">
                  <span className="text-lg">
                    {billingPeriod === 'monthly' ? 'Totaal per Maand:' : 'Totaal per Jaar:'}
                  </span>
                  <span className="text-2xl">
                    €{(billingPeriod === 'monthly' ? totalMonthly : totalYearly).toLocaleString('nl-NL')}
                  </span>
                </div>
              </div>
            </div>

            <Button 
              onClick={onSubmit}
              className="w-full mt-6 rounded-full"
              size="lg"
              style={{ 
                backgroundColor: '#1C2230',
                color: '#FFFFFF'
              }}
            >
              Aanvraag indienen
            </Button>
            </>
            )}
          </>
        )}
        
        {isCollapsed && items.length > 0 && (
          <div className="lg:hidden text-center py-4" style={{ color: '#717182' }}>
            <p className="text-sm">
              {items.length} item{items.length > 1 ? 's' : ''} in configuratie
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}
