
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Eye, Trash2, Download } from "lucide-react";

export const ConsentManager = () => {
  const [consents, setConsents] = useState([
    {
      id: 1,
      provider: 'HDFC Bank',
      type: 'Bank Account',
      status: 'Active',
      grantedDate: '2024-01-15',
      expiryDate: '2024-07-15'
    },
    {
      id: 2,
      provider: 'SBI Mutual Fund',
      type: 'Investment',
      status: 'Active',
      grantedDate: '2024-01-10',
      expiryDate: '2024-07-10'
    },
    {
      id: 3,
      provider: 'ICICI Prudential',
      type: 'Insurance',
      status: 'Active',
      grantedDate: '2024-01-20',
      expiryDate: '2024-07-20'
    }
  ]);

  const revokeConsent = (id: number) => {
    setConsents(consents.map(consent => 
      consent.id === id ? { ...consent, status: 'Revoked' } : consent
    ));
  };

  return (
    <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Shield className="h-5 w-5 text-emerald-600" />
          Data Consent Management
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {consents.map((consent) => (
            <div key={consent.id} className="border border-slate-200 rounded-lg p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-semibold text-slate-800">{consent.provider}</h4>
                  <p className="text-sm text-slate-600">{consent.type}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  consent.status === 'Active' 
                    ? 'bg-emerald-100 text-emerald-700' 
                    : 'bg-red-100 text-red-700'
                }`}>
                  {consent.status}
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm text-slate-600 mb-3">
                <div>
                  <span className="font-medium">Granted:</span> {consent.grantedDate}
                </div>
                <div>
                  <span className="font-medium">Expires:</span> {consent.expiryDate}
                </div>
              </div>

              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="flex-1">
                  <Eye className="h-4 w-4 mr-1" />
                  View Details
                </Button>
                {consent.status === 'Active' && (
                  <Button 
                    size="sm" 
                    variant="destructive" 
                    onClick={() => revokeConsent(consent.id)}
                    className="flex-1"
                  >
                    <Trash2 className="h-4 w-4 mr-1" />
                    Revoke
                  </Button>
                )}
              </div>
            </div>
          ))}

          <div className="border-t pt-4 mt-6">
            <Button className="w-full" variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Download My Data
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
