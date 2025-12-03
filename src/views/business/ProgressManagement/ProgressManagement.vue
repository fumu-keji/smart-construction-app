<template>
  <div id="vant_page_1" class="vant_page_1">
    <vant-normal-component
      id="vant_normal_1"
      ref="vant_normal_1"
      class="vant_normal_1"
    >
      <vant-notice-bar-component
        id="vant_notice_bar_1"
        class="vant_notice_bar_1"
        text="实际进度滞后计划超过10%，请注意项目风险！"
      />
      <vant-normal-component
        id="vant_normal_2"
        ref="vant_normal_2"
        class="vant_normal_2"
      >
        <vant-text-component
          id="vant_text_1"
          class="vant_text_1"
          ref="vant_text_1"
          text="进度管理"
          rowAlign="center"
        />
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_3"
        ref="vant_normal_3"
        class="vant_normal_3"
      >
        <vant-flex-component
          id="vant_flex_1"
          ref="vant_flex_1"
          class="vant_flex_1"
        >
          <vant-normal-component
            id="vant_normal_4"
            ref="vant_normal_4"
            class="vant_normal_4"
          >
            <vant-text-component
              id="vant_text_2"
              class="vant_text_2"
              ref="vant_text_2"
              text="项目总进度"
            />
            <vant-flex-component
              id="vant_flex_2"
              ref="vant_flex_2"
              class="vant_flex_2"
            >
              <vant-circle-component
                id="vant_circle_1"
                class="vant_circle_1"
                :currentRateData="68"
                size="60px"
                color="#52c41a"
                layerColor="#f0f0f0"
                fill="none"
              />
              <vant-text-component
                id="vant_text_3"
                class="vant_text_3"
                ref="vant_text_3"
                text="68%"
              />
            </vant-flex-component>
          </vant-normal-component>
          <vant-normal-component
            id="vant_normal_5"
            ref="vant_normal_5"
            class="vant_normal_5"
          >
            <vant-text-component
              id="vant_text_4"
              class="vant_text_4"
              ref="vant_text_4"
              text="滞后任务"
            />
            <vant-flex-component
              id="vant_flex_3"
              ref="vant_flex_3"
              class="vant_flex_3"
            >
              <vant-image-component
                id="vant_image_1"
                class="vant_image_1"
                ref="vant_image_1"
                src="8307991570808866.png"
              />
              <vant-text-component
                id="vant_text_5"
                class="vant_text_5"
                ref="vant_text_5"
                text="5"
              />
            </vant-flex-component>
          </vant-normal-component>
        </vant-flex-component>
        <vant-flex-component
          id="vant_flex_4"
          ref="vant_flex_4"
          class="vant_flex_4"
        >
          <vant-normal-component
            id="vant_normal_6"
            ref="vant_normal_6"
            class="vant_normal_6"
          >
            <vant-text-component
              id="vant_text_6"
              class="vant_text_6"
              ref="vant_text_6"
              text="在场人员"
            />
            <vant-flex-component
              id="vant_flex_5"
              ref="vant_flex_5"
              class="vant_flex_5"
            >
              <vant-image-component
                id="vant_image_2"
                class="vant_image_2"
                ref="vant_image_2"
                src="8307991545643042.png"
              />
              <vant-text-component
                id="vant_text_7"
                class="vant_text_7"
                ref="vant_text_7"
                text="32"
              />
            </vant-flex-component>
          </vant-normal-component>
          <vant-normal-component
            id="vant_normal_7"
            ref="vant_normal_7"
            class="vant_normal_7"
          >
            <vant-text-component
              id="vant_text_8"
              class="vant_text_8"
              ref="vant_text_8"
              text="设备使用率"
            />
            <vant-flex-component
              id="vant_flex_6"
              ref="vant_flex_6"
              class="vant_flex_6"
            >
              <vant-image-component
                id="vant_image_3"
                class="vant_image_3"
                ref="vant_image_3"
                src="8307990874554402.png"
              />
              <vant-text-component
                id="vant_text_9"
                class="vant_text_9"
                ref="vant_text_9"
                text="85%"
              />
            </vant-flex-component>
          </vant-normal-component>
        </vant-flex-component>
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_8"
        ref="vant_normal_8"
        class="vant_normal_8"
      >
        <vant-normal-component
          id="vant_normal_9"
          ref="vant_normal_9"
          class="vant_normal_9"
        >
          <vant-text-component
            id="vant_text_10"
            class="vant_text_10"
            ref="vant_text_10"
            text="项目进度对比"
          />
          <vant-progress-component
            id="vant_progress_1"
            class="vant_progress_1"
            :percentage="68"
            color="#52c41a"
            pivotColor="#52c41a"
          />
          <vant-flex-component
            id="vant_flex_7"
            ref="vant_flex_7"
            class="vant_flex_7"
          >
            <vant-text-component
              id="vant_text_11"
              class="vant_text_11"
              ref="vant_text_11"
              text="实际进度: 68%"
            />
            <vant-text-component
              id="vant_text_12"
              class="vant_text_12"
              ref="vant_text_12"
              text="计划进度: 75%"
            />
          </vant-flex-component>
        </vant-normal-component>
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_10"
        ref="vant_normal_10"
        class="vant_normal_10"
      >
        <vant-normal-component
          id="vant_normal_11"
          ref="vant_normal_11"
          class="vant_normal_11"
        >
          <vant-text-component
            id="vant_text_13"
            class="vant_text_13"
            ref="vant_text_13"
            text="甘特图"
          />
          <vant-custom-2 class="vant_custom_2" />
        </vant-normal-component>
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_12"
        ref="vant_normal_12"
        class="vant_normal_12"
      >
        <van-dropdown-menu
          active-color="#1989fa"
          z-index="10"
          duration="0.2"
          :overlay="true"
          :style="{
            width: '100%',
            '--boxShadow': '0 2px 12px rgb(100 101 102 / 12%)',
            '--backgroundColor': '#fff',
            '--iconBackgroundColor': '#dcdee0',
          }"
        >
          <vant-dropdown-item-component
            :optionItem="dropdownItemOptionLgmSEA"
            v-model="modelOption.vantDropdownMenu1LgmSEA"
            modelTitle="任务状态"
          />
          <vant-dropdown-item-component
            :optionItem="dropdownItemOptionVNecmE"
            v-model="modelOption.vantDropdownMenu1VNecmE"
            modelTitle="负责人"
          />
        </van-dropdown-menu>
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_13"
        ref="vant_normal_13"
        class="vant_normal_13"
      >
        <vant-text-component
          id="vant_text_14"
          class="vant_text_14"
          ref="vant_text_14"
          text="进行中任务"
        />
        <div id="vant_list_1" class="vant_list_1 list-render-box">
          <van-pull-refresh
            v-model="vantList1Refreshing"
            @refresh="vantList1OnRefresh"
          >
            <van-list
              v-model:loading="vantList1Loading"
              :finished="vantList1Finished"
              :immediate-check="false"
              :offset="0"
              finished-text="没有更多了"
              @load="vantList1OnLoad"
            >
              <van-cell>
                <vant-normal-component
                  id="vant_normal_14"
                  ref="vant_normal_14"
                  class="vant_normal_14"
                >
                  <vant-flex-component
                    id="vant_flex_8"
                    ref="vant_flex_8"
                    class="vant_flex_8"
                  >
                    <vant-text-component
                      id="vant_text_15"
                      class="vant_text_15"
                      ref="vant_text_15"
                      text="基础施工"
                    />
                    <vant-tag-component
                      id="vant_tag_1"
                      class="vant_tag_1"
                      ref="vant_tag_1"
                      type="danger"
                      tagName="滞后"
                    />
                  </vant-flex-component>
                  <vant-normal-component
                    id="vant_normal_15"
                    ref="vant_normal_15"
                    class="vant_normal_15"
                  >
                    <vant-text-component
                      id="vant_text_16"
                      class="vant_text_16"
                      ref="vant_text_16"
                      text="负责人：张三"
                    />
                  </vant-normal-component>
                  <vant-normal-component
                    id="vant_normal_16"
                    ref="vant_normal_16"
                    class="vant_normal_16"
                  >
                    <vant-text-component
                      id="vant_text_17"
                      class="vant_text_17"
                      ref="vant_text_17"
                      text="截止时间：2024-12-15"
                    />
                  </vant-normal-component>
                  <vant-normal-component
                    id="vant_normal_17"
                    ref="vant_normal_17"
                    class="vant_normal_17"
                  >
                    <vant-text-component
                      id="vant_text_18"
                      class="vant_text_18"
                      ref="vant_text_18"
                      text="完成进度"
                    />
                    <vant-progress-component
                      id="vant_progress_2"
                      class="vant_progress_2"
                      :percentage="45"
                      color="#ff4d4f"
                      pivotColor="#ff4d4f"
                    />
                  </vant-normal-component>
                  <vant-flex-component
                    id="vant_flex_9"
                    ref="vant_flex_9"
                    class="vant_flex_9"
                  >
                    <vant-button-component
                      id="vant_button_1"
                      class="vant_button_1"
                      ref="vant_button_1"
                      size="small"
                      buttonText="更新进度"
                    />
                    <vant-button-component
                      id="vant_button_2"
                      class="vant_button_2"
                      ref="vant_button_2"
                      size="small"
                      type="default"
                      buttonText="查看详情"
                    />
                  </vant-flex-component>
                </vant-normal-component>
                <vant-normal-component
                  id="vant_normal_18"
                  ref="vant_normal_18"
                  class="vant_normal_18"
                >
                  <vant-flex-component
                    id="vant_flex_10"
                    ref="vant_flex_10"
                    class="vant_flex_10"
                  >
                    <vant-text-component
                      id="vant_text_19"
                      class="vant_text_19"
                      ref="vant_text_19"
                      text="钢筋绑扎"
                    />
                    <vant-tag-component
                      id="vant_tag_2"
                      class="vant_tag_2"
                      ref="vant_tag_2"
                      type="success"
                      tagName="正常"
                    />
                  </vant-flex-component>
                  <vant-normal-component
                    id="vant_normal_19"
                    ref="vant_normal_19"
                    class="vant_normal_19"
                  >
                    <vant-text-component
                      id="vant_text_20"
                      class="vant_text_20"
                      ref="vant_text_20"
                      text="负责人：李四"
                    />
                  </vant-normal-component>
                  <vant-normal-component
                    id="vant_normal_20"
                    ref="vant_normal_20"
                    class="vant_normal_20"
                  >
                    <vant-text-component
                      id="vant_text_21"
                      class="vant_text_21"
                      ref="vant_text_21"
                      text="截止时间：2024-12-20"
                    />
                  </vant-normal-component>
                  <vant-normal-component
                    id="vant_normal_21"
                    ref="vant_normal_21"
                    class="vant_normal_21"
                  >
                    <vant-text-component
                      id="vant_text_22"
                      class="vant_text_22"
                      ref="vant_text_22"
                      text="完成进度"
                    />
                    <vant-progress-component
                      id="vant_progress_3"
                      class="vant_progress_3"
                      :percentage="72"
                      color="#52c41a"
                      pivotColor="#52c41a"
                    />
                  </vant-normal-component>
                  <vant-flex-component
                    id="vant_flex_11"
                    ref="vant_flex_11"
                    class="vant_flex_11"
                  >
                    <vant-button-component
                      id="vant_button_3"
                      class="vant_button_3"
                      ref="vant_button_3"
                      size="small"
                      buttonText="更新进度"
                    />
                    <vant-button-component
                      id="vant_button_4"
                      class="vant_button_4"
                      ref="vant_button_4"
                      size="small"
                      type="default"
                      buttonText="查看详情"
                    />
                  </vant-flex-component>
                </vant-normal-component>
                <vant-normal-component
                  id="vant_normal_22"
                  ref="vant_normal_22"
                  class="vant_normal_22"
                >
                  <vant-flex-component
                    id="vant_flex_12"
                    ref="vant_flex_12"
                    class="vant_flex_12"
                  >
                    <vant-text-component
                      id="vant_text_23"
                      class="vant_text_23"
                      ref="vant_text_23"
                      text="模板安装"
                    />
                    <vant-tag-component
                      id="vant_tag_3"
                      class="vant_tag_3"
                      ref="vant_tag_3"
                      type="success"
                      tagName="正常"
                    />
                  </vant-flex-component>
                  <vant-normal-component
                    id="vant_normal_23"
                    ref="vant_normal_23"
                    class="vant_normal_23"
                  >
                    <vant-text-component
                      id="vant_text_24"
                      class="vant_text_24"
                      ref="vant_text_24"
                      text="负责人：王五"
                    />
                  </vant-normal-component>
                  <vant-normal-component
                    id="vant_normal_24"
                    ref="vant_normal_24"
                    class="vant_normal_24"
                  >
                    <vant-text-component
                      id="vant_text_25"
                      class="vant_text_25"
                      ref="vant_text_25"
                      text="截止时间：2024-12-18"
                    />
                  </vant-normal-component>
                  <vant-normal-component
                    id="vant_normal_25"
                    ref="vant_normal_25"
                    class="vant_normal_25"
                  >
                    <vant-text-component
                      id="vant_text_26"
                      class="vant_text_26"
                      ref="vant_text_26"
                      text="完成进度"
                    />
                    <vant-progress-component
                      id="vant_progress_4"
                      class="vant_progress_4"
                      :percentage="88"
                      color="#52c41a"
                      pivotColor="#52c41a"
                    />
                  </vant-normal-component>
                  <vant-flex-component
                    id="vant_flex_13"
                    ref="vant_flex_13"
                    class="vant_flex_13"
                  >
                    <vant-button-component
                      id="vant_button_5"
                      class="vant_button_5"
                      ref="vant_button_5"
                      size="small"
                      buttonText="更新进度"
                    />
                    <vant-button-component
                      id="vant_button_6"
                      class="vant_button_6"
                      ref="vant_button_6"
                      size="small"
                      type="default"
                      buttonText="查看详情"
                    />
                  </vant-flex-component>
                </vant-normal-component>
                <vant-normal-component
                  id="vant_normal_26"
                  ref="vant_normal_26"
                  class="vant_normal_26"
                >
                  <vant-flex-component
                    id="vant_flex_14"
                    ref="vant_flex_14"
                    class="vant_flex_14"
                  >
                    <vant-text-component
                      id="vant_text_27"
                      class="vant_text_27"
                      ref="vant_text_27"
                      text="混凝土浇筑"
                    />
                    <vant-tag-component
                      id="vant_tag_4"
                      class="vant_tag_4"
                      ref="vant_tag_4"
                      type="warning"
                      tagName="待开始"
                    />
                  </vant-flex-component>
                  <vant-normal-component
                    id="vant_normal_27"
                    ref="vant_normal_27"
                    class="vant_normal_27"
                  >
                    <vant-text-component
                      id="vant_text_28"
                      class="vant_text_28"
                      ref="vant_text_28"
                      text="负责人：赵六"
                    />
                  </vant-normal-component>
                  <vant-normal-component
                    id="vant_normal_28"
                    ref="vant_normal_28"
                    class="vant_normal_28"
                  >
                    <vant-text-component
                      id="vant_text_29"
                      class="vant_text_29"
                      ref="vant_text_29"
                      text="截止时间：2024-12-25"
                    />
                  </vant-normal-component>
                  <vant-normal-component
                    id="vant_normal_29"
                    ref="vant_normal_29"
                    class="vant_normal_29"
                  >
                    <vant-text-component
                      id="vant_text_30"
                      class="vant_text_30"
                      ref="vant_text_30"
                      text="完成进度"
                    />
                    <vant-progress-component
                      id="vant_progress_5"
                      class="vant_progress_5"
                      :percentage="0"
                      color="#d9d9d9"
                      pivotColor="#d9d9d9"
                    />
                  </vant-normal-component>
                  <vant-flex-component
                    id="vant_flex_15"
                    ref="vant_flex_15"
                    class="vant_flex_15"
                  >
                    <vant-button-component
                      id="vant_button_7"
                      class="vant_button_7"
                      ref="vant_button_7"
                      size="small"
                      buttonText="更新进度"
                    />
                    <vant-button-component
                      id="vant_button_8"
                      class="vant_button_8"
                      ref="vant_button_8"
                      size="small"
                      type="default"
                      buttonText="查看详情"
                    />
                  </vant-flex-component>
                </vant-normal-component>
                <vant-normal-component
                  id="vant_normal_30"
                  ref="vant_normal_30"
                  class="vant_normal_30"
                >
                  <vant-flex-component
                    id="vant_flex_16"
                    ref="vant_flex_16"
                    class="vant_flex_16"
                  >
                    <vant-text-component
                      id="vant_text_31"
                      class="vant_text_31"
                      ref="vant_text_31"
                      text="防水处理"
                    />
                    <vant-tag-component
                      id="vant_tag_5"
                      class="vant_tag_5"
                      ref="vant_tag_5"
                      type="danger"
                      tagName="滞后"
                    />
                  </vant-flex-component>
                  <vant-normal-component
                    id="vant_normal_31"
                    ref="vant_normal_31"
                    class="vant_normal_31"
                  >
                    <vant-text-component
                      id="vant_text_32"
                      class="vant_text_32"
                      ref="vant_text_32"
                      text="负责人：钱七"
                    />
                  </vant-normal-component>
                  <vant-normal-component
                    id="vant_normal_32"
                    ref="vant_normal_32"
                    class="vant_normal_32"
                  >
                    <vant-text-component
                      id="vant_text_33"
                      class="vant_text_33"
                      ref="vant_text_33"
                      text="截止时间：2024-12-10"
                    />
                  </vant-normal-component>
                  <vant-normal-component
                    id="vant_normal_33"
                    ref="vant_normal_33"
                    class="vant_normal_33"
                  >
                    <vant-text-component
                      id="vant_text_34"
                      class="vant_text_34"
                      ref="vant_text_34"
                      text="完成进度"
                    />
                    <vant-progress-component
                      id="vant_progress_6"
                      class="vant_progress_6"
                      :percentage="30"
                      color="#ff4d4f"
                      pivotColor="#ff4d4f"
                    />
                  </vant-normal-component>
                  <vant-flex-component
                    id="vant_flex_17"
                    ref="vant_flex_17"
                    class="vant_flex_17"
                  >
                    <vant-button-component
                      id="vant_button_9"
                      class="vant_button_9"
                      ref="vant_button_9"
                      size="small"
                      buttonText="更新进度"
                    />
                    <vant-button-component
                      id="vant_button_10"
                      class="vant_button_10"
                      ref="vant_button_10"
                      size="small"
                      type="default"
                      buttonText="查看详情"
                    />
                  </vant-flex-component>
                </vant-normal-component>
              </van-cell>
            </van-list>
          </van-pull-refresh>
        </div>
      </vant-normal-component>
    </vant-normal-component>
  </div>
