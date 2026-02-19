export default function TabNavigation({ pages, activeTab, setActiveTab }) {
  return (
    <div className="bottom-bar">
      <div className="tabs">
        {pages.map((page) => (
          <div
            key={page.id}
            className={`tab ${activeTab === page.id ? "active" : ""}`}
            onClick={() => setActiveTab(page.id)}
          >
            <span className="tab-number">{page.id}.</span>
            {activeTab === page.id && (
              <span className="tab-label">{page.label}</span>
            )}
          </div>
        ))}
      </div>

      <div className="search-box">
        <input placeholder="Search the platform" />
      </div>
    </div>
  );
}
