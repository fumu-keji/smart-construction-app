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
          text="成本管理"
          rowAlign="center"
        />
      </vant-normal-component>
      <vant-flex-component
        id="vant_flex_1"
        ref="vant_flex_1"
        class="vant_flex_1"
      >
        <vant-normal-component
          id="vant_normal_3"
          ref="vant_normal_3"
          class="vant_normal_3"
        >
          <vant-text-component
            id="vant_text_2"
            class="vant_text_2"
            ref="vant_text_2"
            text="项目总预算"
          />
          <vant-text-component
            id="vant_text_3"
            class="vant_text_3"
            ref="vant_text_3"
            text="¥500,000"
          />
        </vant-normal-component>
        <vant-normal-component
          id="vant_normal_4"
          ref="vant_normal_4"
          class="vant_normal_4"
        >
          <vant-text-component
            id="vant_text_4"
            class="vant_text_4"
            ref="vant_text_4"
            text="累计已支出"
          />
          <vant-text-component
            id="vant_text_5"
            class="vant_text_5"
            ref="vant_text_5"
            text="¥420,000"
          />
        </vant-normal-component>
        <vant-normal-component
          id="vant_normal_5"
          ref="vant_normal_5"
          class="vant_normal_5"
        >
          <vant-text-component
            id="vant_text_6"
            class="vant_text_6"
            ref="vant_text_6"
            text="预算结余"
          />
          <vant-text-component
            id="vant_text_7"
            class="vant_text_7"
            ref="vant_text_7"
            text="¥80,000"
          />
        </vant-normal-component>
        <vant-normal-component
          id="vant_normal_6"
          ref="vant_normal_6"
          class="vant_normal_6"
        >
          <vant-text-component
            id="vant_text_8"
            class="vant_text_8"
            ref="vant_text_8"
            text="成本超支率"
          />
          <vant-text-component
            id="vant_text_9"
            class="vant_text_9"
            ref="vant_text_9"
            text="84%"
          />
        </vant-normal-component>
      </vant-flex-component>
      <vant-normal-component
        id="vant_normal_7"
        ref="vant_normal_7"
        class="vant_normal_7"
      >
        <vant-normal-component
          id="vant_normal_8"
          ref="vant_normal_8"
          class="vant_normal_8"
        >
          <vant-text-component
            id="vant_text_10"
            class="vant_text_10"
            ref="vant_text_10"
            text="成本构成分析"
          />
          <vant-custom-1 class="vant_custom_1" />
        </vant-normal-component>
        <vant-normal-component
          id="vant_normal_9"
          ref="vant_normal_9"
          class="vant_normal_9"
        >
          <vant-text-component
            id="vant_text_11"
            class="vant_text_11"
            ref="vant_text_11"
            text="预算与实际对比"
          />
          <vant-custom-2 class="vant_custom_2" />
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
            :optionItem="dropdownItemOptionXiTbNH"
            v-model="modelOption.vantDropdownMenu1XiTbNH"
            modelTitle="费用类型"
          />
          <vant-dropdown-item-component
            :optionItem="dropdownItemOptionGfMqev"
            v-model="modelOption.vantDropdownMenu1GfMqev"
            modelTitle="时间范围"
          />
        </van-dropdown-menu>
        <vant-normal-component
          id="vant_normal_11"
          ref="vant_normal_11"
          class="vant_normal_11"
        >
          <vant-text-component
            id="vant_text_12"
            class="vant_text_12"
            ref="vant_text_12"
            text="主要材料消耗统计"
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
                  <vant-flex-component
                    id="vant_flex_2"
                    ref="vant_flex_2"
                    class="vant_flex_2"
                  >
                    <vant-image-component
                      id="vant_image_1"
                      class="vant_image_1"
                      ref="vant_image_1"
                      fit="cover"
                      src="8307991570808866.png"
                    />
                    <vant-normal-component
                      id="vant_normal_12"
                      ref="vant_normal_12"
                      class="vant_normal_12"
                    >
                      <vant-text-component
                        id="vant_text_13"
                        class="vant_text_13"
                        ref="vant_text_13"
                        text="水泥"
                      />
                      <vant-text-component
                        id="vant_text_14"
                        class="vant_text_14"
                        ref="vant_text_14"
                        text="预算:100吨 | 实际:95吨"
                      />
                    </vant-normal-component>
                    <vant-tag-component
                      id="vant_tag_1"
                      class="vant_tag_1"
                      ref="vant_tag_1"
                      type="success"
                      tagName="正常"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_3"
                    ref="vant_flex_3"
                    class="vant_flex_3"
                  >
                    <vant-image-component
                      id="vant_image_2"
                      class="vant_image_2"
                      ref="vant_image_2"
                      fit="cover"
                      src="8307991545643042.png"
                    />
                    <vant-normal-component
                      id="vant_normal_13"
                      ref="vant_normal_13"
                      class="vant_normal_13"
                    >
                      <vant-text-component
                        id="vant_text_15"
                        class="vant_text_15"
                        ref="vant_text_15"
                        text="钢筋"
                      />
                      <vant-text-component
                        id="vant_text_16"
                        class="vant_text_16"
                        ref="vant_text_16"
                        text="预算:50吨 | 实际:58吨"
                      />
                    </vant-normal-component>
                    <vant-tag-component
                      id="vant_tag_2"
                      class="vant_tag_2"
                      ref="vant_tag_2"
                      type="warning"
                      tagName="超耗"
                    />
                  </vant-flex-component>
                  <vant-flex-component
                    id="vant_flex_4"
                    ref="vant_flex_4"
                    class="vant_flex_4"
                  >
                    <vant-image-component
                      id="vant_image_3"
                      class="vant_image_3"
                      ref="vant_image_3"
                      fit="cover"
                      src="8307990874554402.png"
                    />
                    <vant-normal-component
                      id="vant_normal_14"
                      ref="vant_normal_14"
                      class="vant_normal_14"
                    >
                      <vant-text-component
                        id="vant_text_17"
                        class="vant_text_17"
                        ref="vant_text_17"
                        text="砂石"
                      />
                      <vant-text-component
                        id="vant_text_18"
                        class="vant_text_18"
                        ref="vant_text_18"
                        text="预算:200吨 | 实际:185吨"
                      />
                    </vant-normal-component>
                    <vant-tag-component
                      id="vant_tag_3"
                      class="vant_tag_3"
                      ref="vant_tag_3"
                      type="success"
                      tagName="正常"
                    />
                  </vant-flex-component>
                </van-cell>
              </van-list>
            </van-pull-refresh>
          </div>
        </vant-normal-component>
        <vant-normal-component
          id="vant_normal_15"
          ref="vant_normal_15"
          class="vant_normal_15"
        >
          <vant-text-component
            id="vant_text_19"
            class="vant_text_19"
            ref="vant_text_19"
            text="费用支出记录"
          />
          <div id="vant_list_2" class="vant_list_2 list-render-box">
            <van-pull-refresh
              v-model="vantList2Refreshing"
              @refresh="vantList2OnRefresh"
            >
              <van-list
                v-model:loading="vantList2Loading"
                :finished="vantList2Finished"
                :immediate-check="false"
                :offset="0"
                finished-text="没有更多了"
                @load="vantList2OnLoad"
              >
                <van-cell>
                  <vant-normal-component
                    id="vant_normal_16"
                    ref="vant_normal_16"
                    class="vant_normal_16"
                  >
                    <vant-flex-component
                      id="vant_flex_5"
                      ref="vant_flex_5"
                      class="vant_flex_5"
                    >
                      <vant-text-component
                        id="vant_text_20"
                        class="vant_text_20"
                        ref="vant_text_20"
                        text="人工费用"
                      />
                      <vant-text-component
                        id="vant_text_21"
                        class="vant_text_21"
                        ref="vant_text_21"
                        text="-¥15,000"
                      />
                    </vant-flex-component>
                    <vant-text-component
                      id="vant_text_22"
                      class="vant_text_22"
                      ref="vant_text_22"
                      text="供应商:建筑劳务公司 | 2024-01-15"
                    />
                  </vant-normal-component>
                  <vant-normal-component
                    id="vant_normal_17"
                    ref="vant_normal_17"
                    class="vant_normal_17"
                  >
                    <vant-flex-component
                      id="vant_flex_6"
                      ref="vant_flex_6"
                      class="vant_flex_6"
                    >
                      <vant-text-component
                        id="vant_text_23"
                        class="vant_text_23"
                        ref="vant_text_23"
                        text="材料采购"
                      />
                      <vant-text-component
                        id="vant_text_24"
                        class="vant_text_24"
                        ref="vant_text_24"
                        text="-¥28,500"
                      />
                    </vant-flex-component>
                    <vant-text-component
                      id="vant_text_25"
                      class="vant_text_25"
                      ref="vant_text_25"
                      text="供应商:建材供应商 | 2024-01-14"
                    />
                  </vant-normal-component>
                  <vant-normal-component
                    id="vant_normal_18"
                    ref="vant_normal_18"
                    class="vant_normal_18"
                  >
                    <vant-flex-component
                      id="vant_flex_7"
                      ref="vant_flex_7"
                      class="vant_flex_7"
                    >
                      <vant-text-component
                        id="vant_text_26"
                        class="vant_text_26"
                        ref="vant_text_26"
                        text="机械租赁"
                      />
                      <vant-text-component
                        id="vant_text_27"
                        class="vant_text_27"
                        ref="vant_text_27"
                        text="-¥8,000"
                      />
                    </vant-flex-component>
                    <vant-text-component
                      id="vant_text_28"
                      class="vant_text_28"
                      ref="vant_text_28"
                      text="供应商:设备租赁公司 | 2024-01-13"
                    />
                  </vant-normal-component>
                  <vant-normal-component
                    id="vant_normal_19"
                    ref="vant_normal_19"
                    class="vant_normal_19"
                  >
                    <vant-flex-component
                      id="vant_flex_8"
                      ref="vant_flex_8"
                      class="vant_flex_8"
                    >
                      <vant-text-component
                        id="vant_text_29"
                        class="vant_text_29"
                        ref="vant_text_29"
                        text="管理费用"
                      />
                      <vant-text-component
                        id="vant_text_30"
                        class="vant_text_30"
                        ref="vant_text_30"
                        text="-¥3,200"
                      />
                    </vant-flex-component>
                    <vant-text-component
                      id="vant_text_31"
                      class="vant_text_31"
                      ref="vant_text_31"
                      text="供应商:办公用品店 | 2024-01-12"
                    />
                  </vant-normal-component>
                  <vant-normal-component
                    id="vant_normal_20"
                    ref="vant_normal_20"
                    class="vant_normal_20"
                  >
                    <vant-flex-component
                      id="vant_flex_9"
                      ref="vant_flex_9"
                      class="vant_flex_9"
                    >
                      <vant-text-component
                        id="vant_text_32"
                        class="vant_text_32"
                        ref="vant_text_32"
                        text="其他费用"
                      />
                      <vant-text-component
                        id="vant_text_33"
                        class="vant_text_33"
                        ref="vant_text_33"
                        text="-¥1,800"
                      />
                    </vant-flex-component>
                    <vant-text-component
                      id="vant_text_34"
                      class="vant_text_34"
                      ref="vant_text_34"
                      text="供应商:综合服务公司 | 2024-01-11"
                    />
                  </vant-normal-component>
                </van-cell>
              </van-list>
            </van-pull-refresh>
          </div>
        </vant-normal-component>
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_21"
        ref="vant_normal_21"
        class="vant_normal_21"
      >
        <vant-button-component
          id="vant_button_1"
          class="vant_button_1"
          ref="vant_button_1"
          size="small"
          buttonText="新增支出记录"
          icon="plus"
        />
      </vant-normal-component>
    </vant-normal-component>
  </div>
