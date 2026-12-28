---
title: "网站更新"
published: 2026-12-27
publishedAt: 2026-12-27T23:27:00+08:00
description: '顺便记录一下第一次使用git bash更新项目'
image: ''
tags: [折腾记录]
category: '随笔'
draft: false  #true #
lang: 'cn_zh'
---
# 前言

自从搭建博客完就没有更新过文章，今天借着升级网站的机会，更新一下文章，顺便记录一下第一次使用git bash更新项目。

# 正文

## 1. 拉取项目

打开git cd到项目中，查看一下项目是否指向源仓库
    
    cd /地址/
    git status //查看项目的状态
    git remote -v //查看远程仓库的地址
    git branch //查看分支

因为我没有配置原仓库地址，所以还需要再次配一下原仓库地址

    git remote add origin https://项目地址.com

顺便确认一下分支是main还是master

    git ls--remote --symref origin HEAD
    输出：ref: refs/heads/main or master HEAD
    git fetch upstream //拉取远程仓库

查看一下差异

    git log --oneline --graph --HEAD..upstream/main
    git log --oneline upstream/main..HEAD //查看本地仓库和远程仓库的差异


如果无差异，直接合并即可

    git pull upstream main

当然，合并后之前写的文章就没辣，所以要保留一些本地文件

## 2. 保留本地文件

在合并完、构建完上传之后，我发现网站变成初始化设置了（其实我没犯这个蠢），这时我才意识到原来是本地文件被覆盖了；假如你没有备份一份副本，那就更难受了。所以说我们要备份本地文件，或者在合并阶段决定要保留那些文件。

我选择保留文件

### 保留文件（实操）
首先打个标签，方便回退
    
    git branch backup-local HEAD //打标签

列出冲突文件（视项目而定）

    git diff --name-only --diff-filter=U

保留本地文件（选择冲突的文件）

    git checkout --ours -- 文件名 //保留本地的文件
    git checkout --theirs -- 文件名 //保留远程的文件

标记冲突已解决

    git add .

最后查看一下有没有遗漏的冲突

    git status

最后完成合并提交

    git commit -m ""

合并后，本地文件就保留下来了

最后检测一下之前写的文章是否还在

    pnpm install //对齐本地依赖文件
    pnpm dev //启动本地构建看一下

ps.如果想回退

    git reset --hard backup-local

## 3.遇到的一些问题
### cloudflare build失败
找不到截图了，大致意思是缺少一个包依赖

    [vite]: Rolldown failed to resolve import "music-metadata"
     from "/opt/buildhome/repo/src/utils/music/local-metadata.ts".[vite]: Rolldown failed to resolve import "music-metadata"
    from "/opt/buildhome/repo/src/utils/music/local-metadata.ts".

扔给ai分析，ai检测到构建日志中也缺少这个依赖包
    
    Lockfile is up to date, resolution step is skipped

我们需要重新安装一下

首先确认一下

    git status
    git log --oneline -1                       # Cloudflare 构建的是 53010ab 这个 test03
    cat src/utils/music/local-metadata.ts      # 确认里面 import 了 music-metadata
    grep -n "music-metadata" package.json      # 没输出 = 确实缺
    git show upstream/main:package.json | grep -n "music-metadata"   # 上游里应该有，记下版本
    （明显的🐟八股

确认是缺少这个组件后，有两种方法

0.备份（可以不做）

    cp package.json package.json.local.bak

1.整体对齐package.jsno
    
    # 看看现在的 package.json 相对上游差在哪
    git diff HEAD upstream/main -- package.json

    # 用上游版本覆盖（相当于冲突选 --theirs）
    git checkout upstream/main -- package.json

2.只补这一个缺少的包

    pnpm add music-metadata@^13.7.0    

最后

    pnpm install //对齐文件
    pnpm run build //重新构建

推送至GitHub仓库查看是否有报错就好了

# 结尾
这次使用git bash拉取项目着实有趣，若是没有🐟的帮助，怕是瞎子点灯抓瞎，只能说ai还是太强大了。

END