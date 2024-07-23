import React, { useContext } from "react";
import { FaCheck } from "react-icons/fa";
import { Link } from "react-router-dom";
import { AuthContext } from "../../Context/AuthContext";
import {
  boatHomeIcon,
  commercialIcon,
  fishingIcon,
  jetskiIcon,
  motorYachtIcon,
  nonMotorIcon,
  ribIcon,
  sailboatIcon,
  smallcraftIcon,
} from '../../assets';
import { ReactSVG } from "react-svg";
const CurrentSubscription = ({
  packageName,
  featuresArray,
  categories,
  expiry_date,
  setHasSubscription,
  id,
  subscription_plan_id,
}) => {
  console.log("🚀 ~ categories:", categories)
  const dynamicClasses =
    packageName == "Broker plus" || packageName == "Dealer plus"
      ? "border-[#36B37E] text-[#36B37E] "
      : "border-[#FFB800] text-[#FFB800]";

  const { dispatch, selectedCategory } = useContext(AuthContext);

  
  const categoryIcons = {
    jetski: jetskiIcon,
    'boat-home': boatHomeIcon,
    commercial: commercialIcon,
    yacht: motorYachtIcon,
    'sail-boat': sailboatIcon,
    'small-craft': smallcraftIcon,
    fishing: fishingIcon,
    rib: ribIcon,
    'non-motor': nonMotorIcon,
  };

  const getCategoryIcon = category => {
    const beforeInjection = svg => {
      const paths = svg.querySelectorAll('path');

      paths.forEach(path => {
        path.setAttribute('fill', '#0D1A8B');
      });
    };
    return (
      <ReactSVG
        src={categoryIcons[category]}
        beforeInjection={beforeInjection}
      />
    );
  };

  // Map features to text descriptions
  const mapFeaturesToText = (features) => {
    const featureText = {
      customer_reviews:
        features.customer_reviews === "yes" ? "Customer Reviews" : null,
      virtual_showroom:
        features.virtual_showroom === "yes" ? "Virtual Showroom" : null,
      search_result_boost:
        features.search_result_boost > 0
          ? `${features.search_result_boost}x Search Results Boost`
          : null,
      website_link: features.website_link === "yes" ? "Website Link" : null,
      picture_gallery:
        features.picture_gallery === "yes" ? "Picture Gallery" : null,
      promotional_discount:
        features.promotional_discount === "yes"
          ? "Enables Promotional Discount Offers"
          : null,
      company_profile:
        features.company_profile === "yes" ? "Company Profile" : null,
      listings_in_business:
        features.listings_in_business > 0
          ? `${features.listings_in_business}x Listings in Business Plus+ Directory`
          : null,
      premium_per_month:
        features.premium_per_month > 0
          ? `${features.premium_per_month} Ads/Month`
          : null,
    };

    // Filter out null values (for features that should not be displayed)
    return Object.values(featureText).filter((text) => text !== null);
  };

  return (
    <div
      className={`bg-white shadow-[7px] px-5 py-4 border-l-4 ${dynamicClasses}`}
    >
      <div className="flex sm:flex-row sm:gap-0 gap-4 flex-col justify-between sm:items-center">
        <p className="font-semibold sm:text-2xl text-lg capitalize">
          {/* {isStandard ? "Standard Trader" : "Dealer Plus"} */}
          {packageName}
          <span className="text-[#8891B2] font-medium text-sm ml-1">
            (12 months package)
          </span>
        </p>
        {packageName == "Broker plus" || packageName == "Dealer plus" ? (
          <Link
            to={`/payment/subscription/${subscription_plan_id}`}
            onClick={() => {
              // setHasSubscription(false);
              // dispatch({
              //   type: "SELECTED_CATEGORY",
              //   payload: { id: categoryId, name: categoriesList[categoryId] },
              // });
              // document.querySelector(`.${selectedCategory?.name}`).click();
            }}
            className={`border-[3px] sm:w-auto ${packageName == "Broker plus" || packageName == "Dealer plus"
              ? "hover:bg-[#36B37E]"
              : "hover:bg-[#FFB800]"
              } ] hover:text-white w-full sm:text-base text-sm  text-center block rounded-md  py-3 px-10 font-semibold ${dynamicClasses}`}
          >
            Renew
          </Link>
        ) : (
          <div>
            {/* {<button
              onClick={() => {
                setHasSubscription(false);
                // dispatch({
                //   type: "SELECTED_CATEGORY",
                //   payload: { id: null, name: categoriesList[categoryId] },
                // });
                // document.querySelector(`.category-${categoryId}`).click();
              }}
              className={`border-[3px] sm:w-auto ${packageName == "Broker plus" || packageName == "Dealer plus"
                  ? "hover:bg-[#36B37E]"
                  : "hover:bg-[#FFB800]"
                } ] hover:text-white w-full sm:text-base text-sm  text-center block rounded-md  py-3 px-10 font-semibold ${dynamicClasses}`}
            >
              Upgrade
            </button>} */}
          </div>
        )}
      </div>

      <div className="flex justify-end items-center my-3 sm:text-base text-sm ">
        <p className="font-medium text-[#11133D]">
          <span className="text-[#8891B2]  ">Expires On: </span>
          {expiry_date}
        </p>
      </div>
      <div className="flex flex-col gap-2 ">
        <span className="text-[#8891B2]">Categories: </span>
        <div className="flex gap-2 flex-wrap">
          {categories?.map(category => {
            return (
              <div className="flex flex-col gap-2 w-14">
                <div className="h-14 w-14 items-center justify-center flex gap-2 bg-[#e0deee] rounded-full">
                  {getCategoryIcon(category.slug)}
                </div>
                <span className="text-xs text-center" >{category?.name}</span>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mb-8 mt-5 grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 text-[#183B56] gap-y-3">
        {mapFeaturesToText(featuresArray)?.map((featureText, index) => (
          <div className="flex items-baseline font-medium gap-4" key={index}>
            <p
              className={`${packageName == "Broker plus" || packageName == "Dealer plus"
                ? "bg-[#e1f4ec]"
                : "bg-[#ffb80021]"
                } mt-5 rounded-full h-6 w-6 flex items-center justify-center `}
            >
              <FaCheck
                color={
                  packageName == "Broker plus" || packageName == "Dealer plus"
                    ? "#36B37E"
                    : "#FFB800"
                }
                size={10}
              />
            </p>
            <div className="flex items-end gap-3">
              {featureText}
              {/* {featureText.endsWith("Ads/Month") && (
                <img className="w-6" src={star} alt="star" />
              )} */}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CurrentSubscription;
