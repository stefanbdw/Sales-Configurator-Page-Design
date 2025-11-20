import { CheckCircle, TrendingUp, Calendar, CalendarCheck, Mail, Download } from "lucide-react";
import { Button } from "../ui/button";
import { InvoiceItem } from "../InvoicePanel";
import { Card } from "../ui/card";

interface Slide14SummaryProps {
  items: InvoiceItem[];
  billingPeriod: 'monthly' | 'yearly';
  onBillingPeriodChange: (period: 'monthly' | 'yearly') => void;
  onSubmit: () => void;
}

export function Slide14Summary({ 
  items, 
  billingPeriod,
  onBillingPeriodChange,
  onSubmit 
}: Slide14SummaryProps) {
  const totalOneTime = items.reduce((sum, item) => sum + item.oneTime * (item.quantity || 1), 0);
  const totalMonthly = items.reduce((sum, item) => sum + item.monthly * (item.quantity || 1), 0);
  const totalYearly = totalMonthly * 12 * 0.9;
  const yearlyDiscount = totalMonthly * 12 * 0.1;
  
  const contractValue = billingPeriod === 'monthly' 
    ? totalOneTime + (totalMonthly * 12)
    : totalOneTime + totalYearly;

  return (
    <div className="h-full flex flex-col justify-start px-8 py-8 overflow-y-auto">
      <div className="max-w-5xl mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div 
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ backgroundColor: '#2AC9FF' }}
          >
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h2 
            className="text-4xl mb-3"
            style={{ color: '#1C2230', fontWeight: 600 }}
          >
            Configuratie compleet!
          </h2>
          <p 
            className="text-lg"
            style={{ color: '#333333' }}
          >
            Bekijk hieronder je volledige overzicht en kies je facturatieperiode
          </p>
        </div>

        {/* Contract Value Card */}
        <Card 
          className="p-8 rounded-2xl mb-8 text-center border-0"
          style={{ backgroundColor: '#1C2230' }}
        >
          <p className="text-white mb-3" style={{ opacity: 0.8 }}>
            Totale contractwaarde (eerste jaar)
          </p>
          <div className="flex items-center justify-center gap-4 mb-2">
            <TrendingUp className="w-8 h-8 text-white" />
            <p className="text-6xl text-white" style={{ fontWeight: 700 }}>
              €{contractValue.toLocaleString('nl-NL')}
            </p>
          </div>
          <p className="text-white text-sm" style={{ opacity: 0.7 }}>
            {billingPeriod === 'monthly' 
              ? 'Eenmalige kosten + 12 maanden abonnement'
              : 'Eenmalige kosten + jaarabonnement (10% korting)'
            }
          </p>
        </Card>

        {/* Billing Period Selection */}
        <div className="mb-8">
          <h3 
            className="mb-4 text-center"
            style={{ color: '#1C2230', fontWeight: 600 }}
          >
            Kies je facturatieperiode
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <button
              onClick={() => onBillingPeriodChange('monthly')}
              className="p-6 rounded-2xl transition-all hover:scale-105"
              style={{
                backgroundColor: billingPeriod === 'monthly' ? '#2AC9FF' : '#F5F7FA',
                border: billingPeriod === 'monthly' ? '3px solid #2AC9FF' : '3px solid transparent'
              }}
            >
              <Calendar 
                className="w-8 h-8 mx-auto mb-3" 
                style={{ color: billingPeriod === 'monthly' ? '#FFFFFF' : '#1C2230' }}
              />
              <h4 
                className="mb-2"
                style={{ 
                  color: billingPeriod === 'monthly' ? '#FFFFFF' : '#1C2230',
                  fontWeight: 600 
                }}
              >
                Maandelijkse facturatie
              </h4>
              <p 
                className="text-sm mb-3"
                style={{ color: billingPeriod === 'monthly' ? '#FFFFFF' : '#333333', opacity: 0.8 }}
              >
                Flexibel opzegbaar
              </p>
              <p 
                className="text-2xl"
                style={{ 
                  color: billingPeriod === 'monthly' ? '#FFFFFF' : '#1C2230',
                  fontWeight: 600 
                }}
              >
                €{totalMonthly.toLocaleString('nl-NL')}/maand
              </p>
            </button>

            <button
              onClick={() => onBillingPeriodChange('yearly')}
              className="p-6 rounded-2xl transition-all hover:scale-105 relative"
              style={{
                backgroundColor: billingPeriod === 'yearly' ? '#2AC9FF' : '#F5F7FA',
                border: billingPeriod === 'yearly' ? '3px solid #2AC9FF' : '3px solid transparent'
              }}
            >
              <div 
                className="absolute -top-2 -right-2 px-3 py-1 rounded-full text-xs"
                style={{ backgroundColor: '#FF9800', color: '#FFFFFF', fontWeight: 600 }}
              >
                10% KORTING
              </div>
              <CalendarCheck 
                className="w-8 h-8 mx-auto mb-3" 
                style={{ color: billingPeriod === 'yearly' ? '#FFFFFF' : '#1C2230' }}
              />
              <h4 
                className="mb-2"
                style={{ 
                  color: billingPeriod === 'yearly' ? '#FFFFFF' : '#1C2230',
                  fontWeight: 600 
                }}
              >
                Jaarlijkse facturatie
              </h4>
              <p 
                className="text-sm mb-3"
                style={{ color: billingPeriod === 'yearly' ? '#FFFFFF' : '#333333', opacity: 0.8 }}
              >
                Bespaar €{yearlyDiscount.toLocaleString('nl-NL')} per jaar
              </p>
              <p 
                className="text-2xl"
                style={{ 
                  color: billingPeriod === 'yearly' ? '#FFFFFF' : '#1C2230',
                  fontWeight: 600 
                }}
              >
                €{totalYearly.toLocaleString('nl-NL')}/jaar
              </p>
            </button>
          </div>
        </div>

        {/* Summary Table */}
        <Card className="p-6 rounded-2xl mb-8">
          <h3 
            className="mb-6"
            style={{ color: '#1C2230', fontWeight: 600 }}
          >
            Overzicht geselecteerde items
          </h3>
          
          {items.length === 0 ? (
            <div className="text-center py-8" style={{ color: '#717182' }}>
              <p>Geen items geselecteerd</p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div 
                  key={item.id}
                  className="p-4 rounded-xl flex items-center justify-between"
                  style={{ backgroundColor: '#F5F7FA' }}
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5" style={{ color: '#2AC9FF' }} />
                    <div>
                      <p style={{ color: '#1C2230', fontWeight: 500 }}>
                        {item.name}
                      </p>
                      {item.quantity && item.quantity > 1 && (
                        <p className="text-sm" style={{ color: '#717182' }}>
                          Hoeveelheid: {item.quantity}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    {item.oneTime > 0 && (
                      <p className="text-sm" style={{ color: '#333333' }}>
                        €{(item.oneTime * (item.quantity || 1)).toLocaleString('nl-NL')} eenmalig
                      </p>
                    )}
                    {item.monthly > 0 && (
                      <p className="text-sm" style={{ color: '#333333' }}>
                        €{(item.monthly * (item.quantity || 1)).toLocaleString('nl-NL')}/maand
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Cost Breakdown */}
        <Card 
          className="p-6 rounded-2xl mb-8"
          style={{ backgroundColor: '#F5F7FA' }}
        >
          <h3 
            className="mb-4"
            style={{ color: '#1C2230', fontWeight: 600 }}
          >
            Kostenoverzicht
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span style={{ color: '#333333' }}>Eenmalige kosten:</span>
              <span style={{ color: '#1C2230', fontWeight: 600 }}>
                €{totalOneTime.toLocaleString('nl-NL')}
              </span>
            </div>
            
            {billingPeriod === 'monthly' ? (
              <>
                <div className="flex justify-between">
                  <span style={{ color: '#333333' }}>Maandelijkse kosten:</span>
                  <span style={{ color: '#1C2230', fontWeight: 600 }}>
                    €{totalMonthly.toLocaleString('nl-NL')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: '#717182' }}>Jaarlijks totaal:</span>
                  <span style={{ color: '#717182' }}>
                    €{(totalMonthly * 12).toLocaleString('nl-NL')}
                  </span>
                </div>
              </>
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
                  <span style={{ color: '#333333' }}>Jaarlijkse kosten:</span>
                  <span style={{ color: '#1C2230', fontWeight: 600 }}>
                    €{totalYearly.toLocaleString('nl-NL')}
                  </span>
                </div>
              </>
            )}
          </div>
        </Card>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            onClick={onSubmit}
            size="lg"
            className="flex-1 rounded-full"
            style={{
              backgroundColor: '#2AC9FF',
              color: '#FFFFFF'
            }}
          >
            <Mail className="w-5 h-5 mr-2" />
            Aanvraag indienen
          </Button>
          <Button
            onClick={() => window.print()}
            size="lg"
            variant="outline"
            className="flex-1 rounded-full"
          >
            <Download className="w-5 h-5 mr-2" />
            Download PDF
          </Button>
        </div>

        <p 
          className="text-center text-sm mt-6"
          style={{ color: '#717182' }}
        >
          💡 Na het indienen nemen we binnen 24 uur contact met je op
        </p>
      </div>
    </div>
  );
}
