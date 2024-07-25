import { Field, Form, Formik } from 'formik';
import React, { useContext, useEffect, useState } from 'react';
import { CiLocationOn } from 'react-icons/ci';
import {
  FaArrowLeft,
  FaClipboardList,
  FaSearch,
  FaVideo,
} from 'react-icons/fa';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Slider from 'react-slick';
import { toast } from 'react-toastify';
import { Tooltip } from 'react-tooltip';
import { SERVER_BASE_URL } from '../..';
import { AuthContext } from '../../Context/AuthContext';
import { userProfile } from '../../assets';
import BuyerLayout from '../../components/BuyerLayout/BuyerLayout';
import HomeHeading from '../../components/HomeHeading';
import SpotLightListings from '../../components/SpotLightListings/SpotLightListings';
import Tabs from '../../components/Tabs';
import LoadingWrapper from '../../utils/LoadingWrapper';
import { convertTimestampToMonthYear } from '../../utils/TimeStampConverter';
import { getOneAdvert } from '../../utils/fetch/fetchData';
import ItemOverview from './ItemOverview';
import ItemVideos from './ItemVideos';
import MakeOfferSection from './MakeOfferSection';
import MobileDropdownMenu from './MobileDropdownMenu';
import OfferSectionHeader from './OfferSectionHeader';
import Specifications from './Specifications';
import SwiperSlider from './SwiperSlider';
import api from '../../api/handler';


