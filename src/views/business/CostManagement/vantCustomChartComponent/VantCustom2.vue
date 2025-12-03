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
    chart: {
      type: "column",
      backgroundColor: "transparent",
    },
    title: {
      text: "",
      enabled: false,
    },
    credits: {
      enabled: false,
    },
    exporting: {
      enabled: false,
    },
    xAxis: {
      categories: ["人工费用", "材料采购", "机械租赁", "管理费用", "其他费用"],
    },
    yAxis: {
      title: {
        text: "金额(元)",
      },
    },
    plotOptions: {
      column: {
        dataLabels: {
          enabled: true,
        },
      },
    },
    series: [
      {
        name: "预算",
        data: [180000, 220000, 60000, 25000, 15000],
        color: "#91cc75",
      },
      {
        name: "实际",
        data: [150000, 200000, 50000, 20000, 10000],
        color: "#5470c6",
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
