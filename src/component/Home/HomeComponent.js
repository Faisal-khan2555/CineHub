import React, { useState, useCallback } from "react";
import PropTypes, { string, object } from "prop-types";
import { ScrollView, Text, View, StyleSheet, RefreshControl, ActivityIndicator } from "react-native";

import Screen from "../Screen.js";
import MoviesRow from "./MoviesRow";
import HomeHeader from "./HomeHeader";
import { normalize } from "../../helper/FontSize";
import { orange } from "../../helper/Color";

const HomeComponent = ({ navigation, type, data, onRefresh, subTitle, loading }) => {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await onRefresh();
    setIsRefreshing(false);
  }, [onRefresh]);

  const title = type === "tv" ? "TV Shows" : "Movies";

  return (
    <Screen>
      <HomeHeader navigation={navigation} type={type} />
      <ScrollView
        refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />}
        showsVerticalScrollIndicator={false}
      >
        <View>
          <Text style={Styles.screenTitle}>{title}</Text>
          <View style={Styles.titleBar} />
        </View>
        {loading && (
          <View style={Styles.loadingWrap}>
            <ActivityIndicator size="large" color={orange} />
          </View>
        )}
        {subTitle.map((t, index) => {
          const sectionResults = data[index]?.results || [];
          const uniqueResults = Array.isArray(sectionResults)
            ? Array.from(
                new Map(
                  sectionResults.map((item, itemIndex) => [
                    item?.id != null ? item.id : `fallback-${index}-${itemIndex}`,
                    item,
                  ])
                ).values()
              )
            : [];
          return <MoviesRow key={index} data={uniqueResults} title={t} navigation={navigation} type={type} />;
        })}
        {!!subTitle.length && !data.some((section) => Array.isArray(section?.results) && section.results.length > 0) && (
          <Text style={Styles.emptyText}>Could not load data. Check internet/API access and pull to refresh.</Text>
        )}
      </ScrollView>
    </Screen>
  );
};

export default HomeComponent;

HomeComponent.propTypes = {
  navigation: PropTypes.object,
  type: PropTypes.oneOf(["tv", "movie"]),
  data: PropTypes.arrayOf(object),
  onRefresh: PropTypes.func,
  subTitle: PropTypes.arrayOf(string),
  loading: PropTypes.bool,
};

const Styles = StyleSheet.create({
  screenTitle: {
    fontFamily: "Montserrat-Bold",
    fontSize: normalize(30),
    margin: 16,
    marginBottom: 0,
  },

  titleBar: {
    width: 30,
    height: 5,
    backgroundColor: orange,
    marginTop: 2,
    marginBottom: 12,
    marginLeft: 16,
  },

  emptyText: {
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 24,
    fontFamily: "Montserrat-Regular",
    fontSize: normalize(12),
    opacity: 0.8,
  },

  loadingWrap: {
    marginTop: 8,
    marginBottom: 12,
    alignItems: "center",
    justifyContent: "center",
  },
});
