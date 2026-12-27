import React from 'react';
import {
  LayoutDashboard,
  Users,
  UtensilsCrossed,
  Calendar,
  Apple,
  Pill,
  Settings,
  Heart,
  ChevronRight,
  LogOut,
  Download,
  Sparkles,
  Crown,
  Zap,
  AlertTriangle
} from 'lucide-react';
import { usePWAInstall } from '../../services/pwa';
import { InstallAppModal } from '../modals/InstallAppModal';
import type { ClinicProfile, User } from '../../types';
import type { SubscriptionStatus } from '../../services/subscription';

export type NavTab = 
  | 'dashboard' 
  | 'patients' 
  | 'diet_planner' 
  | 'schedule' 
  | 'foods' 
  | 'supplements' 
  | 'settings';

interface SidebarProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  clinicProfile: ClinicProfile;
  currentUser?: User | null;
  onLogout?: () => void;
  supabaseConnected?: boolean;
  onOpenSqlModal?: () => void;
  subscriptionStatus?: SubscriptionStatus;
  onOpenSubscriptionModal?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  clinicProfile,
  currentUser,
  onLogout,
  subscriptionStatus,
  onOpenSubscriptionModal,
}) => {
  const { isInstallable, installPWA, isInstalled } = usePWAInstall();
  const [isInstallModalOpen, setIsInstallModalOpen] = React.useState(false);
  const menuItems: { id: NavTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'patients', label: 'Pacientes & Prontuários', icon: <Users className="w-5 h-5" /> },
    { id: 'diet_planner', label: 'Montador de Dietas', icon: <UtensilsCrossed className="w-5 h-5" />, badge: 'TACO & API' },
    { id: 'schedule', label: 'Agenda de Consultas', icon: <Calendar className="w-5 h-5" /> },
    { id: 'foods', label: 'Tabela de Alimentos', icon: <Apple className="w-5 h-5" /> },
    { id: 'supplements', label: 'Suplementação', icon: <Pill className="w-5 h-5" /> },
    { id: 'settings', label: 'Configurações', icon: <Settings className="w-5 h-5" /> },
  ];

  const displayName = currentUser?.name || clinicProfile.nutritionistName || 'Nutricionista';
  const crn = clinicProfile.crn || 'Clínica & Consultório';

  // Compute initials
  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join('');

  return (
    <aside className="hidden lg:flex w-64 bg-white border-r border-slate-200 flex-col h-screen fixed left-0 top-0 z-30 shadow-sm overflow-hidden">
      {/* Subtle Fresh Fruits Background + Soft Frosted Filter */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-45 saturate-[1.08]"
        style={{ backgroundImage: "url('/images/sidebar-fruits-bg.webp')" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/78 via-white/72 to-white/64 backdrop-blur-[1.5px]"
      />

      {/* Brand Header */}
      <div className="relative z-10 p-5 border-b border-slate-200/70 flex items-center gap-3 bg-white/55 backdrop-blur-xs">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-500 via-pink-500 to-emerald-500 flex items-center justify-center text-white shadow-md shadow-pink-500/20 shrink-0">
          <Heart className="w-5 h-5 fill-white" />
        </div>
        <div className="min-w-0">
          <h1 className="font-extrabold text-slate-800 text-sm tracking-tight leading-tight">
            NutriPlan Pro
          </h1>
          <p className="text-xs font-bold text-emerald-600 mt-0.5 truncate">
            Gestão Nutricional
          </p>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="relative z-10 flex-1 p-3 space-y-1 overflow-y-auto">
        <div className="px-3 py-2 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
          Menu Principal
        </div>

        {menuItems.map((item) => {
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-emerald-50/95 text-emerald-800 shadow-sm border border-emerald-200/80 font-semibold backdrop-blur-xs'
                  : 'text-slate-700 hover:bg-white/80 hover:text-slate-900 hover:shadow-2xs'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={isActive ? 'text-emerald-600' : 'text-slate-500'}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </div>
              {item.badge ? (
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100/90 text-emerald-800">
                  {item.badge}
                </span>
              ) : isActive ? (
                <ChevronRight className="w-4 h-4 text-emerald-500 opacity-70" />
              ) : null}
            </button>
          );
        })}

        {/* PWA Install Card */}
        {!isInstalled && (
          <div className="pt-2 px-1">
            <button
              onClick={async () => {
                if (isInstallable) {
                  const ok = await installPWA();
                  if (!ok) setIsInstallModalOpen(true);
                } else {
                  setIsInstallModalOpen(true);
                }
              }}
              className="w-full flex items-center justify-between p-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-xs shadow-md shadow-emerald-600/20 hover:from-emerald-700 hover:to-teal-700 active:scale-95 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                <span>Instalar Aplicativo</span>
              </div>
              <Sparkles className="w-3.5 h-3.5 opacity-80" />
            </button>
          </div>
        )}
      </nav>

      <InstallAppModal
        isOpen={isInstallModalOpen}
        onClose={() => setIsInstallModalOpen(false)}
      />

      {/* Subscription Card */}
      {subscriptionStatus && (
        <div className="relative z-10 pt-2">
          {subscriptionStatus.isPro ? (
            <div className="mx-3 mb-2 p-2.5 rounded-xl bg-amber-50/92 backdrop-blur-xs border border-amber-300/80 flex items-center justify-between shadow-2xs">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-amber-400 text-slate-950 flex items-center justify-center shadow-xs">
                  <Crown className="w-3.5 h-3.5 fill-current" />
                </div>
                <span className="text-xs font-black text-amber-900">NutriPlan PRO</span>
              </div>
              <span className="text-[10px] font-bold text-amber-700 bg-amber-100/80 px-1.5 py-0.5 rounded">Ativo</span>
            </div>
          ) : subscriptionStatus.isExpired ? (
            <div
              onClick={onOpenSubscriptionModal}
              className="mx-3 mb-2 p-3 rounded-2xl bg-rose-50/95 backdrop-blur-xs border border-rose-200 hover:border-rose-300 transition-all cursor-pointer shadow-2xs group"
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-rose-800">
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                  <span>Teste Encerrado</span>
                </div>
              </div>
              <p className="text-[11px] text-rose-600 mb-2">Desbloqueie pacientes e dietas ilimitadas.</p>
              <button
                type="button"
                className="w-full py-1.5 bg-rose-600 group-hover:bg-rose-700 text-white rounded-lg text-xs font-bold shadow-xs transition-colors"
              >
                Ativar NutriPlan Pro
              </button>
            </div>
          ) : (
            <div
              onClick={onOpenSubscriptionModal}
              className="mx-3 mb-2 p-3 rounded-2xl bg-white/90 backdrop-blur-xs border border-emerald-200/80 hover:border-emerald-300 transition-all cursor-pointer shadow-2xs group"
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                  <Zap className="w-3.5 h-3.5 text-amber-500 fill-current" />
                  <span>Teste Gratuito</span>
                </div>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                  {subscriptionStatus.daysRemaining}d restantes
                </span>
              </div>

              <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden mb-2">
                <div
                  className="bg-emerald-600 h-full rounded-full transition-all"
                  style={{ width: `${Math.min(100, (subscriptionStatus.currentPatientCount / 5) * 100)}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-500 font-medium">{subscriptionStatus.currentPatientCount}/5 pacientes</span>
                <span className="text-emerald-700 font-bold group-hover:underline flex items-center gap-0.5">
                  <span>Assinar Pro</span>
                  <ChevronRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* User Mini Profile & Logout */}
      <div className="relative z-10 p-3 border-t border-slate-200/70 bg-white/85 backdrop-blur-md flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center text-xs font-bold shadow-xs shrink-0">
            {initials || 'NC'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-slate-800 truncate" title={displayName}>
              {displayName}
            </p>
            <p className="text-[10px] text-slate-500 truncate">{currentUser?.email || crn}</p>
          </div>
        </div>

        {onLogout && (
          <button
            type="button"
            onClick={onLogout}
            title="Sair da Conta"
            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer shrink-0"
          >
            <LogOut className="w-4 h-4" />
          </button>
        )}
      </div>
    </aside>
  );
};
