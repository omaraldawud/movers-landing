import TabNavigation from "./TabNavigation";

export default function OnboardingLayout({
  children,
  activeTab,
  setActiveTab,
  pages,
}) {
  return (
    <div className="app-container">
      <div className="content-wrapper">{children}</div>

      <TabNavigation
        pages={pages}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
    </div>
  );
}
