export default function SmallRectCard({
  icon,
  text,
  iconBgClass = "",
  mainBgClass = "",
}) {
  return (
    <div className={`small-rect-card ${mainBgClass}`}>
      <div className={`icon-box ${iconBgClass}`}>{icon}</div>

      <div className="card-text">
        {Array.isArray(text)
          ? text.map((line, i) => <div key={i}>{line}</div>)
          : text}
      </div>
    </div>
  );
}
