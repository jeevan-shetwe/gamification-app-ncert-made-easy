import React, { useEffect, useState } from 'react';
import { Gift, Lock, Unlock, Zap, Shield, Star, Award, Info, Moon, Palette, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../../../api/axios';
import toast from 'react-hot-toast';

const Rewards = ({ progress, refreshProgress }) => {
  const coins = progress?.coins || 0;
  const ownedBadges = progress?.badges?.map(b => b.id) || [];

  const [badges, setBadges] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBadges = async () => {
      try {
        const res = await api.get('/student/badges');
        if (res.data.success) {
          setBadges(res.data.data);
        }
      } catch (error) {
        console.error('Error fetching badges', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBadges();
  }, []);

  const handlePurchaseBadge = async (badgeId) => {
    try {
      const res = await api.post('/student/purchase-badge', { badgeId });
      if (res.data.success) {
        toast.success('Badge purchased successfully!');
        if (refreshProgress) refreshProgress();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to purchase badge');
    }
  };

  // Themes removed from rewards store

  if (loading) {
    return <div className="text-center py-5"><div className="spinner-border text-primary" role="status"></div></div>;
  }

  return (
    <div className="container py-5">
      {/* How to Earn Card */}
      <div className="alert alert-info d-flex align-items-center mb-4 border-0 shadow-sm" style={{ backgroundColor: 'rgba(59, 130, 246, 0.1)', color: '#1d4ed8' }}>
        <Info className="me-3 flex-shrink-0" size={30} />
        <div>
          <h5 className="mb-1 fw-bold">How to earn XP & Coins?</h5>
          <p className="mb-0 small">
            Completing Chapter Activities grants you both <strong>XP</strong> and <strong>Coins</strong>! 
            XP increases your Account Level and Leaderboard rank, while Coins can be spent here in the Rewards Store to buy Badges and Themes.
          </p>
        </div>
      </div>

      <div className="d-flex justify-content-between align-items-center mb-5">
        <div>
          <h2 className="mb-1 d-flex align-items-center fw-bold">
            <Gift className="me-3 text-primary" size={32} /> Rewards Store
          </h2>
          <p className="text-muted mb-0">Spend your hard-earned coins on exclusive items.</p>
        </div>
        <div className="glass-panel px-4 py-2 d-flex align-items-center">
          <span className="fw-bold fs-4 me-2">{coins}</span>
          <span className="text-warning fw-bold">Coins</span>
        </div>
      </div>

      {/* Themes removed from store */}

      {/* Badges Section */}
      <h3 className="mb-4 d-flex align-items-center">
        <Shield className="me-2 text-primary" /> Profile Badges
      </h3>
      <div className="row g-4">
        {badges.map((badge, index) => {
          const isOwned = ownedBadges.includes(badge.id);
          const canAfford = coins >= badge.coin_cost;

          return (
            <div key={badge.id} className="col-md-6 col-lg-4">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className="glass-panel p-4 h-100 d-flex flex-column position-relative overflow-hidden">
                <div className="position-absolute top-0 start-0 w-100" style={{ height: '4px', backgroundColor: '#3b82f6' }}></div>
                
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div className="p-3 rounded-circle bg-primary bg-opacity-10 text-primary">
                    <span className="fs-3">{badge.icon || '🏅'}</span>
                  </div>
                  {!isOwned && (
                    <div className="d-flex align-items-center fw-bold fs-5 px-3 py-1 rounded-pill" style={{ backgroundColor: canAfford ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)', color: canAfford ? '#10b981' : '#ef4444' }}>
                      {badge.coin_cost} Coins
                    </div>
                  )}
                </div>

                <h4 className="fw-bold mb-2">{badge.badge_name}</h4>
                <p className="text-muted small mb-4 flex-grow-1">{badge.description}</p>

                {isOwned ? (
                  <button className="btn btn-success w-100 fw-bold d-flex justify-content-center align-items-center gap-2" disabled>
                    <CheckCircle size={18} /> Owned
                  </button>
                ) : (
                  <button className={`btn w-100 fw-bold d-flex justify-content-center align-items-center gap-2 ${canAfford ? 'btn-primary' : 'btn-light text-muted'}`} disabled={!canAfford} onClick={() => handlePurchaseBadge(badge.id)}>
                    {canAfford ? <><Unlock size={18} /> Buy Badge</> : <><Lock size={18} /> Not Enough Coins</>}
                  </button>
                )}
              </motion.div>
            </div>
          );
        })}
        {badges.length === 0 && <p className="text-muted">No badges available at the moment.</p>}
      </div>
    </div>
  );
};

export default Rewards;
