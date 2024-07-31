import React, { Component } from "react";
import { FaCheck } from 'react-icons/fa';

 const DropdownOverview = ({advert}) => {
    const {
        category,
        type,
        model,
        length,
        trailers,
        year,
        condition,
        make,
        service_history,
        hours,
        color,
        passenger,
        tags,
        description,
        hull_material,
        country,
        hull_shape,
        price_type,
        depth,
        engine_count,
        selected_engine,
        keel_type,
        displacement,
        capacity,
        vessel_name,
        vessel_type,
        discount_id,
        currency_id,
        tax_id,
        hin_number,
        registration,
        registry_number,
        port,
        dead_rise,
        dry_weight,
        maximum_speed,
        cruising_speed,
        economy,
        water_tanks,
        water_tanks_capacity,
        fuel_tanks,
        fuel_tanks_capacity,
        holding_tanks,
        holding_tanks_capacity,
        finance_avalailable,
        warranty,
        water_test_facility,
        part_exchange_available,
        discount,
        status,
        advert_status,
        spotlight_status,
        expire_date,
        view,
        created_at,
        ///get info from here
        modifications,
        accessories,
        features,
        conveniences,
      } = Object(advert);
      console.log("Advert" + JSON.stringify(advert));

  return (
            <div className="mt-7">
              <p className="text-[#11133D] font-semibold sm:text-2xl text-xl">
                Features
              </p>
              <div className="mt-3 grid md:grid-cols-2 md:gap-x-10 gap-y-6">
                <div className="flex justify-between items-center">
                  <p className="text-[#8891B2] sm:text-base text-sm">
                    Category
                  </p>
                  <p className="text-[#11133D] font-semibold capitalize sm:text-base text-sm">
                    {category?.slug}
                  </p>
                </div>
                {make?.name ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">Make</p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {make?.name}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {model?.name ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">Model</p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {model?.name}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {type?.name ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">Type</p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {type?.name}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {service_history?.name ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Service History
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {service_history}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {fuel_tanks?.name ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Fuel Tanks
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {fuel_tanks}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {fuel_tanks?.capacity ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Fuel Tanks Capacity
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {fuel_tanks_capacity}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {condition?.name ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Condition
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {condition?.name}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {year ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">Year</p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {year}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {color ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Colour
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {color}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {/* {passenger?.name? <div className="flex justify-between items-center">
              <p className="text-[#8891B2] sm:text-base text-sm">
                 Passengers
              </p>
              <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                {passenger}
              </p>
            </div>:""} */}
                {length ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Length
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {length}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {hours?.name ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">Hours</p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {hours?.name}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {trailers ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Trailers
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {trailers}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {hull_material ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Hull Material
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {hull_material}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {hull_shape ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Hull Shape
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {hull_shape}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {depth ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">Depth</p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {depth}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {engine_count ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Engine Count
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {engine_count}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {country ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Country
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {country}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {selected_engine ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Selected Engine
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {selected_engine}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {keel_type ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Keel Type
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {keel_type}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {displacement ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Displacement
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {displacement}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {capacity ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Capacity
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {capacity}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {vessel_name ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Vessel Name
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {vessel_name}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {vessel_type ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Vessel Type
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {vessel_type}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {hin_number ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Hin Number
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {hin_number}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {registration ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Registration
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {registration}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {registry_number ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Registry Number
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {registry_number}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {port ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">Port</p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {port}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {dead_rise ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Dead Rise
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {dead_rise}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {dry_weight ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Dry Weight
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {dry_weight}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {maximum_speed ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Maximum Speed
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {maximum_speed}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {economy ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Economy
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {economy}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {water_tanks ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Water Tanks
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {water_tanks}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {water_tanks_capacity ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Water Tanks Capacity
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {water_tanks_capacity}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {holding_tanks ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Holding Tanks
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {holding_tanks}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {holding_tanks_capacity ? (
                  <div className="flex justify-between items-center">
                    <p className="text-[#8891B2] sm:text-base text-sm">
                      Holding Tanks Capacity
                    </p>
                    <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                      {holding_tanks_capacity}
                    </p>
                  </div>
                ) : (
                  ""
                )}

                {/* <div className="flex justify-between items-center">
              <p className="text-[#8891B2] sm:text-base text-sm">Engine</p>
              <p className="text-[#11133D] font-semibold sm:text-base text-sm">
                {engine?.name}
              </p>
            </div> */}
              </div>
              {tags.length != 0 ? (
                <p className="text-[#11133D] font-semibold text-2xl mt-14">
                  Tags
                </p>
              ) : (
                ""
              )}

              <div className="flex flex-wrap items-center mt-5 gap-4 sm:text-base text-sm">
                {tags?.map(({ id, name }) => {
                  return (
                    <p
                      key={id}
                      className="text-[#0D1A8B] uppercase bg-[#F0F1FF] rounded-full font-medium py-3 px-4"
                    >
                      {name}
                    </p>
                  );
                })}
              </div>
            </div>
 
  );
};

export default DropdownOverview;