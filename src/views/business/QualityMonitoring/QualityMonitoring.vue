<template>
  <div id="vant_page_1" class="vant_page_1">
    <vant-normal-component
      id="vant_normal_1"
      ref="vant_normal_1"
      class="vant_normal_1"
    >
      <vant-normal-component
        id="vant_normal_2"
        ref="vant_normal_2"
        class="vant_normal_2"
      >
        <vant-text-component
          id="vant_text_1"
          class="vant_text_1"
          ref="vant_text_1"
          text="质量监测"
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
            <vant-flex-component
              id="vant_flex_2"
              ref="vant_flex_2"
              class="vant_flex_2"
            >
              <vant-image-component
                id="vant_image_1"
                class="vant_image_1"
                ref="vant_image_1"
                src="8307991570808866.png"
              />
              <vant-text-component
                id="vant_text_2"
                class="vant_text_2"
                ref="vant_text_2"
                text="今日新增"
              />
            </vant-flex-component>
            <vant-text-component
              id="vant_text_3"
              class="vant_text_3"
              ref="vant_text_3"
              text="12"
            />
          </vant-normal-component>
          <vant-normal-component
            id="vant_normal_5"
            ref="vant_normal_5"
            class="vant_normal_5"
          >
            <vant-flex-component
              id="vant_flex_3"
              ref="vant_flex_3"
              class="vant_flex_3"
            >
              <vant-image-component
                id="vant_image_2"
                class="vant_image_2"
                ref="vant_image_2"
                src="8307991545643042.png"
              />
              <vant-text-component
                id="vant_text_4"
                class="vant_text_4"
                ref="vant_text_4"
                text="待整改"
              />
            </vant-flex-component>
            <vant-text-component
              id="vant_text_5"
              class="vant_text_5"
              ref="vant_text_5"
              text="28"
            />
          </vant-normal-component>
          <vant-normal-component
            id="vant_normal_6"
            ref="vant_normal_6"
            class="vant_normal_6"
          >
            <vant-flex-component
              id="vant_flex_4"
              ref="vant_flex_4"
              class="vant_flex_4"
            >
              <vant-image-component
                id="vant_image_3"
                class="vant_image_3"
                ref="vant_image_3"
                src="8307990874554402.png"
              />
              <vant-text-component
                id="vant_text_6"
                class="vant_text_6"
                ref="vant_text_6"
                text="已超期"
              />
            </vant-flex-component>
            <vant-text-component
              id="vant_text_7"
              class="vant_text_7"
              ref="vant_text_7"
              text="5"
            />
          </vant-normal-component>
          <vant-normal-component
            id="vant_normal_7"
            ref="vant_normal_7"
            class="vant_normal_7"
          >
            <vant-flex-component
              id="vant_flex_5"
              ref="vant_flex_5"
              class="vant_flex_5"
            >
              <vant-image-component
                id="vant_image_4"
                class="vant_image_4"
                ref="vant_image_4"
                src="8307991570808866.png"
              />
              <vant-text-component
                id="vant_text_8"
                class="vant_text_8"
                ref="vant_text_8"
                text="合格率"
              />
            </vant-flex-component>
            <vant-text-component
              id="vant_text_9"
              class="vant_text_9"
              ref="vant_text_9"
              text="92.5%"
            />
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
            text="质量指标仪表盘"
          />
          <vant-custom-1 class="vant_custom_1" />
        </vant-normal-component>
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_10"
        ref="vant_normal_10"
        class="vant_normal_10"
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
            :optionItem="dropdownItemOptionJwleIK"
            v-model="modelOption.vantDropdownMenu1JwleIK"
            modelTitle="问题状态"
          />
          <vant-dropdown-item-component
            :optionItem="dropdownItemOptionWubijM"
            v-model="modelOption.vantDropdownMenu1WubijM"
            modelTitle="严重程度"
          />
        </van-dropdown-menu>
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_11"
        ref="vant_normal_11"
        class="vant_normal_11"
      >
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
                  id="vant_normal_12"
                  ref="vant_normal_12"
                  class="vant_normal_12"
                >
                  <vant-flex-component
                    id="vant_flex_6"
                    ref="vant_flex_6"
                    class="vant_flex_6"
                  >
                    <vant-text-component
                      id="vant_text_11"
                      class="vant_text_11"
                      ref="vant_text_11"
                      text="混凝土强度不达标"
                    />
                    <vant-tag-component
                      id="vant_tag_1"
                      class="vant_tag_1"
                      ref="vant_tag_1"
                      type="danger"
                      tagName="严重"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_7"
                    ref="vant_flex_7"
                    class="vant_flex_7"
                  >
                    <vant-text-component
                      id="vant_text_12"
                      class="vant_text_12"
                      ref="vant_text_12"
                      text="责任人：张工"
                    />
                    <vant-text-component
                      id="vant_text_13"
                      class="vant_text_13"
                      ref="vant_text_13"
                      text="待整改"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_8"
                    ref="vant_flex_8"
                    class="vant_flex_8"
                  >
                    <vant-image-component
                      id="vant_image_5"
                      class="vant_image_5"
                      ref="vant_image_5"
                      src="8305631756812323.png"
                    />
                    <vant-text-component
                      id="vant_text_14"
                      class="vant_text_14"
                      ref="vant_text_14"
                      text="A栋3层梁板混凝土强度检测值低于设计要求，需要立即整改"
                      :isMultLine="true"
                      :lineClamp="2"
                    />
                  </vant-flex-component>
                </vant-normal-component>
                <vant-normal-component
                  id="vant_normal_13"
                  ref="vant_normal_13"
                  class="vant_normal_13"
                >
                  <vant-flex-component
                    id="vant_flex_9"
                    ref="vant_flex_9"
                    class="vant_flex_9"
                  >
                    <vant-text-component
                      id="vant_text_15"
                      class="vant_text_15"
                      ref="vant_text_15"
                      text="钢筋绑扎间距过大"
                    />
                    <vant-tag-component
                      id="vant_tag_2"
                      class="vant_tag_2"
                      ref="vant_tag_2"
                      type="warning"
                      tagName="一般"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_10"
                    ref="vant_flex_10"
                    class="vant_flex_10"
                  >
                    <vant-text-component
                      id="vant_text_16"
                      class="vant_text_16"
                      ref="vant_text_16"
                      text="责任人：李工"
                    />
                    <vant-text-component
                      id="vant_text_17"
                      class="vant_text_17"
                      ref="vant_text_17"
                      text="待复验"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_11"
                    ref="vant_flex_11"
                    class="vant_flex_11"
                  >
                    <vant-image-component
                      id="vant_image_6"
                      class="vant_image_6"
                      ref="vant_image_6"
                      src="8305631756812323.png"
                    />
                    <vant-text-component
                      id="vant_text_18"
                      class="vant_text_18"
                      ref="vant_text_18"
                      text="B栋2层柱钢筋绑扎间距不符合规范要求，已整改完成"
                      :isMultLine="true"
                      :lineClamp="2"
                    />
                  </vant-flex-component>
                </vant-normal-component>
                <vant-normal-component
                  id="vant_normal_14"
                  ref="vant_normal_14"
                  class="vant_normal_14"
                >
                  <vant-flex-component
                    id="vant_flex_12"
                    ref="vant_flex_12"
                    class="vant_flex_12"
                  >
                    <vant-text-component
                      id="vant_text_19"
                      class="vant_text_19"
                      ref="vant_text_19"
                      text="模板支撑体系不稳"
                    />
                    <vant-tag-component
                      id="vant_tag_3"
                      class="vant_tag_3"
                      ref="vant_tag_3"
                      type="danger"
                      tagName="严重"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_13"
                    ref="vant_flex_13"
                    class="vant_flex_13"
                  >
                    <vant-text-component
                      id="vant_text_20"
                      class="vant_text_20"
                      ref="vant_text_20"
                      text="责任人：王工"
                    />
                    <vant-text-component
                      id="vant_text_21"
                      class="vant_text_21"
                      ref="vant_text_21"
                      text="待整改"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_14"
                    ref="vant_flex_14"
                    class="vant_flex_14"
                  >
                    <vant-image-component
                      id="vant_image_7"
                      class="vant_image_7"
                      ref="vant_image_7"
                      src="8305631756812323.png"
                    />
                    <vant-text-component
                      id="vant_text_22"
                      class="vant_text_22"
                      ref="vant_text_22"
                      text="C栋4层模板支撑体系存在安全隐患，需要立即加固"
                      :isMultLine="true"
                      :lineClamp="2"
                    />
                  </vant-flex-component>
                </vant-normal-component>
                <vant-normal-component
                  id="vant_normal_15"
                  ref="vant_normal_15"
                  class="vant_normal_15"
                >
                  <vant-flex-component
                    id="vant_flex_15"
                    ref="vant_flex_15"
                    class="vant_flex_15"
                  >
                    <vant-text-component
                      id="vant_text_23"
                      class="vant_text_23"
                      ref="vant_text_23"
                      text="防水层施工质量差"
                    />
                    <vant-tag-component
                      id="vant_tag_4"
                      class="vant_tag_4"
                      ref="vant_tag_4"
                      type="warning"
                      tagName="一般"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_16"
                    ref="vant_flex_16"
                    class="vant_flex_16"
                  >
                    <vant-text-component
                      id="vant_text_24"
                      class="vant_text_24"
                      ref="vant_text_24"
                      text="责任人：赵工"
                    />
                    <vant-text-component
                      id="vant_text_25"
                      class="vant_text_25"
                      ref="vant_text_25"
                      text="已关闭"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_17"
                    ref="vant_flex_17"
                    class="vant_flex_17"
                  >
                    <vant-image-component
                      id="vant_image_8"
                      class="vant_image_8"
                      ref="vant_image_8"
                      src="8305631756812323.png"
                    />
                    <vant-text-component
                      id="vant_text_26"
                      class="vant_text_26"
                      ref="vant_text_26"
                      text="地下室防水层施工质量问题已整改并通过验收"
                      :isMultLine="true"
                      :lineClamp="2"
                    />
                  </vant-flex-component>
                </vant-normal-component>
                <vant-normal-component
                  id="vant_normal_16"
                  ref="vant_normal_16"
                  class="vant_normal_16"
                >
                  <vant-flex-component
                    id="vant_flex_18"
                    ref="vant_flex_18"
                    class="vant_flex_18"
                  >
                    <vant-text-component
                      id="vant_text_27"
                      class="vant_text_27"
                      ref="vant_text_27"
                      text="砌体灰缝不饱满"
                    />
                    <vant-tag-component
                      id="vant_tag_5"
                      class="vant_tag_5"
                      ref="vant_tag_5"
                      tagName="轻微"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_19"
                    ref="vant_flex_19"
                    class="vant_flex_19"
                  >
                    <vant-text-component
                      id="vant_text_28"
                      class="vant_text_28"
                      ref="vant_text_28"
                      text="责任人：刘工"
                    />
                    <vant-text-component
                      id="vant_text_29"
                      class="vant_text_29"
                      ref="vant_text_29"
                      text="待复验"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_20"
                    ref="vant_flex_20"
                    class="vant_flex_20"
                  >
                    <vant-image-component
                      id="vant_image_9"
                      class="vant_image_9"
                      ref="vant_image_9"
                      src="8305631756812323.png"
                    />
                    <vant-text-component
                      id="vant_text_30"
                      class="vant_text_30"
                      ref="vant_text_30"
                      text="D栋1层砌体灰缝不饱满问题已整改完成"
                      :isMultLine="true"
                      :lineClamp="2"
                    />
                  </vant-flex-component>
                </vant-normal-component>
              </van-cell>
            </van-list>
          </van-pull-refresh>
        </div>
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_17"
        ref="vant_normal_17"
        class="vant_normal_17"
      >
        <vant-button-component
          id="vant_button_1"
          class="vant_button_1"
          ref="vant_button_1"
          :round="true"
          buttonText=""
          icon="plus"
        />
      </vant-normal-component>
    </vant-normal-component>
  </div>
