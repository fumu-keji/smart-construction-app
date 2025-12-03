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
          text="安全管理"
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
              text=""
            />
            <vant-text-component
              id="vant_text_3"
              class="vant_text_3"
              ref="vant_text_3"
              text="中等"
            />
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
              text=""
            />
            <vant-text-component
              id="vant_text_5"
              class="vant_text_5"
              ref="vant_text_5"
              text="12"
            />
          </vant-normal-component>
        </vant-flex-component>
        <vant-flex-component
          id="vant_flex_2"
          ref="vant_flex_2"
          class="vant_flex_2"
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
              text=""
            />
            <vant-text-component
              id="vant_text_7"
              class="vant_text_7"
              ref="vant_text_7"
              text="8"
            />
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
              text=""
            />
            <vant-text-component
              id="vant_text_9"
              class="vant_text_9"
              ref="vant_text_9"
              text="156"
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
            text="安全风险等级分布"
          />
          <vant-custom-1 class="vant_custom_1" />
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
            id="vant_text_11"
            class="vant_text_11"
            ref="vant_text_11"
            text="安全隐患列表"
          />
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
              :optionItem="dropdownItemOptionOvqMnr"
              v-model="modelOption.vantDropdownMenu1OvqMnr"
              modelTitle="隐患状态"
            />
            <vant-dropdown-item-component
              :optionItem="dropdownItemOptionTgewNq"
              v-model="modelOption.vantDropdownMenu1TgewNq"
              modelTitle="风险等级"
            />
          </van-dropdown-menu>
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
                      id="vant_flex_3"
                      ref="vant_flex_3"
                      class="vant_flex_3"
                    >
                      <vant-text-component
                        id="vant_text_12"
                        class="vant_text_12"
                        ref="vant_text_12"
                        text="高空作业防护缺失"
                      />
                      <vant-tag-component
                        id="vant_tag_1"
                        class="vant_tag_1"
                        ref="vant_tag_1"
                        type="danger"
                        tagName="高风险"
                      />
                    </vant-flex-component>
                    <vant-text-component
                      id="vant_text_13"
                      class="vant_text_13"
                      ref="vant_text_13"
                      text="发现位置：A栋3层东侧外墙施工区域，安全防护网破损严重"
                      :isMultLine="true"
                      :lineClamp="2"
                    />
                    <vant-flex-component
                      id="vant_flex_4"
                      ref="vant_flex_4"
                      class="vant_flex_4"
                    >
                      <vant-text-component
                        id="vant_text_14"
                        class="vant_text_14"
                        ref="vant_text_14"
                        text="2024-01-15 14:30"
                      />
                      <vant-tag-component
                        id="vant_tag_2"
                        class="vant_tag_2"
                        ref="vant_tag_2"
                        type="warning"
                        tagName="待整改"
                      />
                    </vant-flex-component>
                  </vant-normal-component>
                  <vant-normal-component
                    id="vant_normal_13"
                    ref="vant_normal_13"
                    class="vant_normal_13"
                  >
                    <vant-flex-component
                      id="vant_flex_5"
                      ref="vant_flex_5"
                      class="vant_flex_5"
                    >
                      <vant-text-component
                        id="vant_text_15"
                        class="vant_text_15"
                        ref="vant_text_15"
                        text="临时用电线路不规范"
                      />
                      <vant-tag-component
                        id="vant_tag_3"
                        class="vant_tag_3"
                        ref="vant_tag_3"
                        type="warning"
                        tagName="中风险"
                      />
                    </vant-flex-component>
                    <vant-text-component
                      id="vant_text_16"
                      class="vant_text_16"
                      ref="vant_text_16"
                      text="发现位置：B栋地下室照明线路，存在私拉乱接现象"
                      :isMultLine="true"
                      :lineClamp="2"
                    />
                    <vant-flex-component
                      id="vant_flex_6"
                      ref="vant_flex_6"
                      class="vant_flex_6"
                    >
                      <vant-text-component
                        id="vant_text_17"
                        class="vant_text_17"
                        ref="vant_text_17"
                        text="2024-01-15 10:20"
                      />
                      <vant-tag-component
                        id="vant_tag_4"
                        class="vant_tag_4"
                        ref="vant_tag_4"
                        type="success"
                        tagName="已整改"
                      />
                    </vant-flex-component>
                  </vant-normal-component>
                  <vant-normal-component
                    id="vant_normal_14"
                    ref="vant_normal_14"
                    class="vant_normal_14"
                  >
                    <vant-flex-component
                      id="vant_flex_7"
                      ref="vant_flex_7"
                      class="vant_flex_7"
                    >
                      <vant-text-component
                        id="vant_text_18"
                        class="vant_text_18"
                        ref="vant_text_18"
                        text="消防器材配置不足"
                      />
                      <vant-tag-component
                        id="vant_tag_5"
                        class="vant_tag_5"
                        ref="vant_tag_5"
                        type="warning"
                        tagName="中风险"
                      />
                    </vant-flex-component>
                    <vant-text-component
                      id="vant_text_19"
                      class="vant_text_19"
                      ref="vant_text_19"
                      text="发现位置：C栋2层办公区，灭火器数量不达标"
                      :isMultLine="true"
                      :lineClamp="2"
                    />
                    <vant-flex-component
                      id="vant_flex_8"
                      ref="vant_flex_8"
                      class="vant_flex_8"
                    >
                      <vant-text-component
                        id="vant_text_20"
                        class="vant_text_20"
                        ref="vant_text_20"
                        text="2024-01-14 16:45"
                      />
                      <vant-tag-component
                        id="vant_tag_6"
                        class="vant_tag_6"
                        ref="vant_tag_6"
                        tagName="整改中"
                      />
                    </vant-flex-component>
                  </vant-normal-component>
                  <vant-normal-component
                    id="vant_normal_15"
                    ref="vant_normal_15"
                    class="vant_normal_15"
                  >
                    <vant-flex-component
                      id="vant_flex_9"
                      ref="vant_flex_9"
                      class="vant_flex_9"
                    >
                      <vant-text-component
                        id="vant_text_21"
                        class="vant_text_21"
                        ref="vant_text_21"
                        text="材料堆放混乱"
                      />
                      <vant-tag-component
                        id="vant_tag_7"
                        class="vant_tag_7"
                        ref="vant_tag_7"
                        type="success"
                        tagName="低风险"
                      />
                    </vant-flex-component>
                    <vant-text-component
                      id="vant_text_22"
                      class="vant_text_22"
                      ref="vant_text_22"
                      text="发现位置：D栋北侧材料区，建材堆放不规范"
                      :isMultLine="true"
                      :lineClamp="2"
                    />
                    <vant-flex-component
                      id="vant_flex_10"
                      ref="vant_flex_10"
                      class="vant_flex_10"
                    >
                      <vant-text-component
                        id="vant_text_23"
                        class="vant_text_23"
                        ref="vant_text_23"
                        text="2024-01-14 09:15"
                      />
                      <vant-tag-component
                        id="vant_tag_8"
                        class="vant_tag_8"
                        ref="vant_tag_8"
                        type="success"
                        tagName="已整改"
                      />
                    </vant-flex-component>
                  </vant-normal-component>
                  <vant-normal-component
                    id="vant_normal_16"
                    ref="vant_normal_16"
                    class="vant_normal_16"
                  >
                    <vant-flex-component
                      id="vant_flex_11"
                      ref="vant_flex_11"
                      class="vant_flex_11"
                    >
                      <vant-text-component
                        id="vant_text_24"
                        class="vant_text_24"
                        ref="vant_text_24"
                        text="安全警示标识缺失"
                      />
                      <vant-tag-component
                        id="vant_tag_9"
                        class="vant_tag_9"
                        ref="vant_tag_9"
                        type="warning"
                        tagName="中风险"
                      />
                    </vant-flex-component>
                    <vant-text-component
                      id="vant_text_25"
                      class="vant_text_25"
                      ref="vant_text_25"
                      text="发现位置：施工现场入口处，缺少安全警示标识牌"
                      :isMultLine="true"
                      :lineClamp="2"
                    />
                    <vant-flex-component
                      id="vant_flex_12"
                      ref="vant_flex_12"
                      class="vant_flex_12"
                    >
                      <vant-text-component
                        id="vant_text_26"
                        class="vant_text_26"
                        ref="vant_text_26"
                        text="2024-01-13 15:30"
                      />
                      <vant-tag-component
                        id="vant_tag_10"
                        class="vant_tag_10"
                        ref="vant_tag_10"
                        tagName="整改中"
                      />
                    </vant-flex-component>
                  </vant-normal-component>
                </van-cell>
              </van-list>
            </van-pull-refresh>
          </div>
        </vant-normal-component>
      </vant-normal-component>
      <vant-normal-component
        id="vant_normal_17"
        ref="vant_normal_17"
        class="vant_normal_17"
      >
        <vant-flex-component
          id="vant_flex_13"
          ref="vant_flex_13"
          class="vant_flex_13"
        >
          <vant-button-component
            id="vant_button_1"
            class="vant_button_1"
            ref="vant_button_1"
            size="small"
            buttonText="新增隐患"
            icon="plus"
          />
          <vant-button-component
            id="vant_button_2"
            class="vant_button_2"
            ref="vant_button_2"
            size="small"
            type="success"
            buttonText="发起培训"
            icon="calendar-o"
          />
        </vant-flex-component>
      </vant-normal-component>
    </vant-normal-component>
  </div>
