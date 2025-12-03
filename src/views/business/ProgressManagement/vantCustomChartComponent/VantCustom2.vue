<template>
  <high-chart-render ref="renderRef" :options="renderOptions" />
</template>

<script setup>
import { ref, onMounted } from "vue";
import Highcharts from "highcharts";
import exportingInit from "highcharts/modules/exporting";
import variablePie from "highcharts/modules/variable-pie";
import HighchartsMore from "highcharts/highcharts-more";
let renderRef = ref(null);
let renderOptions = ref(null);
onMounted(() => {
  initChart();
});
function initChart() {
  let optionRow = {
    title: {
      text: "工程项目分月进度",
    },
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
      },
    },
    legend: {
      data: ["实际", "计划"],
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      data: ["2023-01", "2023-02", "2023-03", "2023-04", "2023-05", "2023-06"],
    },
    yAxis: {
      type: "value",
    },
    series: [
      {
        name: "实际",
        type: "bar",
        data: [10, 20, 30, 40, 50, 60],
        itemStyle: {
          color: "#FFCC00",
        },
      },
      {
        name: "计划",
        type: "line",
        data: [8, 18, 28, 38, 48, 58],
        itemStyle: {
          color: "#00CCFF",
        },
      },
    ],
  };
  if (optionRow) {
    renderOptions.value = optionRow;
    renderRef.value.initRenderChart();
  }
}
defineExpose({
  initChart,
});
</script>