</template>
<script>
import mixin from "./CostManagement";
import mixinConfig from "./CostManagementConfig";
import VantCustom2 from "./vantCustomChartComponent/VantCustom2.vue";
import VantCustom1 from "./vantCustomChartComponent/VantCustom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "CostManagement",
  components: {
    VantCustom2,
    VantCustom1,
  },
  data() {
    return {
      modelOption: {
        vantDropdownMenu1GfMqev: "",
        vantDropdownMenu1XiTbNH: "",
      },
      vantList2Refreshing: false,
      vantList2Loading: false,
      vantList2Finished: false,
      vantList2ListData: [],
      vantList2PageNumber: 1,
      vantList2PageSize: 5,
      vantList2TotalPages: 0,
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
      this.vantList2OnRefresh();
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
    vantList2OnLoad() {
      if (this.vantList2Refreshing) {
        this.vantList2Refreshing = false;
      }
      this.vantList2Loading = false;
      this.vantList2Finished = true;
    },
    vantList2OnRefresh() {
      this.vantList2Finished = false;
      this.vantList2Loading = true;
      this.vantList2OnLoad();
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
      width: 100%;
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
    .vant_flex_1 {
      padding: 16px;
      flex-wrap: wrap;
      display: flex;
      gap: 12px;
      width: 100%;
      box-sizing: border-box;
      justify-content: flex-start;
      .vant_normal_3 {
        width: calc(50% - 6px);
        padding: 12px;
        box-sizing: border-box;
        border-radius: 8px;
        background: linear-gradient(to bottom, #f4fef2, #e7feee);
        .vant_text_2 {
          margin: 0px 0px 8px 0px;
          color: #666;
          display: flex;
          font-size: 14px;
          box-sizing: border-box;
          margin-bottom: 8px;
        }
        .vant_text_3 {
          font-size: 18px;
          box-sizing: border-box;
          color: #333;
          font-weight: bold;
          display: flex;
        }
      }
      .vant_normal_4 {
        width: calc(50% - 6px);
        padding: 12px;
        box-sizing: border-box;
        border-radius: 8px;
        background: linear-gradient(to bottom, #f6f6ff, #ededff);
        .vant_text_4 {
          margin: 0px 0px 8px 0px;
          color: #666;
          display: flex;
          font-size: 14px;
          box-sizing: border-box;
          margin-bottom: 8px;
        }
        .vant_text_5 {
          font-size: 18px;
          box-sizing: border-box;
          color: #ff6b6b;
          font-weight: bold;
          display: flex;
        }
      }
      .vant_normal_5 {
        width: calc(50% - 6px);
        padding: 12px;
        box-sizing: border-box;
        border-radius: 8px;
        background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
        .vant_text_6 {
          margin: 0px 0px 8px 0px;
          color: #666;
          display: flex;
          font-size: 14px;
          box-sizing: border-box;
          margin-bottom: 8px;
        }
        .vant_text_7 {
          font-size: 18px;
          box-sizing: border-box;
          color: #51cf66;
          font-weight: bold;
          display: flex;
        }
      }
      .vant_normal_6 {
        width: calc(50% - 6px);
        padding: 12px;
        box-sizing: border-box;
        border-radius: 8px;
        background: linear-gradient(to bottom, #fff5f5, #ffe0e0);
        .vant_text_8 {
          margin: 0px 0px 8px 0px;
          color: #666;
          display: flex;
          font-size: 14px;
          box-sizing: border-box;
          margin-bottom: 8px;
        }
        .vant_text_9 {
          font-size: 18px;
          box-sizing: border-box;
          color: #ff4757;
          font-weight: bold;
          display: flex;
        }
      }
    }
    .vant_normal_7 {
      width: 100%;
      padding: 0 16px 16px;
      box-sizing: border-box;
      .vant_normal_8 {
        padding: 12px;
        margin: 0px 0px 12px 0px;
        border-radius: 8px;
        background: #fff;
        width: 100%;
        box-sizing: border-box;
        margin-bottom: 12px;
        .vant_text_10 {
          margin: 0px 0px 12px 0px;
          color: #333;
          display: flex;
          box-sizing: border-box;
          font-size: 16px;
          margin-bottom: 12px;
          font-weight: bold;
        }
        .vant_custom_1 {
          width: 100%;
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
          height: 200px;
        }
      }
      .vant_normal_9 {
        width: 100%;
        padding: 12px;
        box-sizing: border-box;
        border-radius: 8px;
        background: #fff;
        .vant_text_11 {
          margin: 0px 0px 12px 0px;
          color: #333;
          display: flex;
          box-sizing: border-box;
          font-size: 16px;
          margin-bottom: 12px;
          font-weight: bold;
        }
        .vant_custom_2 {
          width: 100%;
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
          height: 200px;
        }
      }
    }
    .vant_normal_10 {
      width: 100%;
      padding: 0 16px 16px;
      box-sizing: border-box;
      .vant_dropdown_menu_1 {
        margin: 0px 0px 12px 0px;
        border-radius: 8px;
        background: #fff;
        box-sizing: border-box;
        margin-bottom: 12px;
        position: relative;
      }
      .vant_normal_11 {
        padding: 12px;
        margin: 0px 0px 12px 0px;
        border-radius: 8px;
        background: #fff;
        width: 100%;
        box-sizing: border-box;
        margin-bottom: 12px;
        .vant_text_12 {
          margin: 0px 0px 12px 0px;
          color: #333;
          display: flex;
          box-sizing: border-box;
          font-size: 16px;
          margin-bottom: 12px;
          font-weight: bold;
        }
        .vant_list_1 {
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
          .vant_flex_2 {
            padding: 8px 0;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            border-bottom: 1px solid #f0f0f0;
            justify-content: flex-start;
            .vant_image_1 {
              margin-right: 12px;
              width: 40px;
              margin: 0px 12px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .vant_normal_12 {
              flex: 1;
              box-sizing: border-box;
              .vant_text_13 {
                margin: 0px 0px 4px 0px;
                color: #333;
                display: flex;
                font-size: 14px;
                box-sizing: border-box;
                margin-bottom: 4px;
              }
              .vant_text_14 {
                font-size: 12px;
                box-sizing: border-box;
                color: #999;
                display: flex;
              }
            }
            .vant_tag_1 {
              box-sizing: border-box;
              display: inline-flex;
            }
          }
          .vant_flex_3 {
            padding: 8px 0;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            border-bottom: 1px solid #f0f0f0;
            justify-content: flex-start;
            .vant_image_2 {
              margin-right: 12px;
              width: 40px;
              margin: 0px 12px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .vant_normal_13 {
              flex: 1;
              box-sizing: border-box;
              .vant_text_15 {
                margin: 0px 0px 4px 0px;
                color: #333;
                display: flex;
                font-size: 14px;
                box-sizing: border-box;
                margin-bottom: 4px;
              }
              .vant_text_16 {
                font-size: 12px;
                box-sizing: border-box;
                color: #999;
                display: flex;
              }
            }
            .vant_tag_2 {
              box-sizing: border-box;
              display: inline-flex;
            }
          }
          .vant_flex_4 {
            padding: 8px 0;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            justify-content: flex-start;
            .vant_image_3 {
              margin-right: 12px;
              width: 40px;
              margin: 0px 12px 0px 0px;
              box-sizing: border-box;
              height: 40px;
            }
            .vant_normal_14 {
              flex: 1;
              box-sizing: border-box;
              .vant_text_17 {
                margin: 0px 0px 4px 0px;
                color: #333;
                display: flex;
                font-size: 14px;
                box-sizing: border-box;
                margin-bottom: 4px;
              }
              .vant_text_18 {
                font-size: 12px;
                box-sizing: border-box;
                color: #999;
                display: flex;
              }
            }
            .vant_tag_3 {
              box-sizing: border-box;
              display: inline-flex;
            }
          }
        }
      }
      .vant_normal_15 {
        width: 100%;
        padding: 12px;
        box-sizing: border-box;
        border-radius: 8px;
        background: #fff;
        .vant_text_19 {
          margin: 0px 0px 12px 0px;
          color: #333;
          display: flex;
          box-sizing: border-box;
          font-size: 16px;
          margin-bottom: 12px;
          font-weight: bold;
        }
        .vant_list_2 {
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
          .vant_normal_16 {
            padding: 12px 0;
            box-sizing: border-box;
            border-bottom: 1px solid #f0f0f0;
            .vant_flex_5 {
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
                color: #333;
                font-weight: bold;
                display: flex;
              }
              .vant_text_21 {
                font-size: 14px;
                box-sizing: border-box;
                color: #ff4757;
                display: flex;
              }
            }
            .vant_text_22 {
              font-size: 12px;
              box-sizing: border-box;
              color: #999;
              display: flex;
            }
          }
          .vant_normal_17 {
            padding: 12px 0;
            box-sizing: border-box;
            border-bottom: 1px solid #f0f0f0;
            .vant_flex_6 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: space-between;
              .vant_text_23 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333;
                font-weight: bold;
                display: flex;
              }
              .vant_text_24 {
                font-size: 14px;
                box-sizing: border-box;
                color: #ff4757;
                display: flex;
              }
            }
            .vant_text_25 {
              font-size: 12px;
              box-sizing: border-box;
              color: #999;
              display: flex;
            }
          }
          .vant_normal_18 {
            padding: 12px 0;
            box-sizing: border-box;
            border-bottom: 1px solid #f0f0f0;
            .vant_flex_7 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: space-between;
              .vant_text_26 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333;
                font-weight: bold;
                display: flex;
              }
              .vant_text_27 {
                font-size: 14px;
                box-sizing: border-box;
                color: #ff4757;
                display: flex;
              }
            }
            .vant_text_28 {
              font-size: 12px;
              box-sizing: border-box;
              color: #999;
              display: flex;
            }
          }
          .vant_normal_19 {
            padding: 12px 0;
            box-sizing: border-box;
            border-bottom: 1px solid #f0f0f0;
            .vant_flex_8 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: space-between;
              .vant_text_29 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333;
                font-weight: bold;
                display: flex;
              }
              .vant_text_30 {
                font-size: 14px;
                box-sizing: border-box;
                color: #ff4757;
                display: flex;
              }
            }
            .vant_text_31 {
              font-size: 12px;
              box-sizing: border-box;
              color: #999;
              display: flex;
            }
          }
          .vant_normal_20 {
            padding: 12px 0;
            box-sizing: border-box;
            .vant_flex_9 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: space-between;
              .vant_text_32 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333;
                font-weight: bold;
                display: flex;
              }
              .vant_text_33 {
                font-size: 14px;
                box-sizing: border-box;
                color: #ff4757;
                display: flex;
              }
            }
            .vant_text_34 {
              font-size: 12px;
              box-sizing: border-box;
              color: #999;
              display: flex;
            }
          }
        }
      }
    }
    .vant_normal_21 {
      width: 100%;
      padding: 16px;
      box-sizing: border-box;
      background: #fff;
      .vant_button_1 {
        box-sizing: border-box;
        position: relative;
      }
    }
  }
}
</style>
