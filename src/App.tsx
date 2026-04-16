/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Agency from './pages/Agency';
import SalesDeck from './pages/SalesDeck';
import InternalCommunication from './pages/InternalCommunication';
import Template from './pages/Template';
import StrategyAndFinance from './pages/StrategyAndFinance';
import Portfolio from './components/Portfolio';
import RequestQuote from './components/RequestQuote';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/agency" element={<Agency />} />
        <Route path="/powerpoint-presentation/sales-deck" element={<SalesDeck />} />
        <Route path="/powerpoint-presentation/internal-communication" element={<InternalCommunication />} />
        <Route path="/powerpoint-presentation/template" element={<Template />} />
        <Route path="/powerpoint-presentation/strategy-and-finance" element={<StrategyAndFinance />} />
      </Routes>
      <Portfolio />
      <RequestQuote />
      <FAQ />
      <Footer />
    </BrowserRouter>
  );
}
