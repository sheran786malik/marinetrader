import React, { useContext, useEffect, useState } from "react";
import Subscriptions from "../../components/Subscriptions/Subscriptions";
import Heading from "../../components/Heading";
import Tabs from "../../components/Tabs";
import {
  checkCategorySubscription,
  fetchOptions,
} from "../../utils/fetch/fetchData";
import LoadingWrapper from "../../utils/LoadingWrapper";
import { AuthContext } from "../../Context/AuthContext";
import { useNavigate } from "react-router-dom";

const SubscriptionStep2 = ({ purchasedSubscription }) => {
  const [selectedTab, setSelectedTab] = useState("Broker plus");
  const [subscriptions, setSubscriptions] = useState([]);
  const [subscriptionsPlan, setSubscriptionsPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasActiveSubscription, setHasActiveSubscription] = useState(false);
  const [hasActiveSubscriptionData, setHasActiveSubscriptionData] = useState(
    []
  );
  const navigate = useNavigate();

  const tabs = [
    {
      id: "Broker plus",
      label: "Broker plus",
    },
    {
      id: "Service plus",
      label: "Service plus",
    },
  ];
  const handleTabClick = (tab) => {
    setSelectedTab(tab);
  };

  const { selectedCategory, currencyRates, user } = useContext(AuthContext);
  const { currency } = Object(user);


  useEffect(() => {
    fetchOptions("subscriptions", setSubscriptions, setLoading);
    fetchOptions(
      `subscription-plans`,
      setSubscriptionsPlans,
      setLoading
    );
  }, []);

  useEffect(() => {
    checkCategorySubscription(
      subscriptions,
      "",
      setHasActiveSubscription,
      setHasActiveSubscriptionData
    );
  }, [selectedCategory, subscriptions]);

  return (
    <>
      <LoadingWrapper
        className="top-44 xl:-translate-x-0 -translate-x-1/2"
        loading={loading}
      >
        <Heading
          content={`Select Subscription Plan`}
          className="mt-8 capitalize sm:hidden block"
          fontSize={true}
        />
        <Heading
          content={`Select Subscription Plan`}
          className="mt-8 capitalize hidden sm:flex"
          fontSize={false}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-2 md:mt-10 pb-20">
          {subscriptionsPlan?.map(({ name, amount, id, categories, ...props }, index) => {
            return (
              <Subscriptions
                key={id}
                id={id}
                isPurchased={purchasedSubscription?.find(itm => itm?.subscription_plan_id == id)?.id}
                categories={categories}
                featuresArray={props}
                packagePrice={amount}
                packageName={name}
                subHeading="/12 months package"
                textColor={
                  name == "Broker plus" ? "text-[#36B37E]" : "text-[#FFB800]"
                }
                borderColor={
                  name == "Broker plus"
                    ? "border-[#36B37E]"
                    : "border-[#FFB800]"
                }
                selectedSubscription={hasActiveSubscriptionData}
              />
            );
          })}
        </div>

        <div className="hidden">
          <Tabs
            className="bg-white justify-around border-2 mt-8  rounded-md"
            tabs={tabs}
            selectedTab={selectedTab}
            handleTabClick={handleTabClick}
          />
          <div className="block pt-10 pb-20">
            {subscriptionsPlan?.map(({ name, amount, id, ...props }, index) => {
              return (
                selectedTab === name && (
                  <Subscriptions
                    key={id}
                    selectedSubscription={hasActiveSubscriptionData}
                    id={id}
                    featuresArray={props}
                    packagePrice={amount}
                    packageName={name}
                    subHeading="/12 months package"
                    textColor={
                      name == "Broker plus"
                        ? "text-[#36B37E]"
                        : "text-[#FFB800]"
                    }
                    borderColor={
                      name == "Broker plus"
                        ? "border-[#36B37E]"
                        : "border-[#FFB800]"
                    }
                  />
                )
              );
            })}
          </div>
        </div>
      </LoadingWrapper>
    </>
  );
};

export default SubscriptionStep2;
