import { Card } from "antd";
import { useLocation } from "react-router-dom";
import "./style.css";

const formatSlug = (value: string) =>
  value
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

const SectionTabContent = () => {
  const location = useLocation();
  const segments = location.pathname.split("/").filter(Boolean);
  const pageSlug = segments[0] || "section";
  const tabSlug = segments[1] || "tab";

  return (
    <div className="analytics-container">
      <h3>{formatSlug(pageSlug)}</h3>
      <Card>
        <h4>{formatSlug(tabSlug)}</h4>
        <p>This is a real routed tab view for layout and permission testing.</p>
      </Card>
    </div>
  );
};

export default SectionTabContent;
