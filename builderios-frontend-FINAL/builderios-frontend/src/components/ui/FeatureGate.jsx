import { useState } from 'react';
import { canAccess, upgradePrompt } from '../../utils/plans';
import useAuth from '../../hooks/useAuth';
import UpgradeModal from './UpgradeModal';

/**
 * Usage:
 *   <FeatureGate feature="ai_decisions">
 *     <AIDecisionsContent />
 *   </FeatureGate>
 */
const FeatureGate = ({ feature, children }) => {
  const { user } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const allowed = canAccess(user?.plan, feature);

  if (allowed) return children;

  return (
    <>
      <div className="relative">
        {/* Blurred locked content */}
        <div style={{ filter: 'blur(4px)', pointerEvents: 'none', userSelect: 'none', opacity: 0.4 }}>
          {children}
        </div>
        {/* Lock overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-xl"
          style={{ background: 'rgba(5,5,11,.7)', backdropFilter: 'blur(2px)' }}>
          <span className="text-3xl">◇</span>
          <p className="text-sm font-semibold text-slate-200">{upgradePrompt(feature)}</p>
          <button
            onClick={() => setShowModal(true)}
            className="px-5 py-2 rounded-lg text-sm font-semibold text-black transition-all hover:scale-105"
            style={{ background: '#00cfff' }}>
            Upgrade to Pro
          </button>
        </div>
      </div>
      <UpgradeModal isOpen={showModal} onClose={() => setShowModal(false)} feature={feature} />
    </>
  );
};

export default FeatureGate;
