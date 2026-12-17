import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const Breadcrumbs = ({ items, light = false, className = "" }) => {
  const mutedText = light ? "text-white/80" : "text-gray-600";
  const currentText = light ? "text-white" : "text-brand";
  const hoverText = light ? "hover:text-white" : "hover:text-brand";

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className={`flex flex-wrap items-center gap-2 text-sm ${mutedText}`}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={item.label} className="flex items-center gap-2">
              {isLast || !item.to ? (
                <span aria-current={isLast ? "page" : undefined} className={`font-medium ${currentText}`}>
                  {item.label}
                </span>
              ) : (
                <Link to={item.to} className={`${hoverText} hover:underline`}>
                  {item.label}
                </Link>
              )}

              {!isLast && <ChevronRight size={14} aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
