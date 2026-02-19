import FeatureCard from "@components/cards-buttons/FeatureCard";

export default function Page2() {
  return (
    <div className="page-grid">
      <div className="left-panel">
        <h1>
          Explore the <strong>latest features</strong> in ShipFlow
        </h1>
        <p>
          Our shipping SaaS introduces automation, tracking intelligence, and
          predictive cost optimization.
        </p>

        <button className="primary-btn">More features</button>
      </div>

      <div className="right-panel">
        <FeatureCard title="Smart Routing" />
        <FeatureCard title="AI Cost Estimator" />
        <FeatureCard title="Fraud Detection" />
      </div>
    </div>
  );
}
