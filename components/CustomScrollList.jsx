import React from "react";
import { FlatList, View } from "react-native";

const AppFlatList = ({
  data,
  renderItem,
  keyExtractor,
  header,
  footer,
  scrollEnabled = true,
  cols = 1
}) => {
  return (
    <FlatList
      data={data}
      numColumns={cols}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      scrollEnabled={scrollEnabled}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 120 }}
      ListHeaderComponent={<View className="w-full mt-4 mb-4 items-center">{header}</View>}
      ListFooterComponent={footer}
    />
  );
};

export default AppFlatList;