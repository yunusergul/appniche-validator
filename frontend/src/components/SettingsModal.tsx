import React, { useState } from 'react';
import { SettingsStatus } from '../types';
import { saveAppleAdsCredentials } from '../services/api';
import { X, Key, ShieldCheck, Check, AlertCircle, Loader2, Info } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: SettingsStatus | null;
  onSettingsUpdated: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onSettingsUpdated
}) => {
  const [clientId, setClientId] = useState('');
  const [teamId, setTeamId] = useState('');
  const [keyId, setKeyId] = useState('');
  const [privateKeyPem, setPrivateKeyPem] = useState('');
  const [orgId, setOrgId] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ text: string; isError: boolean } | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setStatusMessage(null);
    try {
      const res = await saveAppleAdsCredentials({
        client_id: clientId || undefined,
        team_id: teamId || undefined,
        key_id: keyId || undefined,
        private_key_pem: privateKeyPem || undefined,
        org_id: orgId || undefined
      });
      setStatusMessage({
        text: res.message || 'Ayarlar güncellendi',
        isError: !res.is_authenticated
      });
      onSettingsUpdated();
    } catch (err: any) {
      setStatusMessage({
        text: err.message || 'Kayıt sırasında hata oluştu',
        isError: true
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl glass-panel rounded-2xl p-6 sm:p-8 shadow-2xl border border-slate-700/80 max-h-[90vh] overflow-y-auto">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-3 pb-6 border-b border-slate-800">
          <div className="p-2.5 rounded-xl bg-blue-600/20 text-blue-400 border border-blue-500/30">
            <Key className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Apple Search Ads API v5 Ayarları</h3>
            <p className="text-xs text-slate-400">
              Canlı Apple Search Ads Popularity & Search Terms raporlarını bağlayın
            </p>
          </div>
        </div>

        {/* Info banner */}
        <div className="my-5 p-4 rounded-xl bg-blue-950/30 border border-blue-500/30 text-xs text-slate-300 leading-relaxed flex items-start space-x-3">
          <Info className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
          <div>
            <strong className="text-blue-300 block mb-1">Otomatik ASO & Search Ads Modu:</strong>
            API anahtarı girmediğinizde sistem, Apple'ın 5-100 popülerlik modelini ve iTunes Storefront API'sini simüle eden akıllı analiz motorunu otomatik olarak kullanır. Canlı Apple Search Ads hesabınız varsa aşağıdaki bilgileri girerek doğrudan Apple API'sini bağlayabilirsiniz.
          </div>
        </div>

        {statusMessage && (
          <div
            className={`p-3 rounded-xl mb-4 text-xs font-medium flex items-center space-x-2 ${
              statusMessage.isError
                ? 'bg-amber-950/40 text-amber-300 border border-amber-500/30'
                : 'bg-emerald-950/40 text-emerald-300 border border-emerald-500/30'
            }`}
          >
            {statusMessage.isError ? <AlertCircle className="h-4 w-4 shrink-0" /> : <Check className="h-4 w-4 shrink-0" />}
            <span>{statusMessage.text}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Client ID (iss)
              </label>
              <input
                type="text"
                value={clientId}
                onChange={(e) => setClientId(e.target.value)}
                placeholder="SEARCHADS.xxxxxxxx-xxxx..."
                className="w-full px-3 py-2 text-xs bg-slate-900/90 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Team ID (sub)
              </label>
              <input
                type="text"
                value={teamId}
                onChange={(e) => setTeamId(e.target.value)}
                placeholder="SEARCHADS.xxxxxxxx-xxxx..."
                className="w-full px-3 py-2 text-xs bg-slate-900/90 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Key ID (kid)
              </label>
              <input
                type="text"
                value={keyId}
                onChange={(e) => setKeyId(e.target.value)}
                placeholder="xxxxxxxx-xxxx-xxxx..."
                className="w-full px-3 py-2 text-xs bg-slate-900/90 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Organization ID (X-AP-Context)
              </label>
              <input
                type="text"
                value={orgId}
                onChange={(e) => setOrgId(e.target.value)}
                placeholder="12345678"
                className="w-full px-3 py-2 text-xs bg-slate-900/90 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Private Key PEM (.p8 Dosyası İçeriği)
            </label>
            <textarea
              rows={4}
              value={privateKeyPem}
              onChange={(e) => setPrivateKeyPem(e.target.value)}
              placeholder="-----BEGIN EC PRIVATE KEY-----&#10;MHcCAQEE...&#10;-----END EC PRIVATE KEY-----"
              className="w-full px-3 py-2 text-xs font-mono bg-slate-900/90 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors cursor-pointer"
            >
              Kapat
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-all shadow-md shadow-blue-500/25 flex items-center space-x-1.5 cursor-pointer disabled:opacity-50"
            >
              {isSaving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              <span>{isSaving ? 'Doğrulanıyor...' : 'Kaydet ve Doğrula'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