export const ItemDetailPage = () => {
  const navigate = useNavigate();

  const [selectedTab, setSelectedTab] = useState('itemOverview');
  const [advert, setAdvert] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(false);
  const [similarListings, setSimilarListings] = useState([]);
  const { country } = useContext(AuthContext);


  const pathArray = window.location.pathname.split('/');
  const id = pathArray[pathArray.length - 1];
  useEffect(() => {
    getOneAdvert(setAdvert, id, 'advert-details', setLoading);
    setLoading(true);
  }, [refresh]);

  const { category, condition, price_type, make, model, year } = Object(advert);
  if (!advert) {
    navigate(`/${country?.toLowerCase()}/list`);
  }

  const fetchSimilarListings = async () => {
    try {
      const { data } = await api.get(
        `category=${category?.id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      setSimilarListings(data.data);
      console.log('Data', data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchSimilarListings();
  }, [category]);

  const sliceListings = similarListings?.slice(0, 4);

  const tabs = [
    {
      id: 'itemOverview',
      label: (
        <div className='flex items-center gap-1 justify-center'>
          <FaClipboardList size={19} /> Overview
        </div>
      ),
    },
    {
      id: 'specifications',
      label: (
        <div className='flex items-center gap-1 justify-center'>
          <FaSearch size={19} /> Specifications
        </div>
      ),
    },
    {
      id: 'itemVideos',
      label: (
        <div className='flex items-center gap-1 justify-center'>
          <FaVideo size={19} /> Videos
        </div>
      ),
    },
  ];
  const handleTabClick = tab => {
    setSelectedTab(tab);
  };
  // console.log('listing', similarListings);
  // const [ishandleReport, setIsConfirmed] = useState(false);
  // const handleReport = () => {
  //   // Set the state to true to show the paragraph
  //   setIsConfirmed(true);
  // };
  const [showModal, setShowModal] = React.useState(false);
  const [searchedListings, setSearchedListings] = useState([]);
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const type = queryParams.get('type');

  useEffect(() => {
    const searchedListing = async () => {
      try {
        let url = `${SERVER_BASE_URL}?`;
        if (category) url += `category=${category}&`;
        if (make) url += `make=${make}&`;
        if (model) url += `model=${model}&`;
        if (type) url += `type=${type}&`;
        if (condition) url += `condition=${condition}&`;
        if (year) url += `year=${year}&`;

        if (url.endsWith('&')) {
          url = url.slice(0, -1);
        }

        const { data } = await api.get(url);
        setSearchedListings(data.data);
        console.log('SearchFilter22', data);
        setLoading(false);
      } catch (error) {
        console.log(error);
        setLoading(true);
      }
    };
    searchedListing();
  }, []);

  // const [report_category, setReportCategory] = useState('');
  // const [reason, setReportReason] = useState('');
  // const [detailed_reason, setDetailedReason] = useState('');

  // const handleCategoryChange = e => {
  //   setReportCategory(e.target.value);
  //   setReportReason('');
  //   setDetailedReason('');
  // };

  // const handleReasonChange = e => {
  //   setReportReason(e.target.value);
  //   setDetailedReason('');
  // };

  // const handleDetailedReasonChange = e => {
  //   setDetailedReason(e.target.value);
  // };

  // ModalCard Data

  const [nav1, setNav1] = useState(null);
  const [slider1, setSlider1] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    setNav1(slider1);
  }, [slider1]);

  const settings = {
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    infinite: false,
    onReInit: () => setCurrentSlide(slider1?.innerSlider.state.currentSlide),
    autoplaySpeed: 1000,
    Arrow: false,
    lazyLoad: true,
    asNavFor: '.slider-nav',
    // nextArrow: <FaChevronRight color='#fff' />,
    // prevArrow: <FaChevronLeft color='#fff' />,
  };
  const thumbSetting = {
    speed: 1000,
    slidesToShow: 6,
    slidesToScroll: 1,
    infinite: false,
  };
  const [spinner, setSpinner] = useState(false);
  const [showFacilities, setShowFacilities] = useState(true);
  const [countries, setCountries] = useState([]);

  const {
    currency_id,
    user,
    tags,
    description,
    finance_available,
    warranty,
    water_test_facility,
    part_exchange_available,
  } = Object(advert);
  const { image_field, created_at, user_name, city, main_picture } =
    Object(user);
  function getCountry(countryName) {
    const country = countries.find(country => country?.id == countryName);
    return country;
  }

  const optionsData = {
    report_category: {
      copyright: 'Copyright and trademark',
      listing: 'Listing practices',
      priceGouging: 'Price gouging',
      restrictedItems: 'Prohibited and restricted items',
    },
    reason: {
      copyright: [
        {
          value: 'Counterfeit item or authenticity disclaimer',
          label: 'Counterfeit item or authenticity disclaimer',
        },
        {
          value: 'Descriptions that encourage infringement',
          label: 'Descriptions that encourage infringement',
        },
        {
          value: 'Marine item infringes on intellectual property rights',
          label: 'Marine item infringes on intellectual property rights',
        },
      ],
      listing: [
        {
          value: 'Avoiding Marine fees',
          label: 'Avoiding Marine fees',
        },
        {
          value: 'Banned or inappropriate payment methods',
          label: 'Banned or inappropriate payment methods',
        },
        {
          value: 'Compilation and informational items',
          label: 'Compilation and informational items',
        },
        {
          value: 'Duplicate listings',
          label: 'Duplicate listings',
        }, 
        {
          value: 'Feedback solicitation',
          label: 'Feedback solicitation',
        },
        {
          value: 'Fraudulent listing activities',
          label: 'Fraudulent listing activities',
        },
        {
          value: 'Inappropriate item description',
          label: 'Inappropriate item description',
        },
        {
          value: 'Inappropriate seller terms',
          label: 'Inappropriate seller terms',
        },
        {
          value: 'Links, logos, and videos',
          label: 'Links, logos, and videos',
        },
        {
          value: 'No item listings and inappropriate comments',
          label: 'No item listings and inappropriate comments',
        },
        {
          value: 'Offer to buy or sell outside Marine',
          label: 'Offer to buy or sell outside Marine',
        },
        {
          value: 'Other listing practices',
          label: 'Other listing practices',
        },
        {
          value: 'Search and browse manipulation',
          label: 'Search and browse manipulation',
        },
        {
          value: 'Stolen property',
          label: 'Stolen property',
        },
      ],
      priceGouging: [{ value: 'price Gouging', label: 'priceGouging' }],

      restrictedItems: [
        { value: 'Adult material', label: 'Adult material' },
        {
          value: 'Armed Items',
          label: 'Armed Items',
        },

        {
          value: 'Drugs, alcohol, and tobacco',
          label: 'Drugs, alcohol, and tobacco',
        },
        {
          value: 'Electronics and electronic surveillance equipment',
          label: 'Electronics and electronic surveillance equipment',
        },
        {
          value: 'Firearms, weapons, and knives',
          label: 'Firearms, weapons, and knives',
        },
        {
          value: 'Government and police-related items',
          label: 'Government and police-related items',
        },
        { value: 'Hazardous materials', label: 'Hazardous materials' },
        {
          value: 'Illegal items and items encouraging illegal activity',
          label: 'Illegal items and items encouraging illegal activity',
        },
        {
          value: "Manufacturers' coupons, gift cards, and credit cards",
          label: "Manufacturers' coupons, gift cards, and credit cards",
        },
        {
          value: 'Offensive or violent material',
          label: 'Offensive or violent material',
        },
        {
          value: 'Other prohibited or restricted items',
          label: 'Other prohibited or restricted items',
        },
      ],
    },
    detailed_reason: {
      'Counterfeit item or authenticity disclaimer': [
        {
          value: 'Counterfeit, fake, or replica items',
          label: 'Counterfeit, fake, or replica items',
        },
        {
          value: 'Disclaimers about the authenticity or legality of an Item',
          label: 'Disclaimers about the authenticity or legality of an Item',
        },
      ],
      'Descriptions that encourage infringement': [
        {
          value:
            'Description that encourages the unauthorized duplication of media',
          label:
            'Description that encourages the unauthorized duplication of media',
        },
      ],
      'Marine item infringes on intellectual property rights': [
        {
          value: 'Contact the eBay VeRO Program',
          label: 'Contact the eBay VeRO Program',
        },
      ],

      'Avoiding-eBay': [
        { value: 'catalog sales', label: 'Catalog sales' },
        {
          value: 'contact info in listings',
          label: 'Contact info in listings',
        },
        { value: 'offering choices', label: 'Offering choices' },
        {
          value: 'offering or requiring additional purchases',
          label: 'Offering or requiring additional purchases',
        },
        { value: 'offers outside of eBay', label: 'Offers outside of eBay' },
        {
          value: 'other ways of avoiding eBay fees',
          label: 'Other ways of avoiding eBay fees',
        },
        { value: 'payment surcharges', label: 'Payment surcharges' },
      ],
      'Avoiding Marine fees': [
        {
          value: 'Misleading or discouraging payments',
          label: 'Misleading or discouraging payments',
        },
        {
          value: 'Payment methods not allowed on eBay',
          label: 'Payment methods not allowed on eBay',
        },
      ],

      'Compilation and informational items': [
        { value: 'Multi-level marketing', label: 'Multi-level marketing' },
        {
          value: 'Other compilation and informational media',
          label: 'Other compilation and informational media',
        },
      ],

      'Duplicate listings': [
        { value: 'Multi-level marketing', label: 'Multi-level marketing' },
        {
          value: 'Other compilation and informational media',
          label: 'Other compilation and informational media',
        },
      ],
      'Feedback solicitation': [
        {
          value: 'Offering to buy or sell Feedback',
          label: 'Offering to buy or sell Feedback',
        },
      ],

      'Fraudulent listing activities': [
        {
          value: 'Seller is using other accounts to inflate item price',
          label: 'Seller is using other accounts to inflate item price',
        },
        {
          value: 'You suspect that a listing is fraudulent',
          label: 'You suspect that a listing is fraudulent',
        },
      ],
      'Inappropriate item description': [
        { value: 'Not hosted on Marine', label: 'Not hosted on Marine' },
        {
          value: 'Profanity, obscenity, and vulgar language',
          label: 'Profanity, obscenity, and vulgar language',
        },
        {
          value: 'Publish contact information',
          label: 'Publish contact information',
        },
      ],
      'Inappropriate seller terms': [
        { value: 'Binding bids', label: 'Binding bids' },
        {
          value: 'Presale',
          label: 'Presale',
        },
      ],
      'Links, logos, and videos': [
        {
          value: 'Adult or offensive video',
          label: 'Adult or offensive video',
        },
        {
          value: 'Links encouraging outside bids or purchases',
          label: 'Links encouraging outside bids or purchases',
        },
        {
          value: 'Links to About Me pages',
          label: 'Links to About Me pages',
        },
        {
          value: 'Other links',
          label: 'Other links',
        },
        {
          value: 'Web address included in Store name',
          label: 'Web address included in Store name',
        },
      ],
      'No item listings and inappropriate comments': [
        { value: 'Gratuitous comment', label: 'Gratuitous comment' },
        {
          value: 'Invisible or intangible',
          label: 'Invisible or intangible',
        },
        {
          value: 'Offers to trade',
          label: 'Offers to trade',
        },
        {
          value: 'Other no item listings',
          label: 'Other no item listings',
        },
        {
          value: 'Test listings',
          label: 'Test listings',
        },
        {
          value: 'Want ads or offers to buy',
          label: 'Want ads or offers to buy',
        },
      ],
      'Offer to buy or sell outside Marine': [
        {
          value: 'Listing states a buyer can purchase the item outside of eBay',
          label: 'Listing states a buyer can purchase the item outside of eBay',
        },
        {
          value: 'Video that directs the buyer off eBay',
          label: 'Video that directs the buyer off eBay',
        },
      ],
      'Other listing practices': [
        { value: 'Chance listings', label: 'Chance listings' },
        {
          value: 'Charity and fundraising',
          label: 'Charity and fundraising',
        },
        {
          value: 'Digitally delivered goods',
          label: 'Digitally delivered goods',
        },
        {
          value: 'Item location misrepresentation',
          label: 'Item location misrepresentation',
        },
        {
          value: 'Jewelry, precious metals, and loose beads',
          label: 'Jewelry, precious metals, and loose beads',
        },
        {
          value: 'Real estate',
          label: 'Real estate',
        },
      ],
      'Search and browse manipulation': [
        {
          value: 'Incorrect Item Condition',
          label: 'Incorrect Item Condition',
        },
        { value: 'Keyword spamming', label: 'Keyword spamming' },
        {
          value: 'Listing in an incorrect category',
          label: 'Listing in an incorrect category',
        },
        { value: 'Misleading title', label: 'Misleading title' },
        { value: 'Misusing a brand name', label: 'Misusing a brand name' },
        {
          value: 'Other search and browse manipulation',
          label: 'Other search and browse manipulation',
        },
      ],
      'Stolen property': [
        { value: 'Stolen property', label: 'Stolen property' },
      ],
      'price Gouging': [
        { value: 'Hygiene items', label: 'Hygiene items' },
        { value: 'Medical supplies', label: 'Medical supplies' },
        { value: 'Sanitation items', label: 'Sanitation items' },
      ],
      'Adult material': [
        {
          value: 'Adult or offensive video',
          label: 'Adult or offensive video',
        },
        { value: 'Bondage items', label: 'Bondage items' },
        {
          value: 'Images of nudity or nude art',
          label: 'Images of nudity or nude art',
        },
        {
          value: "Items that can't be listed at all",
          label: "Items that can't be listed at all",
        },
        {
          value: 'Minors or child pornography',
          label: 'Minors or child pornography',
        },
        {
          value: 'Other sexual or adult Items',
          label: 'Other sexual or adult Items',
        },
        {
          value: 'Used clothing or underwear',
          label: 'Used clothing or underwear',
        },
      ],
      'Armed Items': [
        { value: 'Guns and firearms', label: 'Guns and firearms' },
        { value: 'Knives and blades', label: 'Knives and blades' },
        { value: 'Ammunition', label: 'Ammunition' },
        { value: 'Explosives', label: 'Explosives' },
        { value: 'Military equipment', label: 'Military equipment' },
        { value: 'Other armed items', label: 'Other armed items' },
      ],
      'Drugs, alcohol, and tobacco': [
        {
          value: 'Other drugs, alcohol, and tobacco concerns',
          label: 'Other drugs, alcohol, and tobacco concerns',
        },
      ],
      'Electronics and electronic surveillance equipment': [
        {
          value: 'Other electronics and electronic surveillance concerns',
          label: 'Other electronics and electronic surveillance concerns',
        },
      ],
      'Firearms, weapons, and knives': [
        { value: 'Hand weapons', label: 'Hand weapons' },
        { value: 'Knives', label: 'Knives' },
        {
          value: 'Other firearms, weapons, and knives',
          label: 'Other firearms, weapons, and knives',
        },
      ],
      'Government and police-related items': [
        {
          value: 'Other government and police related items',
          label: 'Other government and police related items',
        },
        { value: 'Police-related items', label: 'Police-related items' },
        {
          value: 'Postal and transit uniforms',
          label: 'Postal and transit uniforms',
        },
      ],
      'Hazardous materials': [
        {
          value: 'Other hazardous materials',
          label: 'Other hazardous materials',
        },
        { value: 'Pesticides and poisons', label: 'Pesticides and poisons' },
      ],
      'Illegal items and items encouraging illegal activity': [
        {
          value: 'Circumventing customs fees',
          label: 'Circumventing customs fees',
        },
        {
          value: 'Other illegal activity concerns',
          label: 'Other illegal activity concerns',
        },
        { value: 'Stolen property', label: 'Stolen property' },
      ],
      'Manufacturers\' coupons, gift cards, and credit cards': [
        { value: 'Bulk coupon sales', label: 'Bulk coupon sales' },
        {
          value: 'Coupons for free products',
          label: 'Coupons for free products',
        },
        {
          value: 'Coupons for recalled items',
          label: 'Coupons for recalled items',
        },
        {
          value: 'Coupons printed off the Internet',
          label: 'Coupons printed off the Internet',
        },
        { value: 'Credit or debit cards', label: 'Credit or debit cards' },
        {
          value: 'Electronic or scanned coupons',
          label: 'Electronic or scanned coupons',
        },
        { value: 'Expired or used Coupons', label: 'Expired or used Coupons' },
        { value: 'Gift cards', label: 'Gift cards' },
        {
          value: 'Other coupons, gift cards, and credit card concerns',
          label: 'Other coupons, gift cards, and credit card concerns',
        },
      ],
      'Offensive or violent material': [
        {
          value: 'Jet ski crashes and accidents',
          label: 'Jet ski crashes and accidents',
        },
        {
          value: 'Violence in jet ski races',
          label: 'Violence in jet ski races',
        },
        {
          value: 'Assaults involving jet skis',
          label: 'Assaults involving jet skis',
        },
        { value: 'Weapons on jet skis', label: 'Weapons on jet skis' },
        {
          value: 'Gang activity involving jet skis',
          label: 'Gang activity involving jet skis',
        },
        {
          value: 'Terrorist activities using jet skis',
          label: 'Terrorist activities using jet skis',
        },
        {
          value: 'Extremist groups using jet skis',
          label: 'Extremist groups using jet skis',
        },
      ],
      'Other prohibited or restricted items': [
        {
          value: 'Jet ski parts and accessories',
          label: 'Jet ski parts and accessories',
        },
        { value: 'Boat propellers', label: 'Boat propellers' },
        { value: 'Ship anchors', label: 'Ship anchors' },
        {
          value: 'Jet ski lights and navigation equipment',
          label: 'Jet ski lights and navigation equipment',
        },
        { value: 'Boat radar systems', label: 'Boat radar systems' },
        {
          value: 'Ship lifeboats and safety equipment',
          label: 'Ship lifeboats and safety equipment',
        },
        {
          value: 'Modifications and customizations for jet skis',
          label: 'Modifications and customizations for jet skis',
        },
      ],
    },
  };

  const initialValues = {
    report_category: '',
    reason: '',
    detailed_reason: '',
  };

  const onSubmit = async (values, { resetForm }) => {
    setSpinner(true);
    try {
      const { data } = await api.post(`report`, values, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      toast.success(data.message);

      resetForm();
    } catch (error) {
      console.log('ErrorAYA', error);
      toast.error('An error occurred while submitting the report');
    } finally {
      setSpinner(false);
    }
  };
  const goBack = () => {
    navigate(-3);
  };

  useEffect(() => {
    // Add event listener for the popstate event
    window.addEventListener('popstate', goBack);

    // Clean up the event listener on component unmount
    return () => {
      window.removeEventListener('popstate', goBack);
    };
  }, []);

  return (
    <LoadingWrapper
      loading={loading}
      className='xl:-translate-x-0 -translate-x-1/2'
    >
      <BuyerLayout showCategoryList={false}>
        {/* {!ishandleReport && ( */}
        <div className='2xl:px-24 sm:px-10 px-4 '>
          <Link
            // to='/list'
            onClick={goBack}
            className='text-[#696E9D] text-sm flex gap-3 items-center mt-4'
          >
            <FaArrowLeft /> Back
          </Link>
          <div className='flex items-center justify-between mt-5'>
            {/* <div className="flex items-center gap-4">
              <FaHeart
                color="#696E9D"
                size={20}
                data-tooltip-id="my-tooltip-3"
              />
              <FaShare
                color="#696E9D"
                size={20}
                data-tooltip-id="my-tooltip-4"
              />
            </div> */}
          </div>
          <Tooltip
            id='my-tooltip-3'
            place='bottom'
            content='Add To Favourites'
          />

          <Tooltip id='my-tooltip-4' place='bottom' content='Share Now' />
          {/* <p className='text-sm font-semibold text-[#696E9D] mt-3'>
              {condition?.name}
            </p> */}
          <SwiperSlider advert={advert} />

          <div className='w-[100%] flex justify-between items-center'>
            <div className='w-full'>
              <div className='text-lg mt-2 md:-mt-0 w-full'>
                <p className='text-3xl font-medium break-words		 text-[#0D1A8B]'>
                  {advert.title}
                </p>
                <p className='text-sm'>{advert.sub_title}</p>
                <div className='flex flex-wrap items-center mt-2 mb-2 gap-4 sm:text-base text-sm'>
                  {tags?.map(({ id, name }) => {
                    return (
                      <p
                        key={id}
                        className='text-[#fff] text-sm bg-[#0D1A8B] rounded-md font-medium p-1'
                      >
                        {name}
                      </p>
                    );
                  })}
                </div>
                <span className='font-medium md:hidden block  text-2xl text-[#0D1A8B]'>
                  {advert?.currency?.symbol}

                  {advert?.price}
                </span>
                <span className='text-sm md:hidden block  font-medium text-[#0D1A8B]'>
                  {' '}
                  {advert?.tax?.value
                    ? `Tax: ${advert.tax.value}%`
                    : 'Non Taxable'}
                </span>
                <div className='flex md:hidden  flex-row'>
                  <CiLocationOn color='text-[#0D1A8B]' />
                  <p className='text-sm '>{city} </p>
                  <br></br>
                </div>
              </div>{' '}
              <p className='text-xs md:block hidden -me-8 md:-me-0 font-semibold text-[#696E9D]'></p>
              {/* <p className='text-xs md:block hidden  -me-8 md:-me-0 font-semibold text-[#696E9D]'>
                {advert.sub_title}
              </p> */}
            </div>
            <div className='flex flex-col justify-start xl:hidden items-start'>
              {/* <p className='text-[#11133D] flex font-semibold sm:text-4xl text-2xl'>
                {advert?.currency?.symbol}
                {advert?.price}
                <span className='top-0 -right-12 md:-right-0'>
                  {advert?.trailers == 'yes' ? (

                    <img src={GreenTrailer} className='w-10' />

                  ) : advert?.trailers == 'no' ? (
                    <img src={noTrailer} className='w-10' />
                  ) : (
                    <img src={noTrailer} className='w-10' />
                  )}
                </span>
              </p> */}
              {/* <p className='text-[#696E9D] -mt-2 md:-mt-0 text-sm'>
                {advert?.tax?.value
                  ? `Tax: ${advert.tax.value}%`
                  : 'Non Taxable'}
              </p> */}
            </div>
          </div>

          <div className='w-11/12 text-start '>
            {' '}
            {/* <p className='text-xs md:hidden block -mt-5 md:-mt-0 -me-8 md:-me-0 font-semibold text-[#696E9D]'>
              {advert.sub_title}
            </p> */}
          </div>
          {price_type == '1' ? (
            <div className='sm:hidden block'>
              <OfferSectionHeader advert={advert} />
            </div>
          ) : (
            ''
          )}
          <div className='flex xl:flex-row flex-col gap-2 md:gap-6 mt-2 items-start '>
            <div
              className={`${price_type == 'enterInfo' ? 'xl:w-8/12' : 'w-full'
                }  w-full overflow-x-hidden`}
            >
              <div className='extraSm:hidden lg:block sm:overflow-x-hidden overflow-x-scroll tabs-div'>
                <Tabs
                  tabs={tabs}
                  selectedTab={selectedTab}
                  handleTabClick={handleTabClick}
                  className='sm:text-base text-sm sm:w-full'
                />
              </div>
              <div className=' extraSm:hidden lg:block tab-content xl:px-6 py-10'>
                {selectedTab === 'itemOverview' && (
                  <ItemOverview advert={advert} />
                )}
                {selectedTab === 'specifications' && (
                  <Specifications advert={advert} />
                )}
                {selectedTab === 'itemVideos' && <ItemVideos advert={advert} />}
              </div>
              <div className='extraSm:block lg:hidden'>
                <MobileDropdownMenu advert={advert} title={'Overview'} />
                <MobileDropdownMenu advert={advert} title={'Specifications'} />
                <MobileDropdownMenu advert={advert} title={'Videos'} />
              </div>
              <div>
                <p className='text-[#11133D] font-semibold sm:text-2xl text-xl mt-14 mb-2'>
                  Seller Notes
                </p>
                <p className='text-[#8891B2] sm:leading-loose sm:text-base text-sm leading-loose'>
                  {description}
                </p>

                <button
                  className='text-red-700 font-medium  utline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150'
                  type='button'
                  onClick={() => setShowModal(true)}
                >
                  Report This Ad
                </button>

                {/* <div className="flex smallLg:flex-row flex-col items-center mt-6 gap-3">
              <img
                className="smallLg:w-auto w-full"
                src={require("../../assets/boat.png")}
              />
              <div className="flex smallLg:flex-col gap-3 smallLg:w-auto w-full sm:flex-nowrap flex-wrap">
                <img
                  className="smallLg:w-auto w-full"
                  src={require("../../assets/boat-2.png")}
                />
                <img
                  className="smallLg:w-auto w-full"
                  src={require("../../assets/boat-3.png")}
                />
              </div>
            </div> */}
              </div>
            </div>
            {price_type == 'enterInfo' ? (
              <MakeOfferSection advert={advert} />
            ) : (
              ''
            )}
          </div>

          <div className='mt-28 mb-10'>
            <HomeHeading heading='More Like This' />
            <div className=' mt-5 grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-10 '>
              {sliceListings?.length == 0 ? (
                <p>No Related Listings Found</p>
              ) : (
                sliceListings?.map(
                  ({
                    id,
                    title,
                    price,
                    user,
                    category_id,
                    images,
                    advert_package_id,
                    advert_package,
                    company_logo,
                    country,
                  }) => (
                    <SpotLightListings
                      advert={advert}
                      user={user}
                      make={make}
                      model={model}
                      category={category}
                      year={year}
                      key={id}
                      id={id}
                      title={title}
                      category_id={category_id}
                      price={price}
                      image={images[0]?.image}
                      company_logo={company_logo}
                      country={country}
                      advertID={
                        +advert_package_id > 4
                          ? +advert_package_id - 4
                          : +advert_package_id - 1
                      }
                      advert_package={advert_package}
                      setRefresh={setRefresh}
                    />
                  )
                )
              )}
            </div>
          </div>
        </div>
        <>
          {showModal ? (
            <>
              <div className='justify-center flex overflow-x-auto overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none'>
                <div className='relative w-full my-10 mx-auto max-w-3xl'>
                  <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                    <div className='p-4'>
                      <div className='flex justify-between items-center py-4'>
                        <HomeHeading heading='Report this ad' />
                        <br />
                        <button
                          type='button'
                          className='bg-red rounded-lg'
                          onClick={() => setShowModal(false)}
                        >
                          <svg
                            className='w-6 h-6 text-gray-700 hover:text-gray-500'
                            fill='none'
                            stroke-linecap='round'
                            stroke-linejoin='round'
                            stroke-width='2'
                            viewBox='0 0 24 24'
                            stroke='currentColor'
                          >
                            <path d='M6 18L18 6M6 6l12 12'></path>
                          </svg>
                        </button>
                      </div>
                      <div
                        className='flex flex-col lg:flex-row rounded-lg w-[100%] 
                       border p-2'
                      >
                        <div className='bg-center bg-no-repeat rounded-lg w-full lg:w-[300px] overflow-hidden'>
                          <Slider
                            className='main-slider'
                            {...settings}
                            asNavFor={nav1}
                            ref={slider => setSlider1(slider)}
                          >
                            {' '}
                            <div className='h-[150px] md:w-full  overflow-hidden rounded-lg'>
                              {advert?.images?.map((item, idx) => (
                                <div key={item.id}>
                                  <img
                                    className='w-full h-full object-cover'
                                    src={item.image}
                                    alt={item.alt}
                                  />
                                </div>
                              ))}
                            </div>
                          </Slider>
                        </div>
                        <div className='flex flex-col  justify-start items-start w-[100%] px-2  md:px-2 lg:ps-4 lg:p-0'>
                          <div className='flex justify-between lg:items-center w-full mt-0 md:mt-4 lg:mt-0'>
                            <div className='flex justify-between items-center w-full'>
                              <div>
                                <p className='text-[#11133D] lg:ms-0 ps:2 md:ps-0 text-[15px] lg:text-[20px]'>
                                  {advert.title} | {advert.year}
                                </p>
                              </div>

                              <div className='flex items-center'>
                                <p className='mt-3'>
                                  {advert?.currency?.symbol}
                                  {advert?.price}
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className='lg:w-[90%] ms-0 md:ms-0 w-full'>
                            <div className='flex flex-wwrap justify-start lg:justify-between items-center w-full'>
                              <div className='flex justify-start items-center mb-0 md:mb-4 lg:mb-0 w-full lg:w-auto'>
                                <img
                                  src='/ListingCard/manufacturer-svgrepo-com 1.svg'
                                  alt=''
                                  className='w-[20px] h-[20px] hidden md:block'
                                />
                                <div className='flex flex-col justify-start items-start md:ml-2 ml-0 mt-5'>
                                  <p className='text-[#11133D] text-[10px] lg:text-[15px] font-medium'>
                                    Make
                                  </p>
                                  <p className='text-[#696E9D] text-[10px] lg:text-[15px] font-normal '>
                                    {make?.name}
                                  </p>
                                </div>
                              </div>
                              <div className='flex justify-start mx-auto sm:mx-0 items-center mb-0 md:mb-4 lg:mb-0 w-full lg:w-auto'>
                                <img
                                  src='/ListingCard/shoppingmode.svg'
                                  alt=''
                                  className='w-[20px] h-[20px] hidden md:block'
                                />
                                <div className='flex flex-col justify-start items-start md:ml-2 ml-0 mt-5 w-full overflow-hidden'>
                                  <p className='text-[#11133D] text-[10px] lg:text-[15px] font-medium'>
                                    Model
                                  </p>
                                  <p className='text-[#696E9D] text-[10px] lg:text-[15px] font-normal overflow-hidden overflow-ellipsis'>
                                    {model?.name && model.name.length > 7
                                      ? `${model.name.slice(0, 5)}...`
                                      : model?.name}
                                  </p>
                                </div>
                              </div>
                              <div className='flex justify-start items-center mb-0 md:mb-4 lg:mb-0 w-full lg:w-auto'>
                                <img
                                  src='/ListingCard/Frame.svg'
                                  alt=''
                                  className='w-[20px] h-[20px] hidden md:block'
                                />
                                <div className='flex flex-col justify-start items-start md:ml-2 ml-0 mt-5'>
                                  <p className='text-[#11133D] text-[10px] lg:text-[15px] font-medium'>
                                    Condition
                                  </p>
                                  <p className='text-[#696E9D] text-[10px]  lg:text-[15px] font-normal'>
                                    {condition?.name}
                                  </p>
                                </div>
                              </div>
                              <div className='flex justify-start ms-3 md:ms-0 items-center mb-0 md:mb-4 lg:mb-0 w-full lg:w-auto'>
                                <img
                                  src='/ListingCard/Frame (1).svg'
                                  alt=''
                                  className='w-[20px] h-[20px] hidden md:block'
                                />
                                <div className='flex flex-col justify-start items-start md:ml-2 ml-0 mt-5'>
                                  <p className='text-[#11133D] text-[10px] lg:text-[15px] font-medium'>
                                    Year
                                  </p>
                                  <p className='text-[#696E9D] text-[10px] lg:text-[15px] font-normal'>
                                    {year}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                          <hr className='bg-[#F1E5CA] border-[1px] w-[100%] mt-2 mx-auto lg:pe-4' />

                          <div className='flex gap-4 items-center '>
                            <img
                              src={image_field || main_picture || userProfile}
                              className='rounded-lg w-[40px] h-[40px] object-cover'
                            />
                            <div>
                              <p className='text-[#11133D] font-semibold'>
                                {user_name}
                              </p>
                              <p className='text-sm text-[#696E9D]'>
                                Member Since{' '}
                                {convertTimestampToMonthYear(created_at)}
                              </p>
                              <p className='text-[#11133D] font-semibold text-sm'>
                                {city}, {getCountry(country)?.name}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className='mt-6'>
                        {/* <Formik
                          onSubmit={onSubmit}
                          initialValues={initialValues}
                        >
                          {({ values }) => (
                          <form>
                            <div className='mb-4'>
                              <label
                                htmlFor='report-category'
                                className='block text-gray-700 mb-2'
                              >
                                Report category
                              </label>

                              <Field
                                as='select'
                                id='report-category'
                                name='report_category'
                                className='w-full border border-gray-300 rounded-md p-2'
                                value={report_category}
                                onChange={handleCategoryChange}
                              >
                                <option value=''>Select a category</option>
                                {Object.entries(optionsData.report_category).map(
                                  ([key, label]) => (
                                    <option key={key} value={key}>
                                      {label}
                                    </option>
                                  )
                                )}
                              </Field>
                            </div>

                            <div className='mb-4'>
                              <label
                                htmlFor='reason'
                                className='block text-gray-700 mb-2'
                              >
                                Reason for report
                              </label>
                              <Field
                                as='select'
                                id='reason'
                                name='reason'
                                className='w-full border border-gray-300 rounded-md p-2'
                                value={reason}
                                onChange={handleReasonChange}
                                disabled={!report_category}
                              >
                                <option value=''>Select a reason</option>
                                {report_category &&
                                  optionsData.reason[report_category].map(
                                    option => (
                                      <option
                                        key={option.value}
                                        value={option.value}
                                      >
                                        {option.label}
                                      </option>
                                    )
                                  )}
                              </Field>
                            </div>

                            <div className='mb-4'>
                              <label
                                htmlFor='detailed_reason'
                                className='block text-gray-700 mb-2'
                              >
                                Detailed Reason
                              </label>
                              <Field
                                as='select'
                                id='detailed_reason'
                                name='detailed_reason'
                                className='w-full border border-gray-300 rounded-md p-2'
                                value={detailed_reason}
                                onChange={handleDetailedReasonChange}
                                disabled={!reason}
                              >
                                <option value=''>
                                  Select a detailed reason
                                </option>
                                {reason &&
                                  optionsData.detailed_reason[reason].map(
                                    option => (
                                      <option
                                        key={option.value}
                                        value={option.value}
                                      >
                                        {option.label}
                                      </option>
                                    )
                                  )}
                              </Field>
                            </div>

                            <button
                              type='submit'
                              className='w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600'
                            >
                              Report now
                            </button>
                          </form>
                          )}
                        </Formik> */}
                        <Formik
                          initialValues={initialValues}
                          onSubmit={onSubmit}
                        >
                          {({ values, handleChange, handleSubmit }) => (
                            <Form onSubmit={handleSubmit}>
                              <div className='mb-4'>
                                <label
                                  htmlFor='report_category'
                                  className='block text-gray-700 mb-2'
                                >
                                  Report category
                                </label>
                                <Field
                                  as='select'
                                  id='report_category'
                                  name='report_category'
                                  className='w-full border border-gray-300 rounded-md p-2'
                                  onChange={(e) => {
                                    handleChange(e); 
                                    handleChange({ target: { name: 'reason', value: '' } });
                                    handleChange({ target: { name: 'detailed_reason', value: '' } });
                                  }}
                                >
                                  <option value=''>Select a category</option>
                                  {Object.entries(
                                    optionsData?.report_category
                                  )?.map(([key, label]) => (
                                    <option key={key} value={key}>
                                      {label}
                                    </option>
                                  ))}
                                </Field>
                              </div>

                              <div className='mb-4'>
                                <label
                                  htmlFor='reason'
                                  className='block text-gray-700 mb-2'
                                >
                                  Reason for report
                                </label>
                                <Field
                                  as='select'
                                  id='reason'
                                  name='reason'
                                  className='w-full border border-gray-300 rounded-md p-2'
                                  onChange={(e) => {
                                    handleChange(e); 
                                    handleChange({ target: { name: 'detailed_reason', value: '' } });
                                  }}
                                  disabled={!values.report_category}
                                >
                                  <option value=''>Select a reason</option>
                                  {values.report_category &&
                                    optionsData?.reason[
                                      values.report_category
                                    ]?.map(option => (
                                      <option
                                        key={option.value}
                                        value={option.value}
                                      >
                                        {option.label}
                                      </option>
                                    ))}
                                </Field>
                              </div>

                              <div className='mb-4'>
                                <label
                                  htmlFor='detailed_reason'
                                  className='block text-gray-700 mb-2'
                                >
                                  Detailed Reason
                                </label>
                                <Field
                                  as='select'
                                  id='detailed_reason'
                                  name='detailed_reason'
                                  className='w-full border border-gray-300 rounded-md p-2'
                                  onChange={handleChange}
                                  disabled={!values.reason}
                                >
                                  <option value=''>
                                    Select a detailed reason
                                  </option>
                                  {values.reason &&
                                    optionsData.detailed_reason[
                                      values.reason
                                    ]?.map(option => (
                                      <option
                                        key={option.value}
                                        value={option.value}
                                      >
                                        {option.label}
                                      </option>
                                    ))}
                                </Field>
                              </div>

                              <button
                                type='submit'
                                className='w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600'
                              >
                                Report now
                              </button>
                            </Form>
                          )}
                        </Formik>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Background overlay */}
              <div className='opacity-25 fixed inset-0 z-40 bg-black'></div>
            </>
          ) : null}
        </>
      </BuyerLayout>
    </LoadingWrapper>
  );
};

export default ItemDetailPage;
