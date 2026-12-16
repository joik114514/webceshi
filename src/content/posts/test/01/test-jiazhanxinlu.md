---
title: "搭建博客的一些记录"
published: 2026-12-16
publishedAt: 2026-12-16T22:41:16+08:00
description: '还有过程'
image: 'img02.jpeg'
tags: [搭建记录]
category: '随笔'
draft: false  #false or true
lang: 'cn_Zh'
---
## 搭建思路（简述）

本网站是根据GitHub上的一个开源项目 "https://github.com/LyraVoid/Shirone" 搭建而来,在搭建过程中选择了项目中的单文件方式挂载，首先将文件部署到GitHub仓库，通过cloud flare的pages服务进行挂载（谁不想白嫖赛博大善人的免费防护）并通过挂载钩子实现文件上传GitHub进行自动部署。

### 搭建过程
搭建的过程并不难，看着配置文档搞就行，对于第一次部署的，建议还是问ai进行部署搭建，毕竟git命令行上传github对于新手来说还是有点麻烦的，且部署过程中可能会遇到各种问题（比如环境配置），ai可以帮你解决。但熟悉后你就会觉得使用git命令行上传github真香（方便）。关于部署到github的教程这就不赘述了，网络上一抓一大把，觉得麻烦的话也可以灵活运用ai来部署（赞美大ai）
    
主要详细讲一下部署钩子，也就是部署到GitHub仓库后自动同步到cloud flare中，实现不消耗构建额度进行部署。
首先将代码推送至你创建的GitHub仓库，然后进入仓库的设置页面，找到Webhooks选项，点击Add webhook，在Payload URL中填入你的网站地址，然后点击Add webhook，这样你的网站就会在每次推送代码时自动同步到cloud flare中，实现不消耗构建额度进行部署。（只消耗初次部署额度，大约几百秒）

![img01.png](./img01.png)
↑如图所示，在此部署钩子

#### git常用代码（我是懒狗）
   
    git clone <仓库地址>
    git add -A
    git commit -m "提交信息"
    git push origin master //or main（最好是main分支）

最后附上这个项目的配置文档地址：https://docs.shirone.mysqil.com/