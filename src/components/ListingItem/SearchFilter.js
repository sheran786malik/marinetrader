// import axios from 'axios';
// import { Form, Formik } from 'formik';
// import React, { useContext, useEffect, useState } from 'react';
// import { Oval } from 'react-loader-spinner';
// import { SERVER_BASE_URL, categoriesList } from '../..';
// import { AuthContext } from '../../Context/AuthContext';
// import { useWindowSize } from '../../Hooks/windowResize';
// import { yearsArray } from '../../utils/DummyData';
// import SelectDropdown from '../SelectDropdown';

// const SearchFilter = ({
//   setSearchedListings,
//   setLoading,
//   setCategoryName,
//   make,
//   model,
//   condition,
//   type,
//   year,
// }) => {
//   const [width] = useWindowSize();
//   const [showFilterMenu, setShowFilterMenu] = useState(width > 900);
//   const [spinner, setSpinner] = useState(false);
//   const [modals, setModals] = useState([]);
//   const [refresh, setRefresh] = useState('');

//   console.log(make, model);

//   useEffect(() => {
//     setShowFilterMenu(width > 900);
//   }, [width]);

//   const { selectedCategory, conditions, makes, types, dispatch, categories } =
//     useContext(AuthContext);
//   const fetchModalsByMake = async () => {
//     console.log(refresh);
//     console.log('Before Fetching');
//     console.log(fetchModalsByMake);
//     try {
//       const { data } = await axios.get(
//         `${SERVER_BASE_URL}/models?make_id=${refresh}&category_id=${selectedCategory?.id}`
//       );
//       setModals(data.data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     if (selectedCategory) {
//       fetchModalsByMake();
//     }
//   }, [selectedCategory, refresh]);

//   const initialValues = {
//     setCategoryName: selectedCategory?.id || '',
//     make: make || '',
//     model: model || '',
//     year: year || '',
//     type: type || '',
//     condition: condition || '',
//   };

//   const handleSubmit = async values => {
//     setSpinner(true);
//     const filterParams = {};
//     Object.keys(values).forEach(key => {
//       if (values[key]) {
//         filterParams[key] = values[key];
//       }
//     });
//     setCategoryName(selectedCategory?.name);
//     const queryString = new URLSearchParams(filterParams).toString();
//     let newString = queryString + '&category=' + (selectedCategory?.id || '');
//     const searchUrl = `${SERVER_BASE_URL}?${queryString}${newString}`;

//     console.log(searchUrl);

//     try {
//       const { data } = await axios.get(searchUrl);
//       setSearchedListings(data.data);
//       setLoading(false);
//       setSpinner(false);
//     } catch (error) {
//       console.log(error);
//       setSpinner(false);
//     }
//   };
//   console.log('Start');
//   console.log(selectedCategory);
//   const [isContentVisible, setIsContentVisible] = useState(false);
//   const [isBorderVisible, setIsBorderVisible] = useState(true);

//   const toggleContent = () => {
//     setIsContentVisible(prevState => !prevState);
//     setIsBorderVisible(prevState => !prevState);
//   };
//   return (
//     <>
//       <div>
//         <div
//           className={`flex justify-between items-center w-full  ${
//             isBorderVisible ? 'mb-3 border-b-2 border-b-[#EBECEC]' : ''
//           } px-2 pt-5 pb-2`}
//         >
//           <p className='text-[#11133D] text-base'>Filter</p>
//           <img
//             src={isContentVisible ? '/DownArrow.svg' : '/upArrow.svg'}
//             alt='upArrow'
//             className='w-[16px] h-[8px]'
//             onClick={toggleContent}
//           />
//         </div>

//         {isContentVisible && (
//           <>
//             <Formik initialValues={initialValues} onSubmit={handleSubmit}>
//               {({ setFieldValue, values }) => (
//                 <Form
//                   className={`flex smallLg:flex-row flex-col gap-3 smallLg:items-end w-full border-t-2 border-b-2 py-6 mb-10 `}
//                 >
//                   <div >
//                     <SelectDropdown
//                       value={selectedCategory?.id}
//                       options={categories}
//                       label='Category'
//                       name='category'
//                       onChange={e => {
//                         const categoryId = e.target.value;
//                         // setFieldValue('category', categoryId);
//                         setFieldValue('category', e.target.value);
//                         setRefresh(categoryId);

//                         const selected = categories.find(
//                           category => category.id === categoryId
//                         );
//                         dispatch({
//                           type: 'SELECTED_CATEGORY',

