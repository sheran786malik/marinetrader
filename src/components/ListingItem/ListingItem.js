import React, { useContext, useEffect, useState } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick-theme.css';
import 'slick-carousel/slick/slick.css';

import { faUser } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import axios from 'axios';
import { GetCountries } from 'react-country-state-city/dist/cjs';
import { BiDroplet } from 'react-icons/bi';
import { CiDeliveryTruck } from 'react-icons/ci';
import {
  FaChevronLeft,
  FaChevronRight,
  FaHandHoldingUsd,
  FaTools,
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { SERVER_BASE_URL } from '../..';
import { AuthContext } from '../../Context/AuthContext';
import { featuredRevert } from '../../assets';
import {
  closeModal,
  openModal,
} from '../../utils/ModalOpeningClosingFunctions';
import { makeOfferValidationSchema } from '../../utils/ValidationSchema';
import MakeOfferForm from '../ItemDetailsPage/MakeOfferForm';
import Modal from '../Modal';

const ListingItem = ({ itemData }) => {
  console.log('itemmmmmmm', itemData);
  const sliderSettings = {
    infinite: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <FaChevronRight color='transparent' size={10} />,
    prevArrow: <FaChevronLeft color='transparent' size={10} />,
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
  } = Object(itemData);

  const { currencyRates, user } = useContext(AuthContext);
  const [spinner, setSpinner] = useState(false);
  const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);

  const { currency } = Object(user);
  const {
    phone_no,
    email,
    country,
    company_logo,
    image_field,
    city,
    region,
    user_name,
    seller_type,
    currency_id,
    calling_code,
  } = Object(listItemUser);

  const [countries, setCountries] = useState([]);

  useEffect(() => {
    GetCountries().then(result => {
      setCountries(result);
    });
  }, []);

  function getCountry(countryName) {
    const country = countries.find(country => country?.id == countryName);
    return country;
  }

  const initialValues = {
    name: '',
    email: '',
    phone: '',
    offer: '',
    currency: currency_id,
    advert: id,
  };

  const handleFormSubmit = async values => {
    console.log('Form submitted with values:', values);
    setSpinner(true);

    try {
      const { data } = await axios.post(`${SERVER_BASE_URL}/offer`, values, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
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

  console.log('Tags', listItemUser);
  // const [displayText, setDisplayText] = useState('');

  // const handleChange = event => {
  //   setDisplayText(event.target.value);
  // };
  return (
    <>
      <Link
        key={id}
        to={`/listings/${category?.slug}/${make?.name}-${model?.name.replace(
          /\s+/g,
          '-'
        )}-${year}/${id}`}
        className={`${
          advert_package?.name?.toLowerCase() === 'featured'
            ? 'bg-[#FEF9EE] border-4 border-[#FFB800]'
            : advert_package?.name?.toLowerCase() === 'premium'
            ? 'bg-[#f1fbfb] border-4 border-[#008080]'
            : 'bg-[#F9FBFE] border-4 border-[#F9FBFE]'
        } rounded-lg block mt-11`}
      >
        <div className='flex flex-col lg:flex-row rounded-lg w-[100%]'>
          <div className='bg-center bg-no-repeat w-full rounded-lg lg:h-[340px] lg:w-[437px] p-2'>
            <Slider {...sliderSettings} className='list-slider'>
              {images?.map(({ image, id }) => {
                return (
                  <div className='w-[437px] md:[700px] lg:w-[437px]  relative h-[324px] overflow-hidden rounded-lg'>
                    <img
                      className='w-full h-full object-cover'
                      key={id}
                      src={image}
                      alt=''
                    />

                    <div className='absolute top-0 left-0 '>
                      <div
                        className={`w-[138px] h-[24px] text-nowrap py-1 px-1 ms-1 ${
                          subscription_plan_name === 'Broker plus' ||
                          subscription_plan_name === 'Dealer plus'
                            ? 'block'
                            : 'hidden'
                        }`}
                      >
                        <p className='bg-[#FFFFFF] flex text-[12px] rounded-[4px] py-1 font-medium'>
                          <img
                            src='/verified.svg'
                            alt='verified'
                            className='mx-1'
                          />{' '}
                          {subscription_plan_name === 'Broker plus'
                            ? ' Approved Broker'
                            : subscription_plan_name === 'Dealer plus'
                            ? 'Approved Dealer'
                            : ''}
                        </p>
                      </div>
                    </div>

                    <div className='absolute bottom-0 right-10 md:right-5'>
                      <div className='flex sm:flex-row flex-col md:gap-1 sm:gap-0 w-full'>
                        <div className='items-center flex justify-between'>
                          <div className='flex items-center justify-center sm:gap-5 gap-4'>
                            {/* finance_available */}
                            {finance_available === 'yes' ? (
                              <FaHandHoldingUsd
                                data-tooltip-id={'my-tooltip-9'}
                                size={24}
                                fill='#FFFFFF'
                              />
                            ) : (
                              ''
                            )}

                            {warranty === 'yes' ? (
                              <CiDeliveryTruck
                                data-tooltip-id={'my-tooltip-10'}
                                size={30}
                                fill='#FFFFFF'
                              />
                            ) : (
                              ''
                            )}
                            {water_test_facility === 'yes' ? (
                              <BiDroplet
                                data-tooltip-id={'my-tooltip-11'}
                                size={20}
                                fill='#FFFFFF'
                              />
                            ) : (
                              ''
                            )}
                            {part_exchange_available === 'yes' ? (
                              <FaTools
                                data-tooltip-id={'my-tooltip-12'}
                                size={20}
                                fill='#FFFFFF'
                              />
                            ) : (
                              ''
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </Slider>
            {advert_package?.name?.toLowerCase() == 'featured' ? (
              <img
                src={featuredRevert}
                className='w-[437px] h-[324px] object-cover rounded-lg absolute right-0 hidden'
                alt='featured-image'
              />
            ) : (
              ''
            )}
          </div>

          <div className='flex flex-col justify-start items-center lg:items-start w-[100%] px-2 lg:ps-4 lg:p-0'>
            <div className='flex justify-between items-center w-full mt-4 lg:mt-0'>
              <div className=''>
                <p className='text-[#11133D] lg:ms-5 text-[20px]'>{title}</p>
              </div>

              <div>
                {price_type === 'poa' ? (
                  <p className='font-semibold text-right text-[#11133D] lg:text-xl text-base'>
                    POA
                  </p>
                ) : (
                  <button
                    className={`lg:py-2 lg:px-8 lg:rounded-bl-[35px] lg:rounded-tl-[0px]
                    ${
                      advert_package?.name?.toLowerCase() === 'featured'
                        ? 'lg:bg-[#FFB800]'
                        : advert_package?.name?.toLowerCase() === 'premium'
                        ? 'lg:bg-[#008080]'
                        : 'bg-transparent'
                    }`}
                  >
                    <p
                      className={`text-[20px] font-normal ${
                        advert_package?.name?.toLowerCase() === 'featured'
                          ? 'text-[#000] lg:text-[#FFFFFF]'
                          : advert_package?.name?.toLowerCase() === 'premium'
                          ? 'text-[#000] lg:text-[#FFFFFF]'
                          : 'text-[#000] lg:text-[#0D1A8B]'
                      }`}
                    >
                      {`${currency?.symbol || '£'}${Number(
                        Number(price) *
                          currencyRates[currency?.currency_code] || price
                      ).toFixed(2)}`}
                    </p>
                    <p
                      className={`text-[15px] font-normal ${
                        advert_package?.name?.toLowerCase() === 'featured'
                          ? 'text-[#000] lg:text-[#FFFFFF]'
                          : advert_package?.name?.toLowerCase() === 'premium'
                          ? 'text-[#000] lg:text-[#FFFFFF]'
                          : 'text-[#000] lg:text-[#0D1A8B]'
                      }`}
                    >
                      {tax?.value ? `Tax: ${tax.value}%` : 'Non Taxable'}
                    </p>
                  </button>
                )}
              </div>
            </div>

            <p className='text-[#696E9D] ms-2 lg:ms-5 text-[14px] my-0 lg:w-10/12 lg:mt-0 m-0 w-full overflow-hidden'>
              {description && description.length > 100
                ? `${description.slice(0, 100)}...`
                : description}
            </p>

            {/* <div className='lg:w-[90%] ms-0 md:md-5 w-full'>
              <div className='flex flex-wrap justify-start md:justify-between items-center w-full'>
                <div className='flex justify-start items-center mb-4 lg:mb-0'>
                  <img
                    src='/ListingCard/manufacturer-svgrepo-com 1.svg'
                    alt=''
                    className='w-[20px] h-[20px] hidden lg:block'
                  />
                  <div className='flex flex-col justify-start items-start ml-2 mt-5'>
                    <p className='text-[#11133D] text-[14px] font-medium'>
                      Make
                    </p>
                    <p className='text-[#696E9D] text-[14px] font-normal'>
                      {make?.name}
                    </p>
                  </div>
                </div>
                <div className='flex justify-start items-center mb-4 lg:mb-0'>
                  <img
                    src='/ListingCard/shoppingmode.svg'
                    alt=''
                    className='w-[20px] h-[20px] hidden lg:block'
                  />
                  <div className='flex flex-col justify-start items-start ml-2 mt-5'>
                    <p className='text-[#11133D] text-[14px] font-medium'>
                      Model
                    </p>
                    <p className='text-[#696E9D] text-[14px] font-normal'>
                      {model?.name}
                    </p>
                  </div>
                </div>
                <div className='flex justify-start items-center mb-4 lg:mb-0'>
                  <img
                    src='/ListingCard/Frame.svg'
                    alt=''
                    className='w-[20px] h-[20px] hidden lg:block'
                  />
                  <div className='flex flex-col justify-start items-start ml-2 mt-5'>
                    <p className='text-[#11133D] text-[14px] font-medium'>
                      Condition
                    </p>
                    <p className='text-[#696E9D] text-[14px] font-normal'>
                      {condition?.name}
                    </p>
                  </div>
                </div>
                <div className='flex justify-start items-center mb-4 lg:mb-0'>
                  <img
                    src='/ListingCard/Frame (1).svg'
                    alt=''
                    className='w-[20px] h-[20px] hidden lg:block'
                  />
                  <div className='flex flex-col justify-start items-start ml-2 mt-5'>
                    <p className='text-[#11133D] text-[14px] font-medium'>
                      Year
                    </p>
                    <p className='text-[#696E9D] text-[14px] font-normal'>
                      {year}
                    </p>
                  </div>
                </div>
                <div className='flex justify-start items-center mb-4 lg:mb-0'>
                  <img
                    src='/ListingCard/speed.svg'
                    alt=''
                    className='w-[20px] h-[20px] hidden lg:block'
                  />
                  <div className='flex flex-col justify-start items-start ml-2 mt-5'>
                    <p className='text-[#11133D] text-[14px] font-medium'>
                      Hours
                    </p>
                    <p className='text-[#696E9D] text-[14px] font-normal'>
                      {hours}
                    </p>
                  </div>
                </div>
                <div className='flex justify-start items-center mb-4 lg:mb-0'>
                  <img
                    src='/ListingCard/palette.svg'
                    alt=''
                    className='w-[20px] h-[20px] hidden lg:block'
                  />
                  <div className='flex flex-col justify-start items-start ml-2 mt-5'>
                    <p className='text-[#11133D] text-[14px] font-medium'>
                      Colour
                    </p>
                    <p className='text-[#696E9D] text-[14px] font-normal'>
                      {color}
                    </p>
                  </div>
                </div>
              </div>

              <div className='flex lg:flex-nowrap flex-wrap sm:mt-8 mt-3 gap-4'>
                {tags?.map(({ id, name }) => (
                  <span
                    key={id}
                    className='bg-[#E0E3FB] sm:text-sm text-[12px] font-semibold text-[#0D1A8B] px-4 py-1 rounded-md'
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div> */}

            <div className='lg:w-[90%] ms-0 md:md-5 w-full'>
              <div className='flex flex-wrap justify-start md:justify-between items-center w-full'>
                <div className='flex justify-start items-center mb-4 lg:mb-0 w-full lg:w-auto'>
                  <img
                    src='/ListingCard/manufacturer-svgrepo-com 1.svg'
                    alt=''
                    className='w-[20px] h-[20px] hidden lg:block'
                  />
                  <div className='flex flex-col justify-start items-start ml-2 mt-5'>
                    <p className='text-[#11133D] text-[14px] font-medium'>
                      Make
                    </p>
                    <p className='text-[#696E9D] text-[14px] font-normal '>
                      {make?.name}
                    </p>
                  </div>
                </div>
                <div className='flex justify-start items-center mb-4 lg:mb-0 w-full lg:w-auto'>
                  <img
                    src='/ListingCard/shoppingmode.svg'
                    alt=''
                    className='w-[20px] h-[20px] hidden lg:block'
                  />
                  <div className='flex flex-col justify-start items-start ml-2 mt-5 w-full overflow-hidden'>
                    <p className='text-[#11133D] text-[14px] font-medium'>
                      Model
                    </p>
                    <p className='text-[#696E9D] text-[14px] font-normal overflow-hidden overflow-ellipsis'>
                      {model?.name && model.name.length > 7
                        ? `${model.name.slice(0, 7)}...`
                        : model?.name}
                    </p>
                  </div>
                </div>
                <div className='flex justify-start items-center mb-4 lg:mb-0 w-full lg:w-auto'>
                  <img
                    src='/ListingCard/Frame.svg'
                    alt=''
                    className='w-[20px] h-[20px] hidden lg:block'
                  />
                  <div className='flex flex-col justify-start items-start ml-2 mt-5'>
                    <p className='text-[#11133D] text-[14px] font-medium'>
                      Condition
                    </p>
                    <p className='text-[#696E9D] text-[14px] font-normal'>
                      {condition?.name}
                    </p>
                  </div>
                </div>
                <div className='flex justify-start items-center mb-4 lg:mb-0 w-full lg:w-auto'>
                  <img
                    src='/ListingCard/Frame (1).svg'
                    alt=''
                    className='w-[20px] h-[20px] hidden lg:block'
                  />
                  <div className='flex flex-col justify-start items-start ml-2 mt-5'>
                    <p className='text-[#11133D] text-[14px] font-medium'>
                      Year
                    </p>
                    <p className='text-[#696E9D] text-[14px] font-normal'>
                      {year}
                    </p>
                  </div>
                </div>
                <div className='flex justify-start items-center mb-4 lg:mb-0 w-full lg:w-auto'>
                  <img
                    src='/ListingCard/speed.svg'
                    alt=''
                    className='w-[20px] h-[20px] hidden lg:block'
                  />
                  <div className='flex flex-col justify-start items-start ml-2 mt-5'>
                    <p className='text-[#11133D] text-[14px] font-medium'>
                      Hours
                    </p>
                    <p className='text-[#696E9D] text-[14px] font-normal'>
                      {hours}
                    </p>
                  </div>
                </div>
                <div className='flex justify-start items-center mb-4 lg:mb-0 w-full lg:w-auto'>
                  <img
                    src='/ListingCard/palette.svg'
                    alt=''
                    className='w-[20px] h-[20px] hidden lg:block'
                  />
                  <div className='flex flex-col justify-start items-start ml-2 mt-5'>
                    <p className='text-[#11133D] text-[14px] font-medium'>
                      Colour
                    </p>
                    <p className='text-[#696E9D] text-[14px] font-normal'>
                      {color}
                    </p>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className='flex flex-wrap mt-3 gap-4'>
                {tags?.map(({ id, name }) => (
                  <span
                    key={id}
                    className='bg-[#E0E3FB] sm:text-sm text-[12px] font-semibold text-[#0D1A8B] px-4 py-1 rounded-md'
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>

            <hr className='bg-[#F1E5CA] border-[1px] w-[95%] mt-auto mx-auto' />
            <div className='flex-col md:flex-row py-3 md:px-5 flex justify-between items-start w-full'>
              <div>
                <>
                  {advert_package?.name?.toLowerCase() != 'featured' ? (
                    ''
                  ) : (
                    <>
                      <div
                        className={`flex flex-col md:flex-row lg:flex-row justify-between items-center w-full  ${
                          advert_package?.name?.toLowerCase() == 'featured'
                            ? 'justify-between'
                            : 'justify-end'
                        }`}
                      >
                        <div className='flex justify-start items-center w-full lg:mb-0'>
                          {seller_type !== 'private seller' ? (
                            <>
                              <div className='w-[71px] h-[71px]'>
                                <img
                                  src={
                                    listItemUser.image_field ||
                                    listItemUser.main_picture ||
                                    listItemUser.userProfile
                                  }
                                  className='w-[71px] h-[71px] rounded-lg'
                                  // className='w-full h-full object-cover rounded-lg'
                                  // className=' lg:w-[38px] lg:h-[38px] w-[38px] h-[38px] object-cover rounded-lg'
                                  alt='company logo'
                                />
                              </div>
                            </>
                          ) : (
                            <FontAwesomeIcon
                              icon={faUser}
                              size='lg'
                              color='lightblue'
                              className='w-[71px] h-[71px]'
                            />
                          )}

                          <div className='ml-4 mt-2'>
                            <p className='font-medium text-nowrap'>
                              {user_name}
                              {/* <span></span> */}
                            </p>
                            <p className='text-sm text-gray-500 text-nowrap'>
                              {seller_type}
                            </p>
                            <div className='flex items-center mt-1'>
                              <img
                                src='/location_on.svg'
                                alt='flag'
                                className='w-5 h-5 mr-2'
                              />
                              <p className='text-sm text-nowrap'>{city}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </>
              </div>

              <div className='flex flex-row mt-4 lg:mt-3 md:justify-between justify-center md:ms-0 items-center'>
                <div
                  className='bg-[#0D1A8B] py-2 md:py-3 px-3 lg:px-5 rounded-lg flex justify-center items-center mb-2 lg:mb-0 sm:w-[33%] md:w-[100%]'
                  onClick={e => {
                    e.preventDefault();
                    window.location.href = `mailto:${email}`;
                  }}
                >
                  <img
                    src='/Email.svg'
                    alt='email icon'
                    className='w-4 h-4 md:w-5 md:h-5 mr-2'
                  />
                  <p className='text-white text-sm me-2' id={`email_${id}`}>
                    Email
                  </p>
                </div>
                <div
                  className='bg-[#0D1A8B] mx-4 lg:mx-5 sm:w-[33%] md:w-[100%] py-2 md:py-3 justify-center px-3 lg:px-5 rounded-lg flex items-center mb-2 lg:mb-0'
                  onClick={e => {
                    e.preventDefault();
                    openModal(setIsOfferModalOpen);
                  }}
                >
                  <img
                    src='/Offer.svg'
                    alt='Offer icon'
                    className='w-4 h-4 md:w-5 md:h-5 mr-2'
                  />
                  <p className='text-white me-2 text-sm' id='my-tooltip-23'>
                    Offer
                  </p>
                </div>
                <div
                  className='bg-[#0D1A8B] py-2 md:py-3 px-3 me-5 sm:w-[33%] md:w-[100%] lg:px-5 justify-center rounded-lg flex mb-2 lg:mb-0 items-center'
                  onClick={e => {
                    e.preventDefault();
                    window.location.href = `tel:${calling_code + phone_no}`;
                  }}
                >
                  <img
                    src='/Call.svg'
                    alt='call icon'
                    className='w-4 h-4 md:w-5 md:h-5 mr-2'
                  />
                  <p className='text-white me-2 text-sm' id={`phone_no${id}`}>
                    Call
                  </p>
                </div>
              </div>

              {/* <div className='flex flex-wrap mt-4 lg:mt-3 md:justify-between justify-center items-center'>
                <div
                  className='bg-[#0D1A8B] py-2 px-2 sm:py-3 sm:px-4 lg:px-5 rounded-lg flex items-center mb-2 lg:mb-0 w-[30%] sm:w-[30%] md:w-auto m-1'
                  onClick={e => {
                    e.preventDefault();
                    window.location.href = `mailto:${email}`;
                  }}
                >
                  <img
                    src='/Email.svg'
                    alt='email icon'
                    className='w-5 h-5 mr-2'
                  />
                  <p
                    className='text-white text-xs sm:text-sm md:text-base me-2'
                    id={`email_${id}`}
                  >
                    Email
                  </p>
                </div>
                <div
                  className='bg-[#0D1A8B] py-2 px-2 sm:py-3 sm:px-4 lg:px-5 rounded-lg flex items-center mb-2 lg:mb-0 w-[30%] sm:w-[30%] md:w-auto m-1'
                  onClick={e => {
                    e.preventDefault();
                    openModal(setIsOfferModalOpen);
                  }}
                >
                  <img
                    src='/Offer.svg'
                    alt='Offer icon'
                    className='w-5 h-5 mr-2'
                  />
                  <p
                    className='text-white text-xs sm:text-sm md:text-base me-2'
                    id='my-tooltip-23'
                  >
                    Offer
                  </p>
                </div>
                <div
                  className='bg-[#0D1A8B] py-2 px-2 sm:py-3 sm:px-4 lg:px-5 rounded-lg flex items-center mb-2 lg:mb-0 w-[30%] sm:w-[30%] md:w-auto m-1'
                  onClick={e => {
                    e.preventDefault();
                    window.location.href = `tel:${calling_code + phone_no}`;
                  }}
                >
                  <img
                    src='/Call.svg'
                    alt='call icon'
                    className='w-5 h-5 mr-2'
                  />
                  <p
                    className='text-white text-xs sm:text-sm md:text-base me-2'
                    id={`phone_no${id}`}
                  >
                    Call
                  </p>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </Link>

      <Modal
        isOpen={isOfferModalOpen}
        onClose={() => closeModal(setIsOfferModalOpen)}
        opacity='bg-opacity-40'
        padding='p-6'
        width='lg:w-9/12 w-full'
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
