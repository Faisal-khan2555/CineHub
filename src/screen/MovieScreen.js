import React, { useState, useEffect, useCallback } from "react";

import HomeComponent from "../component/Home/HomeComponent";
import { requestMovieScreen as RequestMovieApi } from "../api/api";
import { MovieTypes } from "../helper/Types";

const MovieScreen = ({ navigation }) => {
  const [moviesData, setMoviesData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const requestMovieScreen = useCallback(async () => {
    setIsLoading(true);
    await RequestMovieApi((data) => setMoviesData(data));
    setIsLoading(false);
  }, []);

  useEffect(() => {
    requestMovieScreen();
  }, [requestMovieScreen]);

  return (
    <HomeComponent
      type="movie"
      subTitle={MovieTypes}
      navigation={navigation}
      data={moviesData}
      onRefresh={requestMovieScreen}
      loading={isLoading}
    />
  );
};

export default MovieScreen;