</template>
<script>
import mixin from "./ProgressManagement";
import mixinConfig from "./ProgressManagementConfig";
import VantCustom2 from "./vantCustomChartComponent/VantCustom2.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "ProgressManagement",
  components: {
    VantCustom2,
  },
  data() {
    return {
      modelOption: {
        vantDropdownMenu1LgmSEA: "",
        vantDropdownMenu1VNecmE: "",
      },
      vantList1Refreshing: false,
      vantList1Loading: false,
      vantList1Finished: false,
      vantList1ListData: [],
      vantList1PageNumber: 1,
      vantList1PageSize: 5,
      vantList1TotalPages: 0,
    };
  },
  created() {},
  watch: {},
  mounted() {
    this.initData();
  },
  methods: {
    async initData() {
      this.vantList1OnRefresh();
    },
    vantList1OnLoad() {
      if (this.vantList1Refreshing) {
        this.vantList1Refreshing = false;
      }
      this.vantList1Loading = false;
      this.vantList1Finished = true;
    },
    vantList1OnRefresh() {
      this.vantList1Finished = false;
      this.vantList1Loading = true;
      this.vantList1OnLoad();
    },
  },
};
</script>
<style lang="less" scoped>
.vant_page_1 {
  position: relative;
  overflow: auto;
  background-color: rgba(244, 245, 247, 1);
  box-sizing: border-box;
  overflow: auto;
  .vant_normal_1 {
    background-color: rgba(244, 245, 247, 1);
    overflow-x: auto;
    overflow-y: auto;
    overflow: auto;
    width: 100%;
    box-sizing: border-box;
    height: 100%;
    .vant_notice_bar_1 {
      box-sizing: border-box;
    }
    .vant_normal_2 {
      padding: 16px;
      box-sizing: border-box;
      background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
      .vant_text_1 {
        font-size: 20px;
        box-sizing: border-box;
        color: #333;
        font-weight: bold;
        display: flex;
      }
    }
    .vant_normal_3 {
      padding: 16px;
      box-sizing: border-box;
      .vant_flex_1 {
        margin: 0px 0px 16px 0px;
        flex-wrap: nowrap;
        display: flex;
        gap: 16px;
        box-sizing: border-box;
        margin-bottom: 16px;
        justify-content: flex-start;
        .vant_normal_4 {
          padding: 16px;
          box-sizing: border-box;
          border-radius: 12px;
          flex: 1;
          background: linear-gradient(to bottom, #f4fef2, #e7feee);
          .vant_text_2 {
            margin: 0px 0px 8px 0px;
            color: #666;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .vant_flex_2 {
            box-sizing: border-box;
            align-items: center;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            .vant_circle_1 {
              box-sizing: border-box;
            }
            .vant_text_3 {
              margin: 0px 0px 0px 12px;
              color: #333;
              font-size: 18px;
              box-sizing: border-box;
              font-weight: bold;
              margin-left: 12px;
            }
          }
        }
        .vant_normal_5 {
          padding: 16px;
          box-sizing: border-box;
          border-radius: 12px;
          flex: 1;
          background: linear-gradient(to bottom, #f6f6ff, #ededff);
          .vant_text_4 {
            margin: 0px 0px 8px 0px;
            color: #666;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .vant_flex_3 {
            box-sizing: border-box;
            align-items: center;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            .vant_image_1 {
              margin-right: 12px;
              width: 40px;
              margin: 0px 12px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .vant_text_5 {
              font-size: 24px;
              box-sizing: border-box;
              color: #ff4d4f;
              font-weight: bold;
            }
          }
        }
      }
      .vant_flex_4 {
        box-sizing: border-box;
        flex-wrap: nowrap;
        justify-content: flex-start;
        display: flex;
        gap: 16px;
        .vant_normal_6 {
          padding: 16px;
          box-sizing: border-box;
          border-radius: 12px;
          flex: 1;
          background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
          .vant_text_6 {
            margin: 0px 0px 8px 0px;
            color: #666;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .vant_flex_5 {
            box-sizing: border-box;
            align-items: center;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            .vant_image_2 {
              margin-right: 12px;
              width: 40px;
              margin: 0px 12px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .vant_text_7 {
              font-size: 24px;
              box-sizing: border-box;
              color: #1890ff;
              font-weight: bold;
            }
          }
        }
        .vant_normal_7 {
          padding: 16px;
          box-sizing: border-box;
          border-radius: 12px;
          flex: 1;
          background: linear-gradient(to bottom, #f4fef2, #e7feee);
          .vant_text_8 {
            margin: 0px 0px 8px 0px;
            color: #666;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .vant_flex_6 {
            box-sizing: border-box;
            align-items: center;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            .vant_image_3 {
              margin-right: 12px;
              width: 40px;
              margin: 0px 12px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .vant_text_9 {
              font-size: 24px;
              box-sizing: border-box;
              color: #52c41a;
              font-weight: bold;
            }
          }
        }
      }
    }
    .vant_normal_8 {
      padding: 0 16px 16px;
      box-sizing: border-box;
      .vant_normal_9 {
        padding: 16px;
        box-sizing: border-box;
        border-radius: 12px;
        background: #fff;
        .vant_text_10 {
          margin: 0px 0px 16px 0px;
          color: #333;
          font-size: 16px;
          box-sizing: border-box;
          margin-bottom: 16px;
          font-weight: bold;
        }
        .vant_progress_1 {
          box-sizing: border-box;
        }
        .vant_flex_7 {
          margin: 8px 0px 0px 0px;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          justify-content: space-between;
          margin-top: 8px;
          .vant_text_11 {
            font-size: 12px;
            box-sizing: border-box;
            color: #666;
          }
          .vant_text_12 {
            font-size: 12px;
            box-sizing: border-box;
            color: #666;
          }
        }
      }
    }
    .vant_normal_10 {
      padding: 0 16px 16px;
      box-sizing: border-box;
      .vant_normal_11 {
        padding: 16px;
        box-sizing: border-box;
        border-radius: 12px;
        background: #fff;
        .vant_text_13 {
          margin: 0px 0px 16px 0px;
          color: #333;
          font-size: 16px;
          box-sizing: border-box;
          margin-bottom: 16px;
          font-weight: bold;
        }
        .vant_custom_2 {
          width: 100%;
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
          height: 300px;
        }
      }
    }
    .vant_normal_12 {
      padding: 0 16px 16px;
      box-sizing: border-box;
      .vant_dropdown_menu_1 {
        box-sizing: border-box;
        position: relative;
      }
    }
    .vant_normal_13 {
      padding: 0 16px 16px;
      box-sizing: border-box;
      .vant_text_14 {
        margin: 0px 0px 16px 0px;
        color: #333;
        font-size: 16px;
        box-sizing: border-box;
        margin-bottom: 16px;
        font-weight: bold;
      }
      .vant_list_1 {
        padding: 0px 0px 0px 0px;
        box-sizing: border-box;
        .vant_normal_14 {
          padding: 16px;
          margin: 0px 0px 12px 0px;
          border-radius: 12px;
          background: #fff;
          box-sizing: border-box;
          margin-bottom: 12px;
          .vant_flex_8 {
            margin: 0px 0px 12px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 12px;
            justify-content: space-between;
            .vant_text_15 {
              font-size: 16px;
              box-sizing: border-box;
              color: #333;
              font-weight: bold;
            }
            .vant_tag_1 {
              box-sizing: border-box;
              display: inline-flex;
            }
          }
          .vant_normal_15 {
            margin: 0px 0px 8px 0px;
            box-sizing: border-box;
            margin-bottom: 8px;
            .vant_text_16 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
            }
          }
          .vant_normal_16 {
            margin: 0px 0px 12px 0px;
            box-sizing: border-box;
            margin-bottom: 12px;
            .vant_text_17 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
            }
          }
          .vant_normal_17 {
            margin: 0px 0px 12px 0px;
            box-sizing: border-box;
            margin-bottom: 12px;
            .vant_text_18 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
            }
            .vant_progress_2 {
              box-sizing: border-box;
            }
          }
          .vant_flex_9 {
            box-sizing: border-box;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            gap: 8px;
            .vant_button_1 {
              box-sizing: border-box;
              position: relative;
            }
            .vant_button_2 {
              box-sizing: border-box;
              position: relative;
            }
          }
        }
        .vant_normal_18 {
          padding: 16px;
          margin: 0px 0px 12px 0px;
          border-radius: 12px;
          background: #fff;
          box-sizing: border-box;
          margin-bottom: 12px;
          .vant_flex_10 {
            margin: 0px 0px 12px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 12px;
            justify-content: space-between;
            .vant_text_19 {
              font-size: 16px;
              box-sizing: border-box;
              color: #333;
              font-weight: bold;
            }
            .vant_tag_2 {
              box-sizing: border-box;
              display: inline-flex;
            }
          }
          .vant_normal_19 {
            margin: 0px 0px 8px 0px;
            box-sizing: border-box;
            margin-bottom: 8px;
            .vant_text_20 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
            }
          }
          .vant_normal_20 {
            margin: 0px 0px 12px 0px;
            box-sizing: border-box;
            margin-bottom: 12px;
            .vant_text_21 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
            }
          }
          .vant_normal_21 {
            margin: 0px 0px 12px 0px;
            box-sizing: border-box;
            margin-bottom: 12px;
            .vant_text_22 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
            }
            .vant_progress_3 {
              box-sizing: border-box;
            }
          }
          .vant_flex_11 {
            box-sizing: border-box;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            gap: 8px;
            .vant_button_3 {
              box-sizing: border-box;
              position: relative;
            }
            .vant_button_4 {
              box-sizing: border-box;
              position: relative;
            }
          }
        }
        .vant_normal_22 {
          padding: 16px;
          margin: 0px 0px 12px 0px;
          border-radius: 12px;
          background: #fff;
          box-sizing: border-box;
          margin-bottom: 12px;
          .vant_flex_12 {
            margin: 0px 0px 12px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 12px;
            justify-content: space-between;
            .vant_text_23 {
              font-size: 16px;
              box-sizing: border-box;
              color: #333;
              font-weight: bold;
            }
            .vant_tag_3 {
              box-sizing: border-box;
              display: inline-flex;
            }
          }
          .vant_normal_23 {
            margin: 0px 0px 8px 0px;
            box-sizing: border-box;
            margin-bottom: 8px;
            .vant_text_24 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
            }
          }
          .vant_normal_24 {
            margin: 0px 0px 12px 0px;
            box-sizing: border-box;
            margin-bottom: 12px;
            .vant_text_25 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
            }
          }
          .vant_normal_25 {
            margin: 0px 0px 12px 0px;
            box-sizing: border-box;
            margin-bottom: 12px;
            .vant_text_26 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
            }
            .vant_progress_4 {
              box-sizing: border-box;
            }
          }
          .vant_flex_13 {
            box-sizing: border-box;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            gap: 8px;
            .vant_button_5 {
              box-sizing: border-box;
              position: relative;
            }
            .vant_button_6 {
              box-sizing: border-box;
              position: relative;
            }
          }
        }
        .vant_normal_26 {
          padding: 16px;
          margin: 0px 0px 12px 0px;
          border-radius: 12px;
          background: #fff;
          box-sizing: border-box;
          margin-bottom: 12px;
          .vant_flex_14 {
            margin: 0px 0px 12px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 12px;
            justify-content: space-between;
            .vant_text_27 {
              font-size: 16px;
              box-sizing: border-box;
              color: #333;
              font-weight: bold;
            }
            .vant_tag_4 {
              box-sizing: border-box;
              display: inline-flex;
            }
          }
          .vant_normal_27 {
            margin: 0px 0px 8px 0px;
            box-sizing: border-box;
            margin-bottom: 8px;
            .vant_text_28 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
            }
          }
          .vant_normal_28 {
            margin: 0px 0px 12px 0px;
            box-sizing: border-box;
            margin-bottom: 12px;
            .vant_text_29 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
            }
          }
          .vant_normal_29 {
            margin: 0px 0px 12px 0px;
            box-sizing: border-box;
            margin-bottom: 12px;
            .vant_text_30 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
            }
            .vant_progress_5 {
              box-sizing: border-box;
            }
          }
          .vant_flex_15 {
            box-sizing: border-box;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            gap: 8px;
            .vant_button_7 {
              box-sizing: border-box;
              position: relative;
            }
            .vant_button_8 {
              box-sizing: border-box;
              position: relative;
            }
          }
        }
        .vant_normal_30 {
          padding: 16px;
          margin: 0px 0px 12px 0px;
          border-radius: 12px;
          background: #fff;
          box-sizing: border-box;
          margin-bottom: 12px;
          .vant_flex_16 {
            margin: 0px 0px 12px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 12px;
            justify-content: space-between;
            .vant_text_31 {
              font-size: 16px;
              box-sizing: border-box;
              color: #333;
              font-weight: bold;
            }
            .vant_tag_5 {
              box-sizing: border-box;
              display: inline-flex;
            }
          }
          .vant_normal_31 {
            margin: 0px 0px 8px 0px;
            box-sizing: border-box;
            margin-bottom: 8px;
            .vant_text_32 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
            }
          }
          .vant_normal_32 {
            margin: 0px 0px 12px 0px;
            box-sizing: border-box;
            margin-bottom: 12px;
            .vant_text_33 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
            }
          }
          .vant_normal_33 {
            margin: 0px 0px 12px 0px;
            box-sizing: border-box;
            margin-bottom: 12px;
            .vant_text_34 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
            }
            .vant_progress_6 {
              box-sizing: border-box;
            }
          }
          .vant_flex_17 {
            box-sizing: border-box;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            gap: 8px;
            .vant_button_9 {
              box-sizing: border-box;
              position: relative;
            }
            .vant_button_10 {
              box-sizing: border-box;
              position: relative;
            }
          }
        }
      }
    }
  }
}
</style>
