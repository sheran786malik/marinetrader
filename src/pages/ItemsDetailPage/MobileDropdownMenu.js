import React, { useEffect, useState } from "react";
import { getOneAdvert } from "../../utils/fetch/fetchData";
import ItemOverview from "./ItemOverview";
import { FaCheck } from "react-icons/fa";
import DropdownSpecifications from "./MobileDropdownMenu/DropdownSpecifications";
import DropdownOverview from "./MobileDropdownMenu/DropdownOverview";
import ItemVideos from "./ItemVideos";

const MobileDropdownMenu = ({ advert, title }) => {
  const {
    category,
    type,
    model,
    length,
    trailers,
    year,
    condition,
    make,
    service_history,
    hours,
    color,
    passenger,
    tags,
    description,
    hull_material,
    country,
    hull_shape,
    price_type,
    depth,
    engine_count,
    selected_engine,
    keel_type,
    displacement,
    capacity,
    vessel_name,
    vessel_type,
    discount_id,
    currency_id,
    tax_id,
    hin_number,
    registration,
    registry_number,
    port,
    dead_rise,
    dry_weight,
    maximum_speed,
    cruising_speed,
    economy,
    water_tanks,
    water_tanks_capacity,
    fuel_tanks,
    fuel_tanks_capacity,
    holding_tanks,
    holding_tanks_capacity,
    finance_avalailable,
    warranty,
    water_test_facility,
    part_exchange_available,
    discount,
    status,
    advert_status,
    spotlight_status,
    expire_date,
    view,
    created_at,
    ///get info from here
    modifications,
    accessories,
    features,
    conveniences,
  } = Object(advert);
  console.log("Advert" + JSON.stringify(advert));

  const [isOpen, setIsOpen] = useState(false);
  //   const [advert, setAdvert] = useState(null); // Initially set to null
  const [loading, setLoading] = useState(true); // Start with loading state
  const [refresh, setRefresh] = useState(false);

  const handleClick = () => {
    setIsOpen(!isOpen);
  };

  // Destructuring with default values to avoid errors

  const content = // Function to define menu content
    (
      <div>
        <p>This is the information you want to display in the menu.</p>
        {/* You can add more content or components here */}
      </div>
    );

  const arrowIcon = isOpen ? "▲" : "▼"; // Dynamic arrow based on isOpen state

  return (
    <div className="menu-container mt-2">
      <div className="w-full flex items-center justify-between bg-[#0D1A8B] text-white px-4 py-2 rounded">
        <p>  {title} </p>
      <button
        onClick={handleClick}
      >
        {arrowIcon}
      </button>

      </div>
      

      {title == "Overview" &&
        isOpen && // Render only if open and advert data exists
        (loading ? ( // Display loading indicator while fetching
          <DropdownOverview advert={advert} />
        ) : (
          <div className="menu-dropdown flex mt-2">Loading...</div>
        ))}

      {title === "Specifications" &&
        isOpen && // Specifications section with loading and empty data handling
        (loading ? (
          <DropdownSpecifications advert={advert} />
        ) : (
          <div className="menu-dropdown flex mt-2">
            {advert?.modifications?.length === 0 || null && (
              <p>Information not available</p>
            )}
            {advert?.modifications?.length > 0 && (
              <DropdownSpecifications advert={advert} />
            )}
          </div>
        ))}

      {title == "Video" &&
        isOpen && // Render only if open and advert data exists
        (loading ? ( // Display loading indicator while fetching
          <ItemVideos advert={advert} />
        ) : (
          <div className="menu-dropdown flex mt-2">Loading...</div>
        ))}
    </div>
  );
};

export default MobileDropdownMenu;