</template>
<script>
import mixin from "./QualityMonitoring";
import mixinConfig from "./QualityMonitoringConfig";
import VantCustom1 from "./vantCustomChartComponent/VantCustom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "QualityMonitoring",
  components: {
    VantCustom1,
  },
  data() {
    return {
      modelOption: {
        vantDropdownMenu1WubijM: "",
        vantDropdownMenu1JwleIK: "",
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
    .vant_normal_2 {
      padding: 16px;
      background-color: #fff;
      box-sizing: border-box;
      border-bottom: 1px solid #f0f0f0;
      .vant_text_1 {
        font-size: 18px;
        box-sizing: border-box;
        color: #333333;
        font-weight: bold;
        display: flex;
      }
    }
    .vant_normal_3 {
      padding: 16px;
      box-sizing: border-box;
      .vant_flex_1 {
        box-sizing: border-box;
        flex-wrap: wrap;
        justify-content: flex-start;
        display: flex;
        gap: 16px;
        .vant_normal_4 {
          padding: 16px;
          box-sizing: border-box;
          border-radius: 12px;
          flex: 0 0 calc(50% - 8px);
          background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
          .vant_flex_2 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: flex-start;
            .vant_image_1 {
              margin-right: 8px;
              width: 24px;
              margin: 0px 8px 0px 0px;
              box-sizing: border-box;
              height: 24px;
            }
            .vant_text_2 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
            }
          }
          .vant_text_3 {
            font-size: 20px;
            box-sizing: border-box;
            color: #333;
            font-weight: bold;
          }
        }
        .vant_normal_5 {
          padding: 16px;
          box-sizing: border-box;
          border-radius: 12px;
          flex: 0 0 calc(50% - 8px);
          background: linear-gradient(to bottom, #f4fef2, #e7feee);
          .vant_flex_3 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: flex-start;
            .vant_image_2 {
              margin-right: 8px;
              width: 24px;
              margin: 0px 8px 0px 0px;
              box-sizing: border-box;
              height: 24px;
            }
            .vant_text_4 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
            }
          }
          .vant_text_5 {
            font-size: 20px;
            box-sizing: border-box;
            color: #333;
            font-weight: bold;
          }
        }
        .vant_normal_6 {
          padding: 16px;
          box-sizing: border-box;
          border-radius: 12px;
          flex: 0 0 calc(50% - 8px);
          background: linear-gradient(to bottom, #f6f6ff, #ededff);
          .vant_flex_4 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: flex-start;
            .vant_image_3 {
              margin-right: 8px;
              width: 24px;
              margin: 0px 8px 0px 0px;
              box-sizing: border-box;
              height: 24px;
            }
            .vant_text_6 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
            }
          }
          .vant_text_7 {
            font-size: 20px;
            box-sizing: border-box;
            color: #333;
            font-weight: bold;
          }
        }
        .vant_normal_7 {
          padding: 16px;
          box-sizing: border-box;
          border-radius: 12px;
          flex: 0 0 calc(50% - 8px);
          background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
          .vant_flex_5 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: flex-start;
            .vant_image_4 {
              margin-right: 8px;
              width: 24px;
              margin: 0px 8px 0px 0px;
              box-sizing: border-box;
              height: 24px;
            }
            .vant_text_8 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
            }
          }
          .vant_text_9 {
            font-size: 20px;
            box-sizing: border-box;
            color: #333;
            font-weight: bold;
          }
        }
      }
    }
    .vant_normal_8 {
      padding: 0 16px 16px;
      box-sizing: border-box;
      .vant_normal_9 {
        padding: 16px;
        background-color: #fff;
        box-sizing: border-box;
        border-radius: 12px;
        .vant_text_10 {
          margin: 0px 0px 16px 0px;
          color: #333333;
          font-size: 16px;
          box-sizing: border-box;
          margin-bottom: 16px;
          font-weight: bold;
        }
        .vant_custom_1 {
          width: 100%;
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
          height: 200px;
        }
      }
    }
    .vant_normal_10 {
      padding: 0 16px 16px;
      box-sizing: border-box;
      .vant_dropdown_menu_1 {
        box-sizing: border-box;
        position: relative;
      }
    }
    .vant_normal_11 {
      padding: 0 16px 16px;
      box-sizing: border-box;
      .vant_list_1 {
        padding: 0px 0px 0px 0px;
        box-sizing: border-box;
        .vant_normal_12 {
          padding: 16px;
          background-color: #fff;
          margin: 0px 0px 12px 0px;
          border-radius: 8px;
          box-sizing: border-box;
          margin-bottom: 12px;
          .vant_flex_6 {
            margin: 0px 0px 12px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 12px;
            justify-content: space-between;
            .vant_text_11 {
              font-size: 16px;
              box-sizing: border-box;
              color: #333333;
              flex: 1;
              font-weight: bold;
            }
            .vant_tag_1 {
              margin: 0px 0px 0px 8px;
              box-sizing: border-box;
              display: inline-flex;
              margin-left: 8px;
            }
          }
          .vant_flex_7 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: space-between;
            .vant_text_12 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
            }
            .vant_text_13 {
              font-size: 14px;
              box-sizing: border-box;
              color: #ff6b6b;
            }
          }
          .vant_flex_8 {
            box-sizing: border-box;
            align-items: center;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            .vant_image_5 {
              margin-right: 12px;
              margin: 0px 12px 0px 0px;
              border-radius: 4px;
              width: 60px;
              box-sizing: border-box;
              height: 60px;
            }
            .vant_text_14 {
              font-size: 13px;
              box-sizing: border-box;
              color: #999;
              flex: 1;
            }
          }
        }
        .vant_normal_13 {
          padding: 16px;
          background-color: #fff;
          margin: 0px 0px 12px 0px;
          border-radius: 8px;
          box-sizing: border-box;
          margin-bottom: 12px;
          .vant_flex_9 {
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
              color: #333333;
              flex: 1;
              font-weight: bold;
            }
            .vant_tag_2 {
              margin: 0px 0px 0px 8px;
              box-sizing: border-box;
              display: inline-flex;
              margin-left: 8px;
            }
          }
          .vant_flex_10 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: space-between;
            .vant_text_16 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
            }
            .vant_text_17 {
              font-size: 14px;
              box-sizing: border-box;
              color: #ffa726;
            }
          }
          .vant_flex_11 {
            box-sizing: border-box;
            align-items: center;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            .vant_image_6 {
              margin-right: 12px;
              margin: 0px 12px 0px 0px;
              border-radius: 4px;
              width: 60px;
              box-sizing: border-box;
              height: 60px;
            }
            .vant_text_18 {
              font-size: 13px;
              box-sizing: border-box;
              color: #999;
              flex: 1;
            }
          }
        }
        .vant_normal_14 {
          padding: 16px;
          background-color: #fff;
          margin: 0px 0px 12px 0px;
          border-radius: 8px;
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
            .vant_text_19 {
              font-size: 16px;
              box-sizing: border-box;
              color: #333333;
              flex: 1;
              font-weight: bold;
            }
            .vant_tag_3 {
              margin: 0px 0px 0px 8px;
              box-sizing: border-box;
              display: inline-flex;
              margin-left: 8px;
            }
          }
          .vant_flex_13 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: space-between;
            .vant_text_20 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
            }
            .vant_text_21 {
              font-size: 14px;
              box-sizing: border-box;
              color: #ff6b6b;
            }
          }
          .vant_flex_14 {
            box-sizing: border-box;
            align-items: center;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            .vant_image_7 {
              margin-right: 12px;
              margin: 0px 12px 0px 0px;
              border-radius: 4px;
              width: 60px;
              box-sizing: border-box;
              height: 60px;
            }
            .vant_text_22 {
              font-size: 13px;
              box-sizing: border-box;
              color: #999;
              flex: 1;
            }
          }
        }
        .vant_normal_15 {
          padding: 16px;
          background-color: #fff;
          margin: 0px 0px 12px 0px;
          border-radius: 8px;
          box-sizing: border-box;
          margin-bottom: 12px;
          .vant_flex_15 {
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
              color: #333333;
              flex: 1;
              font-weight: bold;
            }
            .vant_tag_4 {
              margin: 0px 0px 0px 8px;
              box-sizing: border-box;
              display: inline-flex;
              margin-left: 8px;
            }
          }
          .vant_flex_16 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: space-between;
            .vant_text_24 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
            }
            .vant_text_25 {
              font-size: 14px;
              box-sizing: border-box;
              color: #4caf50;
            }
          }
          .vant_flex_17 {
            box-sizing: border-box;
            align-items: center;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            .vant_image_8 {
              margin-right: 12px;
              margin: 0px 12px 0px 0px;
              border-radius: 4px;
              width: 60px;
              box-sizing: border-box;
              height: 60px;
            }
            .vant_text_26 {
              font-size: 13px;
              box-sizing: border-box;
              color: #999;
              flex: 1;
            }
          }
        }
        .vant_normal_16 {
          padding: 16px;
          background-color: #fff;
          margin: 0px 0px 12px 0px;
          border-radius: 8px;
          box-sizing: border-box;
          margin-bottom: 12px;
          .vant_flex_18 {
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
              color: #333333;
              flex: 1;
              font-weight: bold;
            }
            .vant_tag_5 {
              margin: 0px 0px 0px 8px;
              box-sizing: border-box;
              display: inline-flex;
              margin-left: 8px;
            }
          }
          .vant_flex_19 {
            margin: 0px 0px 8px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 8px;
            justify-content: space-between;
            .vant_text_28 {
              font-size: 14px;
              box-sizing: border-box;
              color: #666;
            }
            .vant_text_29 {
              font-size: 14px;
              box-sizing: border-box;
              color: #ffa726;
            }
          }
          .vant_flex_20 {
            box-sizing: border-box;
            align-items: center;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            .vant_image_9 {
              margin-right: 12px;
              margin: 0px 12px 0px 0px;
              border-radius: 4px;
              width: 60px;
              box-sizing: border-box;
              height: 60px;
            }
            .vant_text_30 {
              font-size: 13px;
              box-sizing: border-box;
              color: #999;
              flex: 1;
            }
          }
        }
      }
    }
    .vant_normal_17 {
      box-sizing: border-box;
      right: 20px;
      position: fixed;
      bottom: 80px;
      z-index: 100;
      .vant_button_1 {
        width: 56px;
        box-shadow: 0 4px 12px rgba(25, 137, 250, 0.4);
        box-sizing: border-box;
        position: relative;
        height: 56px;
      }
    }
  }
}
</style>
