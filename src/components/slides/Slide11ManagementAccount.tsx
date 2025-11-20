import { ShieldCheck, CheckCircle, Users } from "lucide-react";

interface Slide11ManagementAccountProps {
  isAdded: boolean;
  onToggle: () => void;
}

export function Slide11ManagementAccount({ isAdded, onToggle }: Slide11ManagementAccountProps) {
  return (
    <div className="h-full flex flex-col justify-center px-8 py-12">
      <div className="max-w-3xl mx-auto w-full">
        <div className="flex items-start gap-4 mb-8">
          <div 
            className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: '#2AC9FF' }}
          >
            <ShieldCheck className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-3xl mb-2" style={{ color: '#1C2230', fontWeight: 600 }}>
              Beheer & toegang
            </h2>
            <p style={{ color: '#333333' }}>
              Inbegrepen in de Platform Hosting License
            </p>
          </div>
        </div>

        <div 
          className="p-8 rounded-2xl mb-6"
          style={{ backgroundColor: '#E8F5E9' }}
        >
          <div className="flex items-start gap-4 mb-6">
            <CheckCircle className="w-8 h-8 flex-shrink-0" style={{ color: '#2AC9FF' }} />
            <div>
              <h3 className="mb-3" style={{ color: '#1C2230', fontWeight: 600 }}>
                Beheeraccounts zijn inbegrepen
              </h3>
              <p style={{ color: '#333333' }}>
                Beheeraccounts en basis-beheerfunctionaliteit zijn onderdeel van de <strong>Platform Hosting License</strong>. Je betaalt hier dus niets extra voor.
              </p>
            </div>
          </div>
        </div>

        <div 
          className="p-8 rounded-2xl mb-6"
          style={{ backgroundColor: '#F5F7FA' }}
        >
          <h3 className="mb-6" style={{ color: '#1C2230', fontWeight: 600 }}>
            Wat kun je met beheeraccounts?
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div 
              className="p-6 rounded-xl flex items-start gap-3"
              style={{ backgroundColor: '#FFFFFF' }}
            >
              <Users className="w-6 h-6 flex-shrink-0" style={{ color: '#2AC9FF' }} />
              <div>
                <h4 className="mb-2" style={{ color: '#1C2230', fontWeight: 600 }}>
                  Gebruikers beheren
                </h4>
                <p className="text-sm" style={{ color: '#717182' }}>
                  Direct gebruikers toevoegen en verwijderen
                </p>
              </div>
            </div>

            <div 
              className="p-6 rounded-xl flex items-start gap-3"
              style={{ backgroundColor: '#FFFFFF' }}
            >
              <ShieldCheck className="w-6 h-6 flex-shrink-0" style={{ color: '#2AC9FF' }} />
              <div>
                <h4 className="mb-2" style={{ color: '#1C2230', fontWeight: 600 }}>
                  Rechten en rollen
                </h4>
                <p className="text-sm" style={{ color: '#717182' }}>
                  SSO en gedetailleerde toegangscontrole
                </p>
              </div>
            </div>

            <div 
              className="p-6 rounded-xl flex items-start gap-3"
              style={{ backgroundColor: '#FFFFFF' }}
            >
              <CheckCircle className="w-6 h-6 flex-shrink-0" style={{ color: '#2AC9FF' }} />
              <div>
                <h4 className="mb-2" style={{ color: '#1C2230', fontWeight: 600 }}>
                  Minder frictie
                </h4>
                <p className="text-sm" style={{ color: '#717182' }}>
                  Snellere adoptie in de organisatie
                </p>
              </div>
            </div>

            <div 
              className="p-6 rounded-xl flex items-start gap-3"
              style={{ backgroundColor: '#FFFFFF' }}
            >
              <Users className="w-6 h-6 flex-shrink-0" style={{ color: '#2AC9FF' }} />
              <div>
                <h4 className="mb-2" style={{ color: '#1C2230', fontWeight: 600 }}>
                  Volledige controle
                </h4>
                <p className="text-sm" style={{ color: '#717182' }}>
                  Zelf bepalen wie toegang heeft
                </p>
              </div>
            </div>
          </div>
        </div>

        <div 
          className="p-6 rounded-2xl"
          style={{ backgroundColor: '#2AC9FF' }}
        >
          <p className="text-white text-center">
            <strong>✓ Beheeraccounts:</strong> Standaard inbegrepen in de Platform Hosting License (€150/maand)
          </p>
        </div>
      </div>
    </div>
  );
}
