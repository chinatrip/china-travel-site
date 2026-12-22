---
title: 在中国内地能用 Uber 叫车吗？
description: Uber 的城市目录列有香港，未列中国内地。到上海或北京时可用滴滴或正规出租车，开国际漫游也不会改变当地叫车服务范围。下机先取行李，再对照航站楼、楼层和网约车上车区下单。上车前认准车牌，分清司机可能询问的手机号后四位与不能透露的银行验证码。
date: "2026-12-22"
last_verified: "2026-12-22"
verified_against:
  - 'https://www.uber.com/gb/en/r/cities/'
  - 'https://english.shanghai.gov.cn/en-Individuals-MobileandInternet-Popularapps/20260826/4e46975d38f148cb9cf830021d349c46.html'
  - 'https://www.uber.com/global/en/r/weixin-mini-program/'
  - 'https://www.mofcom.gov.cn/ztxx/art/2026/art_90fd4865144d4ddab192742bf386bbd1.html'
related:
  - wiki/entities/didi.md
  - wiki/concepts/google-maps-in-china.md
  - wiki/concepts/mobile-payment.md
category: guide
volatility: high
review:
  status: audited
  page_audit: "2026-12-22"
  citation_check: "2026-12-22"
faqs:
  - q: 能在上海或北京叫 Uber 吗？
    a: 上海和北京都可以从支付宝或微信打开滴滴。Uber 的目录没有列出中国内地叫车城市。
    sources:
      - 'https://www.uber.com/gb/en/r/cities/'
      - 'https://english.shanghai.gov.cn/en-Individuals-MobileandInternet-Popularapps/20260826/4e46975d38f148cb9cf830021d349c46.html'
    fact_number: 1
    checked_at: "2026-12-22"
  - q: Uber 微信小程序能在中国内地叫车吗？
    a: Uber 介绍的是香港和日本的服务。在中国内地可以在微信里使用滴滴小程序。
    sources:
      - 'https://www.uber.com/global/en/r/weixin-mini-program/'
      - 'https://english.shanghai.gov.cn/en-Individuals-MobileandInternet-Popularapps/20260826/4e46975d38f148cb9cf830021d349c46.html'
    fact_number: 2
    checked_at: "2026-12-22"
  - q: 坐滴滴上车前要核对什么？
    a: 先看自己所在的航站楼、楼层和分区是否与上车点一致，再确认来车车牌和订单完全相同。
    sources:
      - 'https://english.shanghai.gov.cn/en-Individuals-MobileandInternet-Popularapps/20260826/4e46975d38f148cb9cf830021d349c46.html'
      - 'https://www.mofcom.gov.cn/ztxx/art/2026/art_90fd4865144d4ddab192742bf386bbd1.html'
    fact_number: 3
    checked_at: "2026-12-22"
  - q: 滴滴司机可能会问哪几个数字？
    a: 可能需要报下单手机号的后四位来确认乘客身份。登录和银行验证码都不能给司机。
    sources:
      - 'https://english.shanghai.gov.cn/en-Individuals-MobileandInternet-Popularapps/20260826/4e46975d38f148cb9cf830021d349c46.html'
    fact_number: 4
    checked_at: "2026-12-22"
lang: zh-CN
source_en: guides/uber-in-china
source_hash: d540670ab761ed88432a80882d90a66c1e12b88f763efa789258aa834c43dd94
source_last_verified: "2026-12-22"
---

# 在中国内地能用 Uber 叫车吗？

在中国内地叫车，打开[[wiki/entities/alipay.md|支付宝]]或[[wiki/entities/wechat.md|微信]]搜[[wiki/entities/didi.md|滴滴出行（DiDi）]]，用小程序的英文界面就能下单，不必另装中文版打车软件。付款选项里有已绑定且支持的境外卡时，可以直接用这张卡付款。[Uber 官方城市目录](https://www.uber.com/gb/en/r/cities/)列有香港，没有中国内地城市。

## 出发前先把哪几步走通？

按[[wiki/concepts/mobile-payment.md|移动支付指南]]绑好卡。别等两手都提着行李才第一次打开滴滴。微信里也可从“服务”进入打车页面。若显示中文，可找“我的 → 设置 → 通用 → 语言 → English”，再确认。可对照[上海市政府图文指引](https://english.shanghai.gov.cn/en-Individuals-MobileandInternet-Popularapps/20260826/4e46975d38f148cb9cf830021d349c46.html)操作。

即使在香港用过 Uber，换一张手机卡也不会让这项服务延伸到内地。Uber 的[微信小程序](https://www.uber.com/global/en/r/weixin-mini-program/)面向前往香港或日本的中国内地用户。在上海或北京接机，直接从滴滴开始。

## 到了机场，在哪儿叫车？

1. 取完行李，沿“网约车”指示牌走。把眼前的航站楼、楼层、分区与地图上的上车点逐个对上。
2. 粘贴[[wiki/concepts/google-maps-in-china.md|酒店中文地址]]，用订单核对分店和所在区。看清预估车费与付款方式后再叫车。
3. 在应用里把分区号发给司机，消息可翻译。上车前核对完整车牌。司机可能询问叫车手机号后四位，别把银行或登录验证码告诉对方。

## 到了目的地，还要再付一次吗？

用钱包叫车，车费通常在行程结束时从该钱包扣除。先看订单状态，别重复交钱。扣款失败时按[[wiki/concepts/payment-failures.md|付款排查步骤]]处理。若一开始就没叫到车，走到正规出租车候车点，给司机看保存的地址。
