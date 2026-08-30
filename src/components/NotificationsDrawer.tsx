import React from 'react';
import {
  X,
  Bell,
  CheckCircle2,
  AlertTriangle,
  FileText,
  CreditCard,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useT } from '../i18n/translations';

interface NotificationsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTransactionId?: (txId: string) => void;
}

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({
  isOpen,
  onClose,
  onSelectTransactionId,
}) => {
  const { notifications, markNotificationRead, language } = useApp();
  const t = useT(language);

  if (!isOpen) return null;

  const notifIcons: Record<string, any> = {
    OFFER_RECEIVED: Layers,
    OFFER_ACCEPTED: CheckCircle2,
    STAGE_UPDATE: FileText,
    WEIGHMENT_READY: CheckCircle2,
    INVOICE_ISSUED: FileText,
    PAYMENT_COMPLETED: CreditCard,
    DISPUTE_RAISED: AlertTriangle,
    RATE_ALERT: Bell,
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-sm animate-in fade-in">
      <div className="bg-slate-900 border-l border-slate-800 w-full max-w-md h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-200">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-amber-400" />
            <h3 className="font-bold text-slate-100 text-base">
              Live Trade Alerts & Notifications
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {notifications.length === 0 ? (
            <div className="p-8 text-center text-slate-500 text-xs">
              No notifications at the moment.
            </div>
          ) : (
            notifications.map((notif) => {
              const Icon = notifIcons[notif.type] || Bell;
              return (
                <div
                  key={notif.id}
                  onClick={() => {
                    markNotificationRead(notif.id);
                    if (notif.actionUrl && onSelectTransactionId) {
                      onSelectTransactionId(notif.actionUrl);
                      onClose();
                    }
                  }}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer space-y-1.5 ${
                    !notif.isRead
                      ? 'bg-amber-950/20 border-amber-500/40 ring-1 ring-amber-500/20'
                      : 'bg-slate-950/60 border-slate-800 text-slate-400'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="p-1 rounded bg-slate-800 text-amber-400">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <h4
                        className={`text-xs font-bold ${
                          !notif.isRead ? 'text-slate-100' : 'text-slate-300'
                        }`}
                      >
                        {notif.title}
                      </h4>
                    </div>

                    <span className="text-[10px] text-slate-500">{notif.timestamp}</span>
                  </div>

                  <p className="text-xs text-slate-300 pl-7">{notif.message}</p>

                  {notif.actionUrl && (
                    <div className="pl-7 pt-1 flex items-center gap-1 text-[11px] text-amber-400 font-semibold">
                      <span>View details</span>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 text-center">
          <button
            onClick={onClose}
            className="w-full py-2 rounded-xl bg-slate-800 text-slate-300 font-semibold text-xs hover:bg-slate-700"
          >
            Close Alerts
          </button>
        </div>
      </div>
    </div>
  );
};
