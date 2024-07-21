import React, { useContext, useEffect, useState } from "react";
import Layout from "../../components/Layout/Layout";
import CategoryList from "../../components/categoryList/CategoryList";
import Heading from "../../components/Heading";
import { Link, useNavigate } from "react-router-dom";
import CurrentSubscription from "../../components/Subscriptions/CurrentSubscription";
import { DealerPlus, ServicePlus } from "../../utils/DummyData";
import SubscriptionStep2 from "./SubscriptionStep2";
import { FaArrowLeft } from "react-icons/fa";
import {
  checkCategorySubscription,
  fetchOptions,
} from "../../utils/fetch/fetchData";
import { AuthContext } from "../../Context/AuthContext";
import { categoriesList } from "../..";
import LoadingWrapper from "../../utils/LoadingWrapper";

const Subscription = () => {
  const [showAllActiveSubscriptions, setShowAllActiveSubscription] =
    useState(true);
  const [loading, setLoading] = useState(true);
  const { categories } = useContext(AuthContext);
  const navigate = useNavigate();
  const [subscriptions, setSubscriptions] = useState([]);
  const [hasActiveSubscription, setHasActiveSubscription] = useState(false);
  const [hasActiveSubscriptionData, setHasActiveSubscriptionData] = useState(
    []
  );

  const { selectedCategory, user, dispatch } = useContext(AuthContext);

  const { seller_type } = Object(user);

  const isPrivateSeller = seller_type == "private seller";

  useEffect(() => {
    if (isPrivateSeller) {
      navigate("/dashboard");
    }
  }, [user]);

  const featuresArray = [
    {
      "Broker plus": DealerPlus,
    },
    {
      "Service plus": ServicePlus,
    },
  ];

  const featuresObject = featuresArray.reduce((acc, obj) => {
    const key = Object.keys(obj)[0];
    acc[key] = obj[key];
    return acc;
  }, {});

  const categoryToCheck = selectedCategory?.id;

  useEffect(() => {
    fetchOptions("subscriptions", setSubscriptions, setLoading);
  }, [selectedCategory]);

  useEffect(() => {
    checkCategorySubscription(
      subscriptions,
      categoryToCheck,
      setHasActiveSubscription,
      setHasActiveSubscriptionData
    );
  }, [selectedCategory, subscriptions]);

  useEffect(() => {
    dispatch({
      type: "SELECTED_CATEGORY",
      payload: null,
    });
  }, []);

  return (
    <Layout>
      <div className="flex items-center justify-between">
        <Heading content="Subscriptions" />
      </div>
      <LoadingWrapper
        loading={loading}
        className="top-0 xl:-translate-x-0 -translate-x-1/2"
      >
        {subscriptions.length == 0 && showAllActiveSubscriptions ? (
          <p className=" font-medium mt-6">
            You don't have any subscriptions at the moment
          </p>
        ) : (
          ""
        )}
        {subscriptions.map((
          { subscription_plan, end_date, id, subscription_plan_id },
          index
        ) => {
          console.log(subscription_plan);
          const { category_id, name } = subscription_plan;
          return (
            <div key={index}>
              <p className="font-semibold text-[#11133D] my-5">
                Subscription For {categoriesList[category_id]}
              </p>
              <CurrentSubscription
                packageName={name}
                categoryId={category_id}
                category={categoriesList[category_id]}
                isStandard={false}
                featuresArray={subscription_plan}
                expiry_date={end_date}
                id={id}
                subscription_plan_id={subscription_plan_id}
                setHasSubscription={setShowAllActiveSubscription}
              />
            </div>
          );
        })
        }
        <SubscriptionStep2 />

      </LoadingWrapper>
    </Layout >
  );
};

export default Subscription;