//                           // type: 'SET_SELECTED_CATEGORY',
//                           // payload: selected,
//                           payload: {
//                             name: categoriesList[e.target.value],
//                             id: e.target.value,
//                           },
//                         });
//                       }}
//                     />
//                   </div>

//                   {/* <SelectDropdown
//               value={values.make}
//               options={makes}
//               label='Make'
//               name='make'
//               onChange={e => {
//                 setFieldValue('make', e.target.value);
//                 setRefresh(e.target.value);
//               }}
//             /> */}

//                   <SelectDropdown
//                     value={values?.make}
//                     label='Make'
//                     name='make'
//                     options={makes}
//                     onChange={e => {
//                       setFieldValue('make', e.target.value);
//                       setRefresh(e.target.value);
//                     }}
//                   />

//                   {/* <SelectDropdown
//               value={values.model}
//               options={modals}
//               label='Model'
//               name='model'
//               onChange={e => {
//                 setFieldValue('model', e.target.value);
//               }}
//             /> */}
//                   <SelectDropdown
//                     label='Model'
//                     name='model'
//                     options={modals}
//                     value={values?.model}
//                     onChange={e => {
//                       setFieldValue('model', e.target.value);
//                     }}
//                   />

//                   {/* <SelectDropdown
//               options={types}
//               label='Type'
//               name='type'
//               value={values.type}
//               onChange={e => {
//                 setFieldValue('type', e.target.value);
//               }}
//             /> */}
//                   <SelectDropdown
//                     label='Type'
//                     name='type'
//                     options={types}
//                     value={values?.type}
//                     onChange={e => {
//                       setFieldValue('type', e.target.value);
//                     }}
//                   />

//                   <SelectDropdown
//                     value={values.condition}
//                     options={conditions}
//                     label='Condition'
//                     name='condition'
//                     onChange={e => {
//                       setFieldValue('condition', e.target.value);
//                     }}
//                   />
//                   <SelectDropdown
//                     value={values.year}
//                     options={yearsArray}
//                     label='Year'
//                     name='year'
//                     onChange={e => {
//                       setFieldValue('year', e.target.value);
//                     }}
//                   />
//                   <button
//                     type='submit'
//                     className='bg-[#0D1A8B] min-w-[104px] min-h-[48px] hover:bg-[#0a1dbd] text-white py-3 px-6 font-medium rounded-lg smallLg:mt-0 mt-4'
//                   >
//                     {spinner ? (
//                       <Oval
//                         secondaryColor='#fff'
//                         color='#fff'
//                         width={20}
//                         height={20}
//                         wrapperClass='justify-center'
//                       />
//                     ) : (
//                       'Search'
//                     )}
//                   </button>
//                 </Form>
//               )}
//             </Formik>
//           </>
//         )}
//       </div>
//     </>
//   );
// };

// export default SearchFilter;
import axios from 'axios';
import { Form, Formik } from 'formik';
import React, { useContext, useEffect, useState } from 'react';
import { Oval } from 'react-loader-spinner';
import { SERVER_BASE_URL, categoriesList } from '../..';
import { AuthContext } from '../../Context/AuthContext';
import { useWindowSize } from '../../Hooks/windowResize';
import { yearsArray } from '../../utils/DummyData';
import SelectDropdown from '../SelectDropdown';

