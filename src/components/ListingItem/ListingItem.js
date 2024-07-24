import React, { useContext, useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";

import { faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios";
import { GetCountries } from "react-country-state-city/dist/cjs";
import { BiDroplet } from "react-icons/bi";
import { CiDeliveryTruck } from "react-icons/ci";
import {
  FaChevronLeft,
  FaChevronRight,
  FaHandHoldingUsd,
  FaTools,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { Tooltip } from "react-tooltip";
import { SERVER_BASE_URL } from "../..";
import { AuthContext } from "../../Context/AuthContext";
import { featuredRevert } from "../../assets";
import {
  closeModal,
  openModal,
} from "../../utils/ModalOpeningClosingFunctions";
import { makeOfferValidationSchema } from "../../utils/ValidationSchema";
import MakeOfferForm from "../ItemDetailsPage/MakeOfferForm";
import Modal from "../Modal";

const ListingItem = ({ itemData }) => {
  const sliderSettings = {
    infinite: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <FaChevronRight color="transparent" size={10} />,
    prevArrow: <FaChevronLeft color="transparent" size={10} />,
  };

  const {
    id,
    category,
    title,
    description,
    hours,
    color,
    year,
    price,
    condition,
    subscription_plan_name,
    make,
    image,
    model,
    tags,
    user: listItemUser,
    images,
    price_type,
    advert_package_id,
    advert_package,
    warranty,
    water_test_facility,
    part_exchange_available,
    finance_available,
    advert_status,
    tax,
    currency_id,
  } = Object(itemData);
  console.log("advert_package", advert_package);

  const { currencyRates, user } = useContext(AuthContext);
  const [spinner, setSpinner] = useState(false);
  const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);

  const { currency } = Object(user);
  const {
    phone_no,
    email,
    country,
    image_field,
    city,
    region,
    user_name,
    seller_type,
    calling_code,
    company_logo,
  } = Object(listItemUser);
  console.log("UserImageField", listItemUser);

  const [countries, setCountries] = useState([]);

  useEffect(() => {
    GetCountries().then((result) => {
      setCountries(result);
    });
  }, []);

  function getCountry(countryName) {
    const country = countries.find((country) => country?.id == countryName);
    return country;
  }

  const initialValues = {
    name: "",
    email: "",
    phone: "",
    offer: "",
    currency: currency_id,
    advert: id,
  };
  console.log(hours, color);
  const handleFormSubmit = async (values) => {
    console.log("Form submitted with values:", values);
    setSpinner(true);

    try {
      const { data } = await axios.post(`${SERVER_BASE_URL}/offer`, values, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      toast.success(data.message);
      setSpinner(false);
    } catch (error) {
      toast.error(error.response.data.message);
      console.log(error);
      setSpinner(false);
    }
  };

  console.log("Tags", listItemUser);
  // const [displayText, setDisplayText] = useState('');

  // const handleChange = event => {
  //   setDisplayText(event.target.value);
  // };
  return (
    <>
      {/* <Link
        key={id}
        to={`/listings/${category?.slug}/${make?.name}-${model?.name.replace(
          /\s+/g,
          '-'
        )}-${year}/${id}`}
        className={`${
          advert_package?.name?.toLowerCase() === 'featured'
            ? 'bg-[#f1fbfb] border-4 border-[#008080]'
            : advert_package?.name?.toLowerCase() === 'premium'
            ? 'bg-[#f1fbfb] border-4 border-[#008080]'
            : 'bg-[#F9FBFE] border-4 border-[#F9FBFE]'
        } rounded-lg block mt-5 md:mt-10`}
      > */}
      <Link
        key={id}
        to={`/listings/${category?.slug}/${make?.name}-${model?.name.replace(
          /\s+/g,
          "-"
        )}-${year}/${id}`}
        className={`${
          advert_package?.name?.toLowerCase() === "featured"
            ? "bg-[#f1fbfb] border-4 border-[#05cfd0]"
            : advert_package?.name?.toLowerCase() === "premium"
            ? "bg-[#fff] border-2  box-shadow: [shadow-offset-x] [shadow-offset-y] [blur-radius] [spread-radius] [color]"
            : "bg-[#fff] border-2  box-shadow: [shadow-offset-x] [shadow-offset-y] [blur-radius] [spread-radius] [color]"
        } rounded-lg block mt-5 md:mt-10`}
      >
        <div className="flex flex-col lg:flex-row rounded-lg w-[100%]">
          <div className="bg-center bg-no-repeat rounded-lg md:w-full lg:w-[437px] p-0 lg:p-2  overflow-hidden">
            <Slider {...sliderSettings} className="list-slider">
              {images?.map(({ image, id }) => {
                return (
                  <div className="" key={id}>
                    {/* <div className='h-[220px] md:w-full lg:w-[437px] overflow-hidden rounded-lg'> */}
                    <div className="h-[235px] md:w-full  overflow-hidden rounded-lg">
                      <img
                        className="w-full h-full max-w-full max-h-full object-cover lg:p-0 lg:rounded-none p-2 rounded-2xl"
                        src={image}
                        alt=""
                      />
                    </div>
                    <div className="absolute top-3 left-2 lg:left-0 lg:top-1">
                      <div
                        className={`w-[138px] h-[24px] text-nowrap py-1 px-1 ms-1 ${
                          subscription_plan_name === "Broker plus" ||
                          subscription_plan_name === "Dealer plus"
                            ? "block"
                            : "hidden"
                        }`}
                      >
                        <p className="bg-[#FFFFFF] flex text-[12px] rounded-[4px] py-1 font-small">
                          <img
                            src="/verified.svg"
                            alt="verified"
                            className="mx-1"
                          />{" "}
                          {subscription_plan_name === "Broker plus"
                            ? " Approved Broker"
                            : subscription_plan_name === "Dealer plus"
                            ? "Approved Dealer"
                            : ""}
                        </p>
                      </div>
                    </div>

                    <div className="absolute bottom-2 right-2 lg:right-0 lg:bottom-0 mb-2 mr-2">
                      <div className="flex sm:flex-row flex-col md:gap-1 sm:gap-0 w-full">
                        <div className="items-center flex justify-between">
                          <Tooltip
                            id="my-tooltip-10"
                            place="bottom"
                            content="Finance available"
                          />
                          <Tooltip
                            id="my-tooltip-11"
                            place="bottom"
                            content="Warranty"
                          />
                          <Tooltip
                            id="my-tooltip-12"
                            place="bottom"
                            content="Water Test Facility Available"
                          />
                          <Tooltip
                            id="my-tooltip-13"
                            place="bottom"
                            content="Part Exchange"
                          />

                          <div className="flex items-center sm:gap-5 gap-4">
                            {/* finance_available */}
                            {finance_available == "yes" ? (
                              <FaHandHoldingUsd
                                data-tooltip-id={"my-tooltip-10"}
                                size={24}
                              />
                            ) : (
                              ""
                            )}

                            {warranty == "yes" ? (
                              <CiDeliveryTruck
                                data-tooltip-id={"my-tooltip-11"}
                                size={30}
                                fill="#696E9D"
                              />
                            ) : (
                              ""
                            )}
                            {water_test_facility == "yes" ? (
                              <BiDroplet
                                data-tooltip-id={"my-tooltip-12"}
                                size={20}
                              />
                            ) : (
                              ""
                            )}
                            {part_exchange_available == "yes" ? (
                              <FaTools
                                data-tooltip-id={"my-tooltip-13"}
                                size={20}
                              />
                            ) : (
                              ""
                            )}
                            
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </Slider>
            {advert_package?.name?.toLowerCase() === "featured" && (
              <img
                src={featuredRevert}
                className="w-[437px] h-[324px] object-cover rounded-lg absolute right-0 hidden"
                alt="featured-image"
              />
            )}
          </div>

          <div className="flex flex-col  justify-start items-center lg:items-start w-[100%] px-2  md:px-2 lg:ps-4 lg:p-0">
            <div className="flex justify-between lg:items-center w-full mt-0 md:mt-4 lg:mt-0">
              <div className="flex flex-row w-full justify-between">
                <p className="text-[#11133D] lg:ms-0 ps:2 md:ps-0 text-[20px] lg:text-[30px]">
                  {title}
                </p>
                {/* <p className='text-[#11133D] lg:ms-0 ps:2 md:ps-0 text-[15px] lg:text-[20px]'>
                  {title}
                </p> */}

                {/*                 
                <div className=''>
                {finance_available === 'yes' && (
                              <FaHandHoldingUsd
                                data-tooltip-id={'my-tooltip-9'}
                                size={24}
                                fill='#FFFFFF'
                              />
                            )}

                            {warranty === 'yes' && (
                              <CiDeliveryTruck
                                data-tooltip-id={'my-tooltip-10'}
                                size={30}
                                fill='#FFFFFF'
                              />
                            )}
                            {water_test_facility === 'yes' && (
                              <BiDroplet
                                data-tooltip-id={'my-tooltip-11'}
                                size={20}
                                fill='#FFFFFF'
                              />
                            )}
                            {part_exchange_available === 'yes' && (
                              <FaTools
                                data-tooltip-id={'my-tooltip-12'}
                                size={20}
                                fill='#FFFFFF'
                              />
                            )}

                </div> */}
              </div>

              <div>
                {price_type === "poa" ? (
                  <p className="font-semibold ps:2 md:ps-0 text-right text-[#11133D] lg:text-xl text-base">
                    POA
                  </p>
                ) : (
                  <button
                    className={`lg:py-2 ps:2 md:ps-0 lg:px-8 lg:rounded-bl-[35px] lg:rounded-tl-[0px]
                    ${
                      advert_package?.name?.toLowerCase() === "featured"
                        ? "lg:bg-[#05cfd0]"
                        : advert_package?.name?.toLowerCase() === "premium"
                        ? "lg:bg-[#00000]"
                        : "bg-transparent"
                    }`}
                  >
                    <p
                      className={`text-[20px] font-bold flex flex-col justify-start items-start ${
                        advert_package?.name?.toLowerCase() === "featured"
                          ? "text-[#000] lg:text-[#FFFFFF]"
                          : advert_package?.name?.toLowerCase() === "premium"
                          ? "text-[#000] lg:text-[#FFFFFF]"
                          : "text-[#000] lg:text-[#000]"
                      }`}
                    >
                      {`${currency?.symbol || "£"}${Number(
                        Number(price) *
                          currencyRates[currency?.currency_code] || price
                      ).toFixed(2)}`}
                      <span
                        className={`text-[10px] extraSm:text-[10px] -mt-2 extraSm:ml-9 lg:ml-8 mb-4 font-normal justify-end ${
                          advert_package?.name?.toLowerCase() === "featured"
                            ? "text-[#696E9D] lg:text-[#FFFFFF]"
                            : advert_package?.name?.toLowerCase() === "premium"
                            ? "text-[#3c3d49] lg:text-[#FFFFFF] "
                            : "text-[#696E9D] lg:text-[#0D1A8B]"
                        }`}
                      >
                        {tax?.value ? `Tax: ${tax.value}%` : "Non Taxable"}
                      </span>
                    </p>
                    {/* <p
                      className={`text-[10px] font-normal ${
                        advert_package?.name?.toLowerCase() === 'featured'
                          ? 'text-[#696E9D] lg:text-[#FFFFFF]'
                          : advert_package?.name?.toLowerCase() === 'premium'
                          ? 'text-[#696E9D] lg:text-[#FFFFFF] '
                          : 'text-[#696E9D] lg:text-[#0D1A8B]'
                      }`}
                    >
                    </p> */}
                  </button>
                )}
              </div>
            </div>

            <p className="text-[#696E9D] ms:0 md:ms-0 lg:ms-0 text-[10px] my-0 lg:w-10/12 lg:mt-0 m-0 w-full overflow-hidden">
              {description && description.length > 100
                ? `${description.slice(0, 100)}...`
                : description}
            </p>

            <div className="lg:w-[90%] ms-0 md:ms-0 w-full">
              <div className="flex flex-wwrap justify-start lg:justify-between items-center w-full">
                <div className="flex justify-start items-center mb-0 md:mb-4 lg:mb-0 w-full lg:w-auto">
                  <img
                    src="/ListingCard/manufacturer-svgrepo-com 1.svg"
                    alt=""
                    className="w-[20px] h-[20px] hidden md:block"
                  />
                  <div className="flex flex-col justify-start items-start md:ml-2 ml-0 mt-5">
                    <p className="text-[#11133D] text-[10px] lg:text-[15px] font-medium">
                      Make
                    </p>
                    <p className="text-[#696E9D] text-[10px] lg:text-[15px] font-normal ">
                      {make?.name}
                    </p>
                  </div>
                </div>
                <div className="flex justify-start mx-auto sm:mx-0 items-center mb-0 md:mb-4 lg:mb-0 w-full lg:w-auto">
                  <img
                    src="/ListingCard/shoppingmode.svg"
                    alt=""
                    className="w-[20px] h-[20px] hidden md:block"
                  />
                  <div className="flex flex-col justify-start items-start md:ml-2 ml-0 mt-5 w-full overflow-hidden">
                    <p className="text-[#11133D] text-[10px] lg:text-[15px] font-medium">
                      Model
                    </p>
                    <p className="text-[#696E9D] text-[10px] lg:text-[15px] font-normal overflow-hidden overflow-ellipsis">
                      {model?.name && model.name.length > 7
                        ? `${model.name.slice(0, 5)}...`
                        : model?.name}
                    </p>
                  </div>
                </div>
                <div className="flex justify-start items-center mb-0 md:mb-4 lg:mb-0 w-full lg:w-auto">
                  <img
                    src="/ListingCard/Frame.svg"
                    alt=""
                    className="w-[20px] h-[20px] hidden md:block"
                  />
                  <div className="flex flex-col justify-start items-start md:ml-2 ml-0 mt-5">
                    <p className="text-[#11133D] text-[10px] lg:text-[15px] font-medium">
                      Condition
                    </p>
                    <p className="text-[#696E9D] text-[10px]  lg:text-[15px] font-normal">
                      {condition?.name}
                    </p>
                  </div>
                </div>
                <div className="flex justify-start ms-3 md:ms-0 items-center mb-0 md:mb-4 lg:mb-0 w-full lg:w-auto">
                  <img
                    src="/ListingCard/Frame (1).svg"
                    alt=""
                    className="w-[20px] h-[20px] hidden md:block"
                  />
                  <div className="flex flex-col justify-start items-start md:ml-2 ml-0 mt-5">
                    <p className="text-[#11133D] text-[10px] lg:text-[15px] font-medium">
                      Year
                    </p>
                    <p className="text-[#696E9D] text-[10px] lg:text-[15px] font-normal">
                      {year}
                    </p>
                  </div>
                </div>
                <div className="flex justify-start mx-auto sm:mx-0 items-center mb-0 md:mb-4 lg:mb-0 w-full lg:w-auto">
                  <img
                    src="/ListingCard/speed.svg"
                    alt=""
                    className="w-[20px] h-[20px] hidden md:block"
                  />
                  <div className="flex flex-col justify-start items-start md:ml-2 ml-0 mt-5">
                    <p className="text-[#11133D] text-[10px] lg:text-[15px] font-medium">
                      Hours
                    </p>
                    {hours ? (
                      <p className="text-[#696E9D] text-[10px]  lg:text-[15px] font-normal">
                        {hours}
                      </p>
                    ) : (
                      <p className="text-[#696E9D] text-[10px] lg:text-[15px] font-normal">
                        N/A
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex justify-start items-center mb-0 md:mb-4 lg:mb-0 w-full lg:w-auto">
                  <img
                    src="/ListingCard/palette.svg"
                    alt=""
                    className="w-[20px] h-[20px] hidden md:block"
                  />
                  <div className="flex flex-col justify-start items-start md:ml-2 ml-0 mt-5">
                    <p className="text-[#11133D] text-[10px] lg:text-[15px] font-medium">
                      Colour
                    </p>
                    {color ? (
                      <p className="text-[#696E9D] text-[10px]  lg:text-[15px] font-normal">
                        {color}
                      </p>
                    ) : (
                      <p className="text-[#696E9D] text-[10px] lg:text-[15px] font-normal">
                        N/A
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap mt-3 gap-4 mb-2">
                {tags?.map(({ id, name }) => (
                  <span
                    key={id}
                    className="bg-[#E0E3FB] sm:text-sm text-[12px] font-semibold text-[#0D1A8B] px-4 py-1 rounded-md"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>

            <hr
              className={`bg-[#F1E5CA] border-[1px] w-[100%] mt-auto mx-auto lg:pe-4 ${
                advert_package?.name?.toLowerCase() == "standard"
                  ? "hidden"
                  : "block"
              }`}
            />

            <div className="flex-col md:flex-row py-2 md:px-0 flex justify-between items-start md:w-full">
              <>
                {advert_package?.name?.toLowerCase() != "featured" &&
                advert_package?.name?.toLowerCase() != "premium" ? (
                  ""
                ) : (
                  <>
                    <div
                      className={`flex flex-col md:flex-row lg:flex-row justify-between items-center w-full  ${
                        advert_package?.name?.toLowerCase() == "featured"
                          ? "justify-between"
                          : "justify-end"
                      }`}
                    >
                      <div className="flex justify-start items-center w-full lg:mb-0">
                        {seller_type !== "private seller" ? (
                          <>
                            <div className="w-[71px] h-[71px]">
                              <img
                                src={
                                  listItemUser?.image_field ||
                                  listItemUser?.main_picture ||
                                  listItemUser?.company_logo ||
                                  listItemUser?.userProfile
                                }
                                className="w-[71px] h-[71px] rounded-lg"
                                // className='w-full h-full object-cover rounded-lg'
                                // className=' lg:w-[38px] lg:h-[38px] w-[38px] h-[38px] object-cover rounded-lg'
                                alt="company logo"
                              />
                            </div>
                          </>
                        ) : (
                          <FontAwesomeIcon
                            icon={faUser}
                            size="lg"
                            color="lightblue"
                            className="w-[71px] h-[71px]"
                          />
                        )}

                        <div className="ml-4 mt-2">
                          <p className="text-[12px] text-nowrap">
                            {user_name}
                            {/* <span></span> */}
                          </p>
                          <p className="text-[12px] text-gray-500 text-nowrap">
                            {seller_type}
                          </p>
                          <div className="flex items-center mt-1">
                            <img
                              src="/location_on.svg"
                              alt="flag"
                              className="w-5 h-5 "
                            />
                            <p className=" text-[10px]">{city}</p>
                          </div>
                        </div>
                        <div>
                          <div className="flex items-center justify-center p-5 sm:gap-5 gap-2">
                            {finance_available === "yes" && (
                              <FaHandHoldingUsd
                                data-tooltip-id={"my-tooltip-10"}
                                size={20}
                                
                              />
                            )}

                            {warranty === "yes" && (
                              <CiDeliveryTruck
                                data-tooltip-id={"my-tooltip-11"}
                                size={20}
                               
                              />
                            )}
                            {water_test_facility === "yes" && (
                              <BiDroplet
                                data-tooltip-id={"my-tooltip-12"}
                                size={20}
                              
                              />
                            )}
                            {part_exchange_available === "yes" && (
                              <FaTools
                                data-tooltip-id={"my-tooltip-13"}
                                size={20}
                             
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </>

              <div
                className={`flex flex-row mt-4 lg:mt-3 md:justify-between sm:-left-[1.5rem] md:lg: justify-center md:ms-0 items-center ${
                  advert_package?.name?.toLowerCase() == "standard"
                    ? "hidden"
                    : "block"
                }`}
              >
                <div
                  className="bg-[#0D1A8B] py-2 md:py-3 px-5 md:px-7 lg:px-6 rounded-lg flex justify-center items-center mb-2 lg:mb-0 sm:w-[36%] md:w-[100%]"
                  onClick={(e) => {
                    e.preventDefault();
                    window.location.href = `mailto:${email}`;
                  }}
                >
                  <img
                    src="/Email.svg"
                    alt="email icon"
                    className="w-4 h-4 md:w-5 md:h-5 mr-2"
                  />
                  <p className="text-white text-sm me-2" id={`email_${id}`}>
                    Email
                  </p>
                </div>
                <div
                  className="bg-[#0D1A8B] mx-4 lg:mx-5 sm:w-[36%] md:px-7 md:w-[100%] py-2 md:py-3 justify-center px-5 lg:px-6 rounded-lg flex items-center mb-2 lg:mb-0"
                  onClick={(e) => {
                    e.preventDefault();
                    openModal(setIsOfferModalOpen);
                  }}
                >
                  <img
                    src="/Offer.svg"
                    alt="Offer icon"
                    className="w-4 h-4 md:w-5 md:h-5 mr-2"
                  />
                  <p className="text-white me-2 text-sm" id="my-tooltip-23">
                    Offer
                  </p>
                </div>
                <div
                  className="bg-[#0D1A8B] py-2 md:py-3 px-5 lg:me-5 md:px-7 sm:w-[36%] md:w-[100%] lg:px-6 justify-center rounded-lg flex mb-2 lg:mb-0 items-center"
                  onClick={(e) => {
                    e.preventDefault();
                    window.location.href = `tel:${calling_code + phone_no}`;
                  }}
                >
                  <img
                    src="/Call.svg"
                    alt="call icon"
                    className="w-4 h-4 md:w-5 md:h-5 mr-2"
                  />
                  <p className="text-white me-2 text-sm" id={`phone_no${id}`}>
                    Call
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>

      <Modal
        isOpen={isOfferModalOpen}
        onClose={() => closeModal(setIsOfferModalOpen)}
        opacity="bg-opacity-40"
        padding="p-6"
        width="lg:w-9/12 w-full"
      >
        <MakeOfferForm
          initialValues={initialValues}
          handleFormSubmit={handleFormSubmit}
          validationSchema={makeOfferValidationSchema}
          spinner={spinner}
          onClick={() => closeModal(setIsOfferModalOpen)}
          advertStatus={advert_status}
        />
      </Modal>
    </>
  );
};

export default ListingItem;
