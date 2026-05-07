import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import useTheme from '@/stores/theme'
import SectionTitle from '@/components/SectionTitle';

const Reports = () => {
    const isDark = useTheme(s => s.isDark);

  return (
    <View className={`${isDark ? "bg-slate-950" : "bg-slate-200"} flex-1`}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1"
        contentContainerClassName="items-center mt-4"
      >
        <SectionTitle label="Overview" className="mb-4" />
        </ScrollView>
    </View>
  )
}

export default Reports