import { View, Text, FlatList } from "react-native";
import React from "react";
import Empty from "./Empty";

const CustomList = ({
  card: Card,
  data = [],
  hScroll = false,
  scroll = true,
  cols = 1,
  separator: Separator,
  main = '',
  sub = '',
}) => {
  return (
    <FlatList
      horizontal={hScroll}
      showsHorizontalScrollIndicator={false}
      numColumns={cols}
      ListEmptyComponent={<Empty sub={sub} main={main}  />}
      className="w-full flex-1"
      keyExtractor={(i) => i.id}
      data={data}
      renderItem={({ item }) => <Card item={item} />}
      estimatedItemSize={50}
      showsVerticalScrollIndicator={false}
      scrollEnabled={scroll}
      ItemSeparatorComponent={Separator && <Separator className="mb-2" />}
    />
  );
};

export default CustomList;
