import React from "react";
import { FaEye, FaRegBookmark, FaShareAlt, FaStar } from "react-icons/fa";

const NewsCard = ({ sinnglenews }) => {
  const {
    title,
    author,
    details,
    thumbnail_url,
    rating,
    total_view,
    tags,
  } = sinnglenews;

  // format date nicely
  const formattedDate = new Date(author.published_date).toLocaleDateString(
    "en-US",
    { year: "numeric", month: "long", day: "numeric" }
  );

  return (
    <div className="card bg-base-100 shadow-md border border-gray-200 mb-6">
      <div className="card-body p-5">
        {/* Top Section (Author + Icons) */}
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center gap-3">
            <img
              src={author.img}
              alt={author.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h3 className="font-semibold text-gray-800 text-sm">
                {author.name}
              </h3>
              <p className="text-xs text-gray-500">{formattedDate}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-gray-500">
            <FaRegBookmark className="cursor-pointer hover:text-gray-700" />
            <FaShareAlt className="cursor-pointer hover:text-gray-700" />
          </div>
        </div>

        {/* Title */}
        <h2 className="card-title text-lg font-bold text-gray-900 mb-3 leading-snug">
          {title}
        </h2>

        {/* Image */}
        <figure className="rounded-lg overflow-hidden mb-4">
          <img
            src={thumbnail_url}
            alt={title}
            className="w-full h-56 object-cover hover:scale-105 transition-transform duration-300"
          />
        </figure>

        {/* Description */}
        <p className="text-gray-700 text-sm mb-2">
          {details.slice(0, 180)}...
          <span className="text-orange-600 font-semibold cursor-pointer">
            {" "}
            Read More
          </span>
        </p>

        {/* Tags */}
        <div className="text-xs text-gray-500 mb-3">
          {tags?.length > 0 && (
            <p>
              <strong>Tags:</strong> {tags.join(", ")}
            </p>
          )}
        </div>

        {/* Footer (Rating + Views) */}
        <div className="flex justify-between items-center border-t pt-3">
          <div className="flex items-center gap-1 text-orange-500">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} className="w-4 h-4" />
            ))}
            <span className="text-gray-800 font-medium text-sm ml-1">
              {rating.number}
            </span>
          </div>

          <div className="flex items-center text-gray-600 text-sm">
            <FaEye className="mr-1" />
            <span>{total_view}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
