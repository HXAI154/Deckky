import React from 'react';
import StrategyAndFinanceHero from '../components/StrategyAndFinanceHero';
import StrategyAndFinanceMedia from '../components/StrategyAndFinanceMedia';
import StrategyAndFinanceFeatures from '../components/StrategyAndFinanceFeatures';

export default function StrategyAndFinance() {
  return (
    <main className="bg-[#050814] min-h-screen">
      <StrategyAndFinanceHero />
      <StrategyAndFinanceMedia />
      <StrategyAndFinanceFeatures />
    </main>
  );
}
