import React, { useState } from "react";
import { FormField } from "../../components/FormField";
import { FaCheck } from "react-icons/fa";
import { Field, useFormikContext } from "formik";
import { timeZoneOptions } from "../../utils/DropdownOptions";
import { plusSign } from "../../assets";
import ServiceHours from "../../components/Forms/FormElements/ServiceHours";
import Modal from "../../components/Modal";
import FacilitiesModal from "../../components/Forms/FacilitiesModal";
import { closeModal, openModal } from "../../utils/ModalOpeningClosingFunctions";
import { initialFacilities } from "../../utils/DummyData";
import { useEffect } from "react";

const BusinessDetails = ({ editable, user }) => {
  const { values, setFieldValue, setValues } = useFormikContext();
  console.log("🚀 ~ values:", values.user.facilities)

  const [newFacility, setNewFacility] = useState("");
  const [isFacilitiesOpen, setIsFacilitiesOpen] = useState(false);
  const [facilities, setFacilities] = useState(Object.keys(initialFacilities.facilities));


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFieldValue(`user.${name}`, value);
  };

  const handleCheckBox = (e) => {
    const { name, value } = e.target;
    const updatedFacilities = values?.user?.facilities?.filter(itm => itm?.name !== value)
    setFieldValue("user.facilities", updatedFacilities);
  };

  const handleNewFacilityChange = (e) => {
    setNewFacility(e.target.value);
  };

  const handleAddFacility = () => {
    if (newFacility.trim() !== "") {
      const updatedFacilities = [
        ...values.user.facilities,
        { name: newFacility, id: values.user.facilities.length + 1 },
      ];
      setFieldValue("user.facilities", updatedFacilities);
      setNewFacility(""); // Clear input field after adding the facility
      setIsFacilitiesOpen(false)
    }
    // if (newFacility.trim() !== "") {
    //   const updatedFacilities = [
    //     ...values.user.facilities,
    //     { name: newFacility, id: values.user.facilities.length + 1 },
    //   ];
  };

  const handleDayClick = (day) => {
    const { working_days, service_hours } = values.user;
    const daysOfWeek = ["Mon", "Tues", "Wed", "Thurs", "Fri", "Sat", "Sun"];
    const dayIndex = daysOfWeek.findIndex(
      (item) => item.toLowerCase() === day.toLowerCase()
    );

    if (dayIndex === -1) {
      console.error("Invalid day:", day);
      return;
    }

    const isDayAlreadySelected = working_days.some(
      (item) => item.day.toLowerCase() === day.toLowerCase()
    );

    if (!isDayAlreadySelected) {
      // Day not found, add it to working_days
      const updatedDays = [
        ...working_days,
        {
          id: working_days.length + 1,
          user_id: values.user.id,
          day: day.toLowerCase(),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ];

      // Prompt the user to input the start and end times for the day
      // const startTime = prompt(`Enter start time for ${day}: (HH:mm)`);
      // const endTime = prompt(`Enter end time for ${day}: (HH:mm)`);

      // Add service hours for the selected day
      const updatedServiceHours = [
        ...service_hours,
        {
          id: service_hours.length + 1,
          user_id: values.user.id,
          day: day.toLowerCase(),
          start_time: null,
          end_time: null,
          status: "1",
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ];

      // Sort the updated days
      updatedDays.sort((a, b) => {
        const indexA = daysOfWeek.findIndex(
          (item) => item.toLowerCase() === a.day.toLowerCase()
        );
        const indexB = daysOfWeek.findIndex(
          (item) => item.toLowerCase() === b.day.toLowerCase()
        );
        return indexA - indexB;
      });

      setFieldValue("user.working_days", updatedDays);
      // setFieldValue("user.service_hours", updatedServiceHours);

      console.log(values.user.service_hours);
    } else {
      // Day found, remove it from working_days
      const updatedDays = working_days.filter(
        (item) => item.day.toLowerCase() !== day.toLowerCase()
      );
      setFieldValue("user.working_days", updatedDays);

      const updatedServiceHours = service_hours.map((item) =>
        item.day.toLowerCase() === day.toLowerCase()
          ? { ...item, start_time: null, end_time: null }
          : item
      );
      setFieldValue("user.service_hours", updatedServiceHours);
    }
  };
  useEffect(() => {
    // Extract existing facility names into a Set for quick lookup
    const updated_facilities = facilities
    const existingFacilities = values.user?.facilities

    // Extract existing facility names
    const existingFacilityNames = existingFacilities.map(facility => facility.name);

    // Combine old values with new values while ensuring no duplicates
    const combinedFacilities = [
      ...existingFacilityNames,
      ...updated_facilities.filter(facility => !existingFacilityNames.includes(facility))
    ];

    // Remove duplicates
    const uniqueFacilities = combinedFacilities.filter((facility, index, self) =>
      index === self.indexOf(facility)
    );
    setFacilities(uniqueFacilities)
  }, [values.user?.facilities])

  return (
    <>
      <div className="w-full mb-4">
        <label
          className="block text-[#8891B2] text-sm font-medium"
          htmlFor={"timezone"}
        >
          Timezone
        </label>
        <Field
          onChange={(e) => handleInputChange(e)}
          value={values.user.timezone}
          disabled={!editable}
          as="select"
          className={`border-b-2 text-sm font-semibold outline-none sm:appearance-auto appearance-none ${!editable ? "border-[#f1f1f1]" : "border-[#000]"
            }  py-2 px-0 text-[#11133D] w-full`}
          name={"timezone"}
        >
          <option>Select a {"Timezone"}</option>
          {timeZoneOptions.map((option) => (
            <option key={option.id} value={option.id} label={option.name}>
              {option.name}
            </option>
          ))}
        </Field>
      </div>
      <label className="block text-[#8891B2] text-sm font-medium">
        Selected Days
      </label>
      <div className="flex gap-4 items-center mt-4 flex-wrap">
        {values.user.working_days.map(({ day, id }) => {
          return (
            <p
              key={id}
              className="bg-[#0D1A8B] uppercase smallLg:text-base text-sm text-white py-2 text-center min-w-24 px-4 rounded-lg"
            >
              {day}
            </p>
          );
        })}
      </div>
      {editable ? (
        <div>
          <p className="font-semibold my-5">Select or Deselect Days:</p>
          <div className="flex gap-3  flex-wrap">
            {["Mon", "Tues", "Wed", "Thurs", "Fri", "Sat", "Sun"].map((day) => {
              const isDaySelected = values.user?.working_days.some(
                (item) => item.day.toLowerCase() === day.toLowerCase()
              );

              return (
                <div key={day}>
                  <button
                    type="button"
                    name="daysAvailable"
                    className={`${isDaySelected
                      ? "bg-[#0D1A8B] text-white"
                      : "bg-white text-[#8891B2] border-2 border-[#e0deee] rounded-md"
                      } p-3 rounded-md w-28`}
                    onClick={() => handleDayClick(day)}
                  >
                    {day}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        ""
      )}

      <label className="block mt-6 text-[#8891B2] text-sm font-medium">
        Opening Hours
      </label>
      <div className="grid sm:grid-cols-2 gap-4 mt-4 smallLg:text-base text-sm">
        {values.user.service_hours.map((item, index) => {
          {
            return item.start_time !== null && item.end_time !== null ? (
              <div key={index} className="flex items-center gap-6 font-medium">
                <p className="uppercase">{item.day}</p>
                <p>
                  {item.start_time} - {item.end_time}
                </p>
              </div>
            ) : null;
          }
        })}
      </div>
      {editable ? (
        <ServiceHours
          service_hours={values?.user.service_hours}
          values={values}
          setValues={setValues}
          working_days={values?.user.working_days}
          isUserProfilePage={true}
        />
      ) : (
        ""
      )}
      <label className="block mt-6 text-[#8891B2] text-sm font-medium">
        Public Holidays
      </label>
      {editable ? (
        <div className="mt-5 flex">
          <div className="radio">
            <Field
              id="yes-checkbox"
              type="radio"
              name="open_public_holidays"
              onChange={(e) => handleInputChange(e)}
              value="yes"
              checked={values.user.open_public_holidays == "yes"}
            />
            <label htmlFor="yes-checkbox" className="radio-label mr-5">
              Yes
            </label>
          </div>
          <div className="radio">
            <Field
              name="open_public_holidays"
              id="no-checkbox"
              type="radio"
              onChange={(e) => handleInputChange(e)}
              // value={`${values.user.open_public_holidays}`}
              value="no"
              checked={values.user.open_public_holidays == "no"}
            />
            <label htmlFor="no-checkbox" className="radio-label">
              No
            </label>
          </div>
        </div>
      ) : (
        <p className="font-medium mt-2 capitalize">
          {values.user.open_public_holidays}
        </p>
      )}

      <label className="block mt-6 text-[#8891B2] text-sm font-medium">
        Facilities
      </label>
      <div className="grid 2xl:grid-cols-4 gap-5  mt-6 lg:grid-cols-3 sm:grid-cols-2">
        {facilities?.map((facility) => (
          <div key={facility}>
            <label className="flex text-[#11133D]">
              <Field
                className={`w-[20px] h-[20px] disabled:!text-blue-600 disabled:!bg-blue-600 text-blue-600 bg-gray-100 border-gray-300 rounded mr-3`}
                type="checkbox"
                disabled={!editable}
                name="facilities"
                onChange={handleCheckBox}
                value={facility}
                checked={values.user?.facilities?.find(itm => itm?.name == facility)}
              />
              {facility}
            </label>
          </div>
        ))}
      </div>
      {/* <div className="grid sm:grid-cols-3 mt-3 gap-4">
        {values.user?.facilities.map(({ name, id }) => {
                  console.log("🚀 ~ handleAddFacility ~ event:", event)
                  console.log("🚀 ~ handleAddFacility ~ event:", event)
                  console.log("🚀 ~ handleAddFacility ~ event:", event)
          return (
            <p
              key={id}
              className="flex items-center gap-2 font-medium smallLg:text-base text-sm"
            >
              <FaCheck color="#0D1A8B" /> {name}
            </p>
          );
        })}
      </div> */}
      {editable &&
        <div className="flex items-center gap-4 my-8">
          <img className="w-5" src={plusSign} alt="plus-sign" />
          <button
            type="button"
            onClick={() => openModal(setIsFacilitiesOpen)}
            className="text-[#0D1A8B] underline font-semibold"
          >
            Add More Facility
          </button>
        </div>
      }
      <Modal
        isOpen={isFacilitiesOpen}
        onClose={() => closeModal(setIsFacilitiesOpen)}
        opacity="bg-opacity-40"
        width="md:w-1/2 xl:w-1/3 w-full"
      >
        <FacilitiesModal
          onClick={handleAddFacility}
          value={newFacility}
          onChange={handleNewFacilityChange}
          onClose={() => closeModal(setIsFacilitiesOpen)}
        />
      </Modal>
      {/* {editable ? (
        <div>
          <div className="flex items-center gap-4 my-8">
            <img className="w-5" src={plusSign} alt="plus-sign" />
            <p className="text-[#0D1A8B] underline font-semibold">
              Add More Facility
            </p>
          </div>
          <div className="flex items-center  sm:flex-row flex-col gap-5">
            <input
              type="text"
              placeholder="New Facility"
              name="new-facility"
              value={newFacility}
              onChange={handleNewFacilityChange}
              className="border-[#CECED7] border-2 rounded-md p-3 sm:w-72 w-full sm:mr-0"
            />
            <button
              type="button"
              className="bg-[#0D1A8B] text-white p-3 rounded-md min-w-20 sm:w-auto w-full"
              onClick={handleAddFacility}
            >
              Add
            </button>
          </div>
        </div>
      ) : (
        ""
      )} */}
    </>
  );
};

export default BusinessDetails;
