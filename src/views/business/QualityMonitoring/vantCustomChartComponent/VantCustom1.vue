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
      type: "gauge",
      backgroundColor: "transparent",
    },
    title: {
      text: "质量指标",
      style: {
        fontSize: "14px",
      },
    },
    pane: {
      startAngle: -150,
      endAngle: 150,
      background: [
        {
          backgroundColor: {
            linearGradient: {
              x1: 0,
              y1: 0,
              x2: 0,
              y2: 1,
            },
            stops: [
              [0, "#e6f4fe"],
              [1, "#f2f9fe"],
            ],
          },
          borderWidth: 0,
          outerRadius: "109%",
        },
      ],
    },
    yAxis: {
      min: 0,
      max: 100,
      plotBands: [
        {
          from: 0,
          to: 60,
          color: "#ff6b6b",
        },
        {
          from: 60,
          to: 80,
          color: "#ffa726",
        },
        {
          from: 80,
          to: 100,
          color: "#4caf50",
        },
      ],
    },
    series: [
      {
        name: "合格率",
        data: [
          {
            y: 92.5,
            radius: "100%",
            innerRadius: "60%",
          },
        ],
      },
    ],
    credits: {
      enabled: false,
    },
    exporting: {
      enabled: false,
    },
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
