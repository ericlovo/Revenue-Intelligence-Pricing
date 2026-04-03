import Hero from "./components/Hero";
import MarketStats from "./components/MarketStats";
import ValueProp from "./components/ValueProp";
import PricingTiers from "./components/PricingTiers";
import ValueTable from "./components/ValueTable";
import MarketPositioning from "./components/MarketPositioning";
import CallToAction from "./components/CallToAction";
import Disclaimer from "./components/Disclaimer";

export default function App() {
  return (
    <>
      <div className="fixed inset-0 grid-bg pointer-events-none" style={{ zIndex: -2 }} />
      <main className="relative z-10 max-w-5xl mx-auto px-6 md:px-12">
        <Hero />
        <div className="divider" />
        <MarketStats />
        <div className="divider" />
        <ValueProp />
        <div className="divider" />
        <PricingTiers />
        <div className="divider" />
        <ValueTable />
        <div className="divider" />
        <MarketPositioning />
        <div className="divider" />
        <CallToAction />
        <Disclaimer />
      </main>
    </>
  );
}
