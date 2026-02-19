import FeatureCard from "@components/cards-buttons/FeatureCard";
import SmallRectCard from "@components/cards-buttons/SmallRectCard";
import { FaShip } from "react-icons/fa";

export default function Page1() {
  return (
    <>
      <div className="page-grid">
        {/* LEFT SIDE */}
        <div className="left-panel">
          <span className="badge">NEW</span>

          <h1>
            Meet your <strong>Shipping Copilot</strong>
          </h1>

          <p>
            Your AI-powered logistics assistant. Ask about routes, carriers,
            delays, or cost optimization — instantly.
          </p>

          <div className="cta-group">
            <button className="primary-btn">Start shipping</button>
            <button className="ghost-btn">Learn more</button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="right-panel ">
          <SmallRectCard
            icon={<FaShip size={20} />}
            iconBgClass="bg-primary-custom"
            text={["Track shipments", "in real-time"]}
          />
          <SmallRectCard
            icon={<FaShip size={20} />}
            iconBgClass="bg-warning-custom"
            text={["Find cheapest", "carrier instantly"]}
          />
          <SmallRectCard
            icon={<FaShip size={20} />}
            iconBgClass="bg-danger-custom"
            text={["Track shipments", "in real-time"]}
          />
        </div>
      </div>
    </>
  );
}
