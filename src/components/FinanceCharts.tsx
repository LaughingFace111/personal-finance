import React from 'react';
import { Dimensions, View } from 'react-native';
import { BarChart, PieChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width - 24;

const chartConfig = {
  backgroundGradientFrom: '#fff',
  backgroundGradientTo: '#fff',
  color: (opacity = 1) => `rgba(37, 99, 235, ${opacity})`,
  labelColor: () => '#334155'
};

type MonthlyData = {
  labels: string[];
  incomeCents: number[];
  expenseCents: number[];
};

type PieData = {
  name: string;
  amountYuan: number;
  color: string;
}[];

export const MonthlyBar = ({ data }: { data: MonthlyData }) => {
  const merged = data.labels.map((_, idx) => (data.incomeCents[idx] - data.expenseCents[idx]) / 100);

  return (
    <BarChart
      width={screenWidth}
      height={220}
      data={{ labels: data.labels, datasets: [{ data: merged }] }}
      fromZero
      chartConfig={chartConfig}
      yAxisLabel="¥"
    />
  );
};

export const CategoryPie = ({ data }: { data: PieData }) => (
  <View>
    <PieChart
      width={screenWidth}
      height={220}
      chartConfig={chartConfig}
      accessor="amountYuan"
      data={data}
      backgroundColor="transparent"
      paddingLeft="8"
      hasLegend
    />
  </View>
);
