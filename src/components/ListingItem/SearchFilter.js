import axios from 'axios';
import { Form, Formik } from 'formik';
import React, { useContext, useEffect, useState } from 'react';
import { Oval } from 'react-loader-spinner';
import { SERVER_BASE_URL } from '../..';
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
    try {
      const { data } = await axios.get(
        `${SERVER_BASE_URL}/models?make_id=${refresh}&category_id=${selectedCategory?.id}`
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

  const initialValues = {
    setCategoryName: '',
    make: '',
    model: '',
    year: '',
    type: '',
    condition: '',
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

    console.log(searchUrl);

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
  console.log('Geting Seleted Category');
  console.log(categories);
  console.log(setCategoryName);
  return (
    <>
      <Formik initialValues={initialValues} onSubmit={handleSubmit}>
        {({ setFieldValue, values }) => (
          <Form
            className={`flex smallLg:flex-row flex-col gap-3 smallLg:items-end w-full border-t-2 border-b-2 py-6 mb-10 `}
          >
            {/* <div className='block md:hidden'>
              <SelectDropdown
                value={selectedCategory?.id || selectedCategory?.id}
                options={categories}
                label='Category Name'
                name='setCategoryName'
                onChange={e => {
                  setFieldValue('setCategoryName', e.target.value);
                  setRefresh(e.target.value);
                }}
              />
            </div> */}

            <SelectDropdown
              value={values?.make || make}
              options={makes}
              label='Make'
              name='make'
              onChange={e => {
                setFieldValue('make', e.target.value);
                setRefresh(e.target.value);
              }}
            />
            <SelectDropdown
              value={values?.model || model}
              options={modals}
              label='Model'
              name='model'
              onChange={e => {
                setFieldValue('model', e.target.value);
              }}
            />
            <SelectDropdown
              options={types}
              label='Type'
              name='type'
              value={values?.type || type}
              onChange={e => {
                setFieldValue('type', e.target.value);
              }}
            />
            <SelectDropdown
              value={values?.condition || condition}
              options={conditions}
              label='Condition'
              name='condition'
              onChange={e => {
                setFieldValue('condition', e.target.value);
              }}
            />
            <SelectDropdown
              value={values?.year || year}
              options={yearsArray}
              label='Year'
              name='year'
              onChange={e => {
                setFieldValue('year', e.target.value);
              }}
            />
            {/* <SelectDropdown
              options={["priceOptions"]}
              options2={[""]}
              label="Price"
              name="Price"
            /> */}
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
  );
};

export default SearchFilter;