const SearchFilter = ({
  setSearchedListings,
  setLoading,
  setCategoryName,
  make,
  model,
  condition,
  type,
  year,
}) => {
  const [width] = useWindowSize();
  const [showFilterMenu, setShowFilterMenu] = useState(width > 900);
  const [spinner, setSpinner] = useState(false);
  const [modals, setModals] = useState([]);
  const [refresh, setRefresh] = useState('');

  console.log(make, model);

  useEffect(() => {
    setShowFilterMenu(width > 900);
  }, [width]);

  const { selectedCategory, conditions, makes, types, dispatch, categories } =
    useContext(AuthContext);

    const fetchModalsByMake = async () => {
    console.log(refresh);
    console.log('Before Fetching');
    console.log(fetchModalsByMake);
    try {
      const { data } = await axios.get(
        `${SERVER_BASE_URL}/models?make_id=${refresh}&category_id=${selectedCategory?.id}`
      );
      setModals(data.data);
      console.log('Search Filter Api', data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (selectedCategory) {
      fetchModalsByMake();
    }
  }, [selectedCategory, refresh]);

  const initialValues = {
    setCategoryName: selectedCategory?.id || '',
    make: make || '',
    model: model || '',
    year: year || '',
    type: type || '',
    condition: condition || '',
  };

  const handleSubmit = async values => {
    setSpinner(true);
    const filterParams = {};
    Object.keys(values).forEach(key => {
      if (values[key]) {
        filterParams[key] = values[key];
      }
    });
    setCategoryName(selectedCategory?.name);
    const queryString = new URLSearchParams(filterParams).toString();
    let newString = queryString + '&category=' + (selectedCategory?.id || '');
    const searchUrl = `${SERVER_BASE_URL}?${queryString}${newString}`;

    console.log('Search Url', searchUrl);

    try {
      const { data } = await axios.get(searchUrl);
      setSearchedListings(data.data);
      setLoading(false);
      setSpinner(false);
    } catch (error) {
      console.log(error);
      setSpinner(false);
    }
  };
  
  console.log('Start');
  console.log(selectedCategory);
  const [isContentVisible, setIsContentVisible] = useState(false);
  const [isBorderVisible, setIsBorderVisible] = useState(true);

  const toggleContent = () => {
    setIsContentVisible(prevState => !prevState);
    setIsBorderVisible(prevState => !prevState);
  };

  return (
    <>
      <div>
        {width <= 900 && (
          <div
            className={`flex justify-between items-center w-full  ${
              isBorderVisible ? 'mb-3 border-b-2 border-b-[#EBECEC]' : ''
            } px-2  pb-2`}
          >
            <p className='text-[#11133D] text-base'>Filter</p>
            <img
              src={isContentVisible ? '/DownArrow.svg' : '/upArrow.svg'}
              alt='upArrow'
              className='w-[16px] h-[8px]'
              onClick={toggleContent}
            />
          </div>
        )}

        {(isContentVisible || width > 900) && (
          <>
            <Formik initialValues={initialValues} onSubmit={handleSubmit}>
              {({ setFieldValue, values }) => (
                <Form
                  className={`flex smallLg:flex-row flex-col gap-3 smallLg:items-end w-full border-t-2 border-b-2 py-6 mb-10 `}
                >
                  <div className='block md:hidden'>
                    <SelectDropdown
                      value={selectedCategory?.id}
                      options={categories}
                      label='Category'
                      name='category'
                      onChange={e => {
                        const categoryId = e.target.value;
                        setFieldValue('category', e.target.value);
                        setRefresh(categoryId);

                        const selected = categories.find(
                          category => category.id === categoryId
                        );
                        dispatch({
                          type: 'SELECTED_CATEGORY',
                          payload: {
                            name: categoriesList[e.target.value],
                            id: e.target.value,
                          },
                        });
                      }}
                    />
                  </div>

                  <SelectDropdown
                    value={values?.make}
                    label='Make'
                    name='make'
                    options={makes}
                    onChange={e => {
                      setFieldValue('make', e.target.value);
                      setRefresh(e.target.value);
                    }}
                  />

                  <SelectDropdown
                    label='Model'
                    name='model'
                    options={modals}
                    value={values?.model}
                    onChange={e => {
                      setFieldValue('model', e.target.value);
                    }}
                  />

                  <SelectDropdown
                    label='Type'
                    name='type'
                    options={types}
                    value={values?.type}
                    onChange={e => {
                      setFieldValue('type', e.target.value);
                    }}
                  />

                  <SelectDropdown
                    value={values.condition}
                    options={conditions}
                    label='Condition'
                    name='condition'
                    onChange={e => {
                      setFieldValue('condition', e.target.value);
                    }}
                  />
                  <SelectDropdown
                    value={values.year}
                    options={yearsArray}
                    label='Year'
                    name='year'
                    onChange={e => {
                      setFieldValue('year', e.target.value);
                    }}
                  />
                  <button
                    type='submit'
                    className='bg-[#0D1A8B] min-w-[104px] min-h-[48px] hover:bg-[#0a1dbd] text-white py-3 px-6 font-medium rounded-lg smallLg:mt-0 mt-4'
                  >
                    {spinner ? (
                      <Oval
                        secondaryColor='#fff'
                        color='#fff'
                        width={20}
                        height={20}
                        wrapperClass='justify-center'
                      />
                    ) : (
                      'Search'
                    )}
                  </button>
                </Form>
              )}
            </Formik>
          </>
        )}
      </div>
    </>
  );
};

export default SearchFilter;
