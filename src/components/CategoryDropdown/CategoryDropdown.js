import axios from 'axios';
import { Field, Form, Formik } from 'formik';
import React, { useContext, useEffect, useState } from 'react';
import ReactSlider from 'react-slider';
import { SERVER_BASE_URL, categoriesList } from '../..';
import { AuthContext } from '../../Context/AuthContext';
import { CategorySelectDropdown } from '../CategorySelectDropdown';
import './Price.css';

const CategoryDropdown = ({ onSubmit, category, make }) => {
  const handleSubmit = values => {
    console.log('Submission Form', values);

    onSubmit(values);
  };

  const categoryOptions = {
    'Jet Skis': ['Jet Skis'],
    'Boat Home': ['Boat Home'],
    'Motor/Yacht': ['Motor/Yacht'],
    Sailboat: ['Sail Boat'],
    Smallcraft: ['Small Craft'],
    Fishing: ['Fishing'],
    Rib: ['Rib'],
    'Non-Motor': ['Non-Motor'],
    Commercial: ['Commercial'],
  };

  const [modals, setModals] = useState([]);
  const [refresh, setRefresh] = useState('');

  const { selectedCategory, conditions, makes, types, categories, dispatch } = useContext(AuthContext);

  const fetchModalsByMake = async () => {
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

  const [value, setValue] = React.useState([1500, 20000]);

  return (
    <Formik
      initialValues={{
        category: '',
        make: '',
        model: '',
        type: '',
        condition: '',
        year: '',
        price_to: value[1],
        price_from: value[0],
      }}
      onSubmit={handleSubmit}
    >
      {({ isValid, values, setErrors, setTouched, setFieldValue }) => (
        <Form className='bg-white shadow-md rounded-lg sm:px-8 px-4 w-full py-8 mb-4'>
          <div className=''>
            <div className='flex lg:flex-row gap-4 '>
              <div className='w-full text-sm'>
                <label
                  className='block text-[#11133D] text-sm font-medium mb-2'
                  htmlFor='category'
                >
                  Category
                </label>
                <Field
                  value={selectedCategory?.id}
                  onChange={e => {
                    setFieldValue('category', e.target.value);
                    dispatch({
                      type: 'SELECTED_CATEGORY',
                      payload: {
                        name: categoriesList[e.target.value],
                        slug: categories?.find(itm => itm?.id == e.target.value)?.slug,
                        id: e.target.value,
                      },
                    });
                  }}
                  as='select'
                  label='Category'
                  name='category'
                  className='border-[#CECED7] mb-4 text-[#8891B2] border-2 rounded-md p-3 w-full sm:appearance-auto appearance-auto'
                >
                  <option value='0'>any</option>
                  {categories.map(({ name, slug, id }) => {
                    return (
                      <option key={id} value={id}>
                        {name}
                      </option>
                    );
                  })}
                </Field>
              </div>
              <CategorySelectDropdown
                value={values?.make}
                label='Make'
                name='make'
                options={makes}
                onChange={e => {
                  setFieldValue('make', e.target.value);
                  setRefresh(e.target.value);
                }}
              />
            </div>

            <div className='flex lg:flex-row gap-4 '>
              <CategorySelectDropdown
                label='Model'
                name='model'
                options={modals}
                value={values?.model}
                onChange={e => {
                  setFieldValue('model', e.target.value);
                }}
              />
              <CategorySelectDropdown
                label='Type'
                name='type'
                options={types}
                value={values?.type}
                onChange={e => {
                  setFieldValue('type', e.target.value);
                }}
              />
            </div>
          </div>
          <div>
            <ReactSlider
              value={value}
              onBeforeChange={(value, index) => {
                console.log(
                  `onBeforeChange: ${JSON.stringify({ value, index })}`
                );
                setFieldValue('price_to', value[1]);
                setFieldValue('price_from', value[0]);
              }}
              onChange={(value, index) => setValue(value)}
              onAfterChange={(value, index) => {
                console.log(
                  `onAfterChange: ${JSON.stringify({ value, index })}`
                );
                setFieldValue('price_to', value[1]);
                setFieldValue('price_from', value[0]);
              }}
              min={0}
              max={120000}
              className='horizontal-slider'
              thumbClassName='example-thumb'
              trackClassName='example-track'
              renderThumb={(props, state) => (
                <div {...props}>{state.valueNow}</div>
              )}
            />
          </div>

          <Field type='hidden' name='price_to' />
          <Field type='hidden' name='price_from' />

          <button
            type='submit'
            className='bg-[#0D1A8B] hover:bg-[#0a1dbd] w-full text-white font-medium py-3 px-4 rounded focus:outline-none focus:shadow-outline'
          >
            Search
          </button>
        </Form>
      )}
    </Formik>
  );
};

export default CategoryDropdown;
