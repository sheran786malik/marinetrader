import React, { useContext } from "react";
import { FaCheck } from "react-icons/fa";
import { Disclosure } from "@headlessui/react";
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
import { IoIosArrowDown } from "react-icons/io";

const CurrentSubscription = ({
  packageName,
  featuresArray,
  categories,
  expiry_date,
  setHasSubscription,
  id,
  subscription_plan_id,
}) => {
  const dynamicClasses =
    packageName === "Broker plus" || packageName === "Dealer plus"
      ? "border-[#36B37E] text-[#36B37E]"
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

  const mapFeaturesToText = features => {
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
    return Object.values(featureText).filter(text => text !== null);
  };

  const CurrentSubscriptionContent = ({ hideBtn }) => {
    return (
      <>
        <div className="flex justify-end items-center my-3 sm:text-base text-sm ">
          <p className="font-medium text-[#11133D]">
            <span className="text-[#8891B2]">Expires On: </span>
            {expiry_date}
          </p>
        </div>
        <div className="flex flex-col gap-2 ">
          <div className="flex gap-2 flex-wrap">
            {categories?.map(category => (
              <div className="flex flex-col gap-2 w-14" key={category.slug}>
                <div className="h-14 w-14 items-center justify-center flex gap-2 bg-[#e0deee] rounded-full">
                  {getCategoryIcon(category.slug)}
                </div>
                <span className="text-xs text-center">{category?.name}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mb-8 mt-5 grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 text-[#183B56] gap-y-3">
          {mapFeaturesToText(featuresArray)?.map((featureText, index) => (
            <div className="flex items-baseline font-medium gap-4" key={index}>
              <p
                className={`${packageName === "Broker plus" || packageName === "Dealer plus"
                  ? "bg-[#e1f4ec]"
                  : "bg-[#ffb80021]"
                  } mt-5 rounded-full h-6 w-6 flex items-center justify-center`}
              >
                <FaCheck
                  color={
                    packageName === "Broker plus" || packageName === "Dealer plus"
                      ? "#36B37E"
                      : "#FFB800"
                  }
                  size={10}
                />
              </p>
              <div className="flex items-end gap-3">
                {featureText}
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-4">
          {packageName === "Broker plus" || packageName === "Dealer plus" ? (
            <Link
              to={`/payment/subscription/${subscription_plan_id}`}
              className={`border-[3px] md:hidden  md:w-auto ${packageName === "Broker plus" || packageName === "Dealer plus"
                ? "hover:bg-[#36B37E]"
                : "hover:bg-[#FFB800]"
                } hover:text-white w-full sm:text-base text-sm text-center block rounded-md py-3 px-10 font-semibold ${dynamicClasses}`}
            >
              Renew
            </Link>
          ) : (
            <div>
              {/* Add your upgrade button logic here if needed */}
            </div>
          )}
        </div>
      </>
    )
  }

  return (
    <div className="bg-white shadow-[7px] px-5 py-4 border-l-4">
      {/* Accordion for mobile view */}
      <div className="md:hidden">
        <Disclosure>
          {({ open }) => (
            <>
              <Disclosure.Button className={`flex justify-between items-center w-full px-4 py-2 text-left text-lg font-medium ${dynamicClasses}`}>
                <span>
                  {packageName}
                  <span className="text-[#8891B2] font-medium text-sm ml-1">
                    (12 months package)
                  </span>
                </span>
                <div className={`${open && 'rotate-180'} transition-all duration-300 flex items-center justify-center`}>
                  <IoIosArrowDown />
                </div>
              </Disclosure.Button>
              <Disclosure.Panel className="px-4 pt-4 pb-2 text-sm text-gray-500">
                <CurrentSubscriptionContent />
              </Disclosure.Panel>
            </>
          )}
        </Disclosure>
      </div>

      {/* Non-accordion view for screens larger than md */}
      <div className="hidden md:block">
        <div className={`bg-white shadow-[7px] px-5 py-4 border-l-4 ${dynamicClasses}`}>
          <div className="flex sm:flex-row sm:gap-0 gap-4 flex-col justify-between sm:items-center">
            <p className="font-semibold sm:text-2xl text-lg capitalize">
              {packageName}
              <span className="text-[#8891B2] font-medium text-sm ml-1">
                (12 months package)
              </span>
            </p>
            {packageName === "Broker plus" || packageName === "Dealer plus" ? (
              <Link
                to={`/payment/subscription/${subscription_plan_id}`}
                className={`border-[3px] sm:w-auto ${packageName === "Broker plus" || packageName === "Dealer plus"
                  ? "hover:bg-[#36B37E]"
                  : "hover:bg-[#FFB800]"
                  } hover:text-white w-full sm:text-base text-sm text-center block rounded-md py-3 px-10 font-semibold ${dynamicClasses}`}
              >
                Renew
              </Link>
            ) : (
              <div>
                {/* Add your upgrade button logic here if needed */}
              </div>
            )}
          </div>
          <CurrentSubscriptionContent hideBtn />
        </div>
      </div>
    </div>
  );
};

export default CurrentSubscription;
