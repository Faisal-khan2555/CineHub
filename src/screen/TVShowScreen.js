import React, { useState, useEffect, useCallback } from "react";

import HomeComponent from "../component/Home/HomeComponent";
import { requestTVShowScreen as requestTVShowAPI } from "../api/api";
import { TVShowTypes } from "../helper/Types";

const TVShowScreen = ({ navigation }) => {
  const [moviesData, setMoviesData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const requestTVScreen = useCallback(async () => {
    setIsLoading(true);
    await requestTVShowAPI((data) => setMoviesData(data));
    setIsLoading(false);
  }, []);

  useEffect(() => {
    requestTVScreen();
  }, [requestTVScreen]);

  return (
    <HomeComponent
      type="tv"
      subTitle={TVShowTypes}
      navigation={navigation}
      data={moviesData}
      onRefresh={requestTVScreen}
      loading={isLoading}
    />
  );
};

export default TVShowScreen;
