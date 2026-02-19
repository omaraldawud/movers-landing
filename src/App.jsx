import { useState } from "react";
import "@css/App.css";
import OnboardingLayout from "@components/layout/OnboardingLayout";
import Page1 from "@pages/Page1";
import Page2 from "@pages/Page2";

const pages = [
  { id: 1, label: "Shipping AI" },
  { id: 2, label: "Explore Features" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState(1);

  const renderPage = () => {
    switch (activeTab) {
      case 1:
        return <Page1 />;
      case 2:
        return <Page2 />;
      default:
        return null;
    }
  };

  return (
    <OnboardingLayout
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      pages={pages}
    >
      {renderPage()}
    </OnboardingLayout>
  );
}
