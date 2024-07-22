import axios from 'axios';
import { Field, Form, Formik } from 'formik';
import React, { useContext, useEffect, useState } from 'react';
import { Oval } from 'react-loader-spinner';
import ReactSlider from 'react-slider';
import { SERVER_BASE_URL, categoriesList } from '../..';
import { AuthContext } from '../../Context/AuthContext';
import { useWindowSize } from '../../Hooks/windowResize';
import { yearsArray } from '../../utils/DummyData';
import SelectDropdown from '../SelectDropdown';
import './PriceSliderSearchFilter.css';
import { useLocation } from 'react-router-dom';

const SearchFilter = ({
  setSearchedListings,
  setLoading,
  setCategoryName,
  queryState,

  make,
  model,
  condition,
  type,
  year,
  price_to,
  price_from,
}) => {
  const [width] = useWindowSize();
  const [showFilterMenu, setShowFilterMenu] = useState(width > 900);
  const [spinner, setSpinner] = useState(false);
  const [modals, setModals] = useState([]);
  const [refresh, setRefresh] = useState('');

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);


  const { selectedCategory, conditions, makes, types, dispatch, categories } =
    useContext(AuthContext);

  const fetchModalsByMake = async () => {
    try {
      let category = categories?.find(itm => itm?.slug == selectedCategory?.id || itm?.id == selectedCategory?.id)?.id
      const { data } = await axios.get(
        `${SERVER_BASE_URL}/models?make_id=${refresh}&category_id=${category}`
      );
      setModals(data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (selectedCategory) {
      fetchModalsByMake();
    }
  }, [selectedCategory, refresh]);

  useEffect(() => {
    setShowFilterMenu(width > 900);
  }, [width]);

  const initialValues = {
    category: queryState.category || selectedCategory?.id || '',
    make: queryState.make || '',
    model: queryState.model || '',
    year: queryState.year || '',
    type: queryState.type || '',
    condition: queryState.condition || '',
    price_to: queryState.price_to || 150000,
    price_from: queryState.price_from || 0,
  };

  const handleSubmit = async values => {
    setSpinner(true);

    let category = categories?.find(itm => itm?.slug == selectedCategory?.id || itm?.id == selectedCategory?.id)?.id
    try {
      const { data } = await axios.get(`${SERVER_BASE_URL}`, {
        params: {
          ...values,
          category: category
        },
      });

      setSearchedListings(data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);

      if (axios.isAxiosError(error)) {
        console.error('Axios error:', error.message);
      } else {
        console.error('Other error:', error.message);
      }
    } finally {
      setSpinner(false);
    }
  };

  useEffect(() => {
    handleSubmit(initialValues)
  }, [])


  const toggleContent = () => {
    setShowFilterMenu(prevState => !prevState);
  };

  return (
    <>
      <div>
        {width <= 900 && (
          <div
            className={`flex justify-between items-center w-full  ${showFilterMenu ? 'mb-3 border-b-2 border-b-[#EBECEC]' : ''
              } px-2  pb-2`}
          >
            <p className='text-[#11133D] text-base'>Filter</p>
            <img
              src={showFilterMenu ? '/DownArrow.svg' : '/upArrow.svg'}
              alt='upArrow'
              className='w-[16px] h-[8px]'
              onClick={toggleContent}
            />
          </div>
        )}

        {(showFilterMenu || width > 900) && (
          <>
            <Formik initialValues={initialValues} onSubmit={handleSubmit}>
              {({ setFieldValue, values }) => (
                <Form
                  className={`flex flex-col smallLg:flex-row gap-3 smallLg:items-end w-full border-t-2 border-b-2 py-6 mb-10`}
                >
                  <div className='w-full'>
                    <div className='flex flex-col lg:flex-row gap-3 justify-between items-center w-full'>
                      <div className='block md:hidden lg:smallLg:w-3/12 w-full'>
                        <SelectDropdown
                          value={selectedCategory?.id}
                          options={categories}
                          label='Category'
                          name='category'
                          onChange={e => {
                            const categoryId = e.target.value;
                            setFieldValue('category', categoryId);
                            setRefresh(categoryId);

                            const selected = categories.find(
                              category => category.id === categoryId
                            );
                            dispatch({
                              type: 'SELECTED_CATEGORY',
                              payload: {
                                name: categoriesList[categoryId],
                                id: categoryId,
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
                          const makeId = e.target.value;
                          setFieldValue('make', makeId);
                          setRefresh(makeId);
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
                    </div>

                    <div className='mt-3'>
                      <div className='flex flex-col lg:flex-row justify-between items-center w-full'>
                        <div className='w-full lg:smallLg:w-3/12'>
                          <div className='w-full lg:w-[390%]'>
                            <SelectDropdown
                              value={values.year}
                              options={yearsArray}
                              label='Year'
                              name='year'
                              onChange={e => {
                                setFieldValue('year', e.target.value);
                              }}
                            />
                          </div>
                        </div>

                        <div className='w-full mt-4 lg:smallLg:w-6/12'>
                          <ReactSlider
                            value={[values.price_from, values.price_to]}
                            onBeforeChange={value => {
                              setFieldValue('price_from', value[0]);
                              setFieldValue('price_to', value[1]);
                            }}
                            onChange={value => {
                              let queryParams = new URLSearchParams(window.location.search);
                              queryParams.set('price_from', value[0]);
                              queryParams.set('price_to', value[1]);
                              const newUrl = `${window.location.pathname}?${queryParams.toString()}`;
                              window.history.replaceState(null, '', newUrl);
                              setFieldValue('price_from', value[0]);
                              setFieldValue('price_to', value[1]);
                            }}
                            min={0}
                            max={150000}
                            className='se-horizontal-slider'
                            thumbClassName='se-example-thumb'
                            trackClassName='se-example-track'
                            renderThumb={(props, state) => (
                              <div {...props}>{state.valueNow}</div>
                            )}
                          />
                          <Field type='hidden' name='price_from' />
                          <Field type='hidden' name='price_to' />
                        </div>

                        <div className='flex-1 text-end mt-4 lg:mt-0'>
                          <button
                            type='submit'
                            className='bg-[#0D1A8B] min-w-[104px] min-h-[48px] hover:bg-[#0a1dbd] text-white py-3 px-6 font-medium rounded-lg'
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
                        </div>
                      </div>
                    </div>
                  </div>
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
