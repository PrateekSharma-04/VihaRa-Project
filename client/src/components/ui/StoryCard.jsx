import { Link } from "react-router-dom";
import ImageWithFallback from "../common/ImageWithFallback";

const StoryCard = ({ to, image, category, title, description }) => {
  return (
    <Link
      to={to}
      className="group bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col h-full transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-xl"
    >
      {/* Image */}
      <div className="h-[220px] overflow-hidden">
        <ImageWithFallback
          src={image}
          alt={title}
          name={category}
          width={400}
          height={220}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Category */}
        <span className="text-xs font-semibold tracking-wide uppercase bg-sand text-brand px-3 py-1 rounded-full w-fit mb-3">
          {category}
        </span>

        {/* Title */}
        <h3 className="text-xl font-semibold text-brand mb-3 leading-snug">
          {title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed flex-grow">
          {description}
        </p>

        {/* Read More */}
        <span className="mt-6 flex items-center text-brand font-medium transition-colors duration-300 group-hover:text-accent">
          Read More
          <span aria-hidden="true" className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>
    </Link>
  );
};

export default StoryCard;