</template>
<script>
import mixin from "./SafetyManagement";
import mixinConfig from "./SafetyManagementConfig";
import VantCustom1 from "./vantCustomChartComponent/VantCustom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "SafetyManagement",
  components: {
    VantCustom1,
  },
  data() {
    return {
      modelOption: {
        vantDropdownMenu1TgewNq: "",
        vantDropdownMenu1OvqMnr: "",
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
          .vant_text_3 {
            font-size: 20px;
            box-sizing: border-box;
            color: #333;
            font-weight: bold;
            display: flex;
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
          .vant_text_5 {
            font-size: 20px;
            box-sizing: border-box;
            color: #333;
            font-weight: bold;
            display: flex;
          }
        }
      }
      .vant_flex_2 {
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
          .vant_text_7 {
            font-size: 20px;
            box-sizing: border-box;
            color: #333;
            font-weight: bold;
            display: flex;
          }
        }
        .vant_normal_7 {
          padding: 16px;
          box-sizing: border-box;
          border-radius: 12px;
          flex: 1;
          background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
          .vant_text_8 {
            margin: 0px 0px 8px 0px;
            color: #666;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .vant_text_9 {
            font-size: 20px;
            box-sizing: border-box;
            color: #333;
            font-weight: bold;
            display: flex;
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
          display: flex;
          box-sizing: border-box;
          font-size: 16px;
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
      .vant_normal_11 {
        padding: 16px;
        box-sizing: border-box;
        border-radius: 12px;
        background: #fff;
        .vant_text_11 {
          margin: 0px 0px 16px 0px;
          color: #333;
          display: flex;
          box-sizing: border-box;
          font-size: 16px;
          margin-bottom: 16px;
          font-weight: bold;
        }
        .vant_dropdown_menu_1 {
          margin: 0px 0px 16px 0px;
          box-sizing: border-box;
          margin-bottom: 16px;
          position: relative;
        }
        .vant_list_1 {
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
          .vant_normal_12 {
            padding: 12px;
            margin: 0px 0px 8px 0px;
            border-radius: 8px;
            background: #f8f9fa;
            box-sizing: border-box;
            margin-bottom: 8px;
            .vant_flex_3 {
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
                color: #333;
                font-weight: bold;
                display: flex;
              }
              .vant_tag_1 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .vant_text_13 {
              margin: 0px 0px 8px 0px;
              color: #666;
              display: flex;
              font-size: 12px;
              box-sizing: border-box;
              margin-bottom: 8px;
            }
            .vant_flex_4 {
              box-sizing: border-box;
              align-items: center;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .vant_text_14 {
                font-size: 12px;
                box-sizing: border-box;
                color: #999;
                display: flex;
              }
              .vant_tag_2 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
          }
          .vant_normal_13 {
            padding: 12px;
            margin: 0px 0px 8px 0px;
            border-radius: 8px;
            background: #f8f9fa;
            box-sizing: border-box;
            margin-bottom: 8px;
            .vant_flex_5 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: space-between;
              .vant_text_15 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333;
                font-weight: bold;
                display: flex;
              }
              .vant_tag_3 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .vant_text_16 {
              margin: 0px 0px 8px 0px;
              color: #666;
              display: flex;
              font-size: 12px;
              box-sizing: border-box;
              margin-bottom: 8px;
            }
            .vant_flex_6 {
              box-sizing: border-box;
              align-items: center;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .vant_text_17 {
                font-size: 12px;
                box-sizing: border-box;
                color: #999;
                display: flex;
              }
              .vant_tag_4 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
          }
          .vant_normal_14 {
            padding: 12px;
            margin: 0px 0px 8px 0px;
            border-radius: 8px;
            background: #f8f9fa;
            box-sizing: border-box;
            margin-bottom: 8px;
            .vant_flex_7 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: space-between;
              .vant_text_18 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333;
                font-weight: bold;
                display: flex;
              }
              .vant_tag_5 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .vant_text_19 {
              margin: 0px 0px 8px 0px;
              color: #666;
              display: flex;
              font-size: 12px;
              box-sizing: border-box;
              margin-bottom: 8px;
            }
            .vant_flex_8 {
              box-sizing: border-box;
              align-items: center;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .vant_text_20 {
                font-size: 12px;
                box-sizing: border-box;
                color: #999;
                display: flex;
              }
              .vant_tag_6 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
          }
          .vant_normal_15 {
            padding: 12px;
            margin: 0px 0px 8px 0px;
            border-radius: 8px;
            background: #f8f9fa;
            box-sizing: border-box;
            margin-bottom: 8px;
            .vant_flex_9 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: space-between;
              .vant_text_21 {
                font-size: 14px;
                box-sizing: border-box;
                color: #333;
                font-weight: bold;
                display: flex;
              }
              .vant_tag_7 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .vant_text_22 {
              margin: 0px 0px 8px 0px;
              color: #666;
              display: flex;
              font-size: 12px;
              box-sizing: border-box;
              margin-bottom: 8px;
            }
            .vant_flex_10 {
              box-sizing: border-box;
              align-items: center;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .vant_text_23 {
                font-size: 12px;
                box-sizing: border-box;
                color: #999;
                display: flex;
              }
              .vant_tag_8 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
          }
          .vant_normal_16 {
            padding: 12px;
            box-sizing: border-box;
            border-radius: 8px;
            background: #f8f9fa;
            .vant_flex_11 {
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
                color: #333;
                font-weight: bold;
                display: flex;
              }
              .vant_tag_9 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .vant_text_25 {
              margin: 0px 0px 8px 0px;
              color: #666;
              display: flex;
              font-size: 12px;
              box-sizing: border-box;
              margin-bottom: 8px;
            }
            .vant_flex_12 {
              box-sizing: border-box;
              align-items: center;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .vant_text_26 {
                font-size: 12px;
                box-sizing: border-box;
                color: #999;
                display: flex;
              }
              .vant_tag_10 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
          }
        }
      }
    }
    .vant_normal_17 {
      padding: 16px;
      box-sizing: border-box;
      .vant_flex_13 {
        box-sizing: border-box;
        flex-wrap: nowrap;
        justify-content: flex-start;
        display: flex;
        gap: 12px;
        .vant_button_1 {
          box-sizing: border-box;
          position: relative;
          flex: 1;
        }
        .vant_button_2 {
          box-sizing: border-box;
          position: relative;
          flex: 1;
        }
      }
    }
  }
}
</style>
