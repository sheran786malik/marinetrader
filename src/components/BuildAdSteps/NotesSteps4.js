import React from "react";
import BuildLayout from "./BuildLayout";
import { ErrorMessage, Field, useFormikContext } from "formik";
import { TagsInput } from "../TagsInput";
import { handleInputChange } from "../../utils/handleInputChange";

const NotesSteps4 = ({ isEditMode, packages }) => {
  const { values, setFieldValue } = useFormikContext();
  const { advert } = Object(values);
  const { advert_package_id } = Object(advert);
  let currentPackage = isEditMode ? advert_package_id : values?.advert_package;
  let numberToSubtract = currentPackage > 4 ? 4 : 1;

  let selectedPackage = currentPackage - numberToSubtract;

  const descriptionLength = packages[selectedPackage]?.description_length;

  return (
    <>
      <BuildLayout heading="Notes">
        <Field name="tags" component={TagsInput} isEditMode={isEditMode} />
        <Field
          name="description"
          children={({ field }) => (
            <>
              <label
                htmlFor={field.name}
                className="block text-[#11133D] text-sm font-medium mb-2 mt-7"
              >
                Description
              </label>
              <Field
                maxLength={descriptionLength}
                as="textarea"
                id={field.name}
                name="description"
                placeholder="Description"
                className="border-[#CECED7] text-sm min-h-[150px] text-[#8891B2] border-2 rounded-md p-3 w-full"
                resize="vertical"
                value={isEditMode ? advert?.description : values?.description}
                onKeyDown={(e) => {
                  if (
                    descriptionLength !== "unlimited" && 
                    e.target.value.length >= descriptionLength &&
                    e.key !== "Backspace" &&
                    e.key !== "Delete" &&
                    e.key !== "Enter" // if you want to allow newline characters
                  ) {
                    e.preventDefault();
                  }
                }}
                onChange={(e) => {
                  isEditMode
                    ? handleInputChange(
                        e,
                        null,
                        null,
                        "advert",
                        isEditMode,
                        setFieldValue
                      )
                    : handleInputChange(
                        e,
                        null,
                        null,
                        null,
                        isEditMode,
                        setFieldValue
                      );
                }}
              />
              <ErrorMessage
                component="span"
                className="text-red-500 text-sm"
                name="description"
              />
            </>
          )}
        />
      </BuildLayout>
    </>
  );
};

export default NotesSteps4;
