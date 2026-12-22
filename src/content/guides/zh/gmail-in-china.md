---
title: 在中国内地能用 Gmail 和 Google 服务吗？
description: 在中国内地使用本地网络时，通常无法访问 Gmail 和 Google 云端硬盘。出发前把机票、住宿确认单和保险电话存到设备，开飞行模式测试附件能否打开。两步验证备用码可帮你完成登录验证，却不能恢复网络连接。另约一种能收到临时航班变动的联系方式。
date: "2026-12-22"
last_verified: "2026-12-22"
verified_against:
  - 'https://cfp.shanghaitech.edu.cn/meetings/kagra2026/tips.html'
  - 'https://www.nederlandwereldwijd.nl/reisadvies/china'
  - 'https://www.airalo.com/blog/best-esim-for-china'
  - 'https://support.google.com/accounts/answer/1187538?hl=en'
  - 'https://apps.apple.com/us/app/wechat/id414478124'
  - 'https://myaccount.google.com/two-step-verification/backup-codes'
related:
  - wiki/concepts/internet-connectivity.md
  - wiki/concepts/whatsapp-in-china.md
  - wiki/concepts/google-maps-in-china.md
category: guide
volatility: high
review:
  status: audited
  page_audit: "2026-12-22"
  citation_check: "2026-12-22"
faqs:
  - q: 在中国内地能依靠酒店无线网络收 Gmail 邮件吗？
    a: 建议先把订单下载好。中国内地酒店的本地网络通常打不开 Gmail。
    sources:
      - 'https://cfp.shanghaitech.edu.cn/meetings/kagra2026/tips.html'
      - 'https://www.nederlandwereldwijd.nl/reisadvies/china'
      - 'https://www.airalo.com/blog/best-esim-for-china'
    fact_number: 1
    checked_at: "2026-12-22"
  - q: 行程单只存 Google 云端硬盘链接够吗？
    a: 把链接里的文件另存到手机。出门前用飞行模式试一遍，确认能从文件管理器直接打开。
    sources:
      - 'https://cfp.shanghaitech.edu.cn/meetings/kagra2026/tips.html'
    fact_number: 2
    checked_at: "2026-12-22"
  - q: Google 备用验证码能帮我登录吗？
    a: 开通两步验证后，可以用备用码完成第二步。要登录 Google，网络本身也得能连通。
    sources:
      - 'https://support.google.com/accounts/answer/1187538?hl=en'
    fact_number: 3
    checked_at: "2026-12-22"
  - q: 切换漫游能保证 Gmail 可用吗？
    a: 要看具体套餐。可以关闭本地 Wi-Fi，切回已开通的漫游数据，再刷新收件箱。
    sources:
      - 'https://www.airalo.com/blog/best-esim-for-china'
      - 'https://cfp.shanghaitech.edu.cn/meetings/kagra2026/tips.html'
    fact_number: 4
    checked_at: "2026-12-22"
lang: zh-CN
source_en: guides/gmail-in-china
source_hash: e7863e99e673ab78a5acb6a9dfff29851719ced4d8c886743667bd5bd6f986a3
source_last_verified: "2026-12-22"
---

# 在中国内地能用 Gmail 和 Google 服务吗？

在中国内地，酒店或机场 Wi-Fi、本地手机卡通常无法访问 Gmail、云端硬盘等 Google 服务。**起飞前先把票据下载到手机。** 现在能看到邮件，不代表到了柜台还能打开附件。

## 断网时，哪些东西还能打开？

1. 把机票文件、酒店确认单、保险电话和酒店的[[wiki/concepts/google-maps-in-china.md|中文地址]]存到手机文件夹。收到的是云端硬盘分享链接时，把链接里的文件也下载下来。
2. 关掉 Gmail，打开飞行模式。从文件管理器逐个点开文件，放大看清预订编号。如果还提示登录，说明这份资料仍依赖网络。
3. 在航空公司自己的应用里找到预订记录。动身去机场前用它查看变动，旧截图可能已过时。

## 平时的登录验证方式用不了怎么办？

已启用两步验证时，出发前打开 [Google 账户的备用验证码页面](https://myaccount.google.com/two-step-verification/backup-codes)，登录后生成一组，妥善保存在手机以外的地方。界面不同时参照 [Google 官方说明](https://support.google.com/accounts/answer/1187538?hl=en)。工作账户先向管理员询问允许使用的验证方式。

备用码能替代登录时的第二步验证，但不能恢复网络。即使有人正在帮你处理订单，也不要把验证码告诉对方。

## 到了机场，收件箱怎么不刷新了？

手机可能自动连上了本地 Wi-Fi。本国运营商国际漫游或经境外转接的旅行 eSIM 往往能恢复访问。购买前先看[[wiki/concepts/vpn-or-esim.md|VPN 与 eSIM 对比]]，再核对[[wiki/concepts/internet-connectivity.md|移动数据设置与资费]]。

关掉 Wi-Fi，选中原本打算用的漫游数据线路，再刷新 Gmail。仍收不到时，直接在航司应用中调出订单，或请酒店改用[[wiki/entities/wechat.md|微信]]发来变动信息。
