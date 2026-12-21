import type { ProfileConfig } from "@/types/config";
import { withUserConfig } from "../utils/config-overlay.ts";

/**
 * 博主资料：头像 / 名称 / 简介 / 社交链接（侧栏 Profile 卡片、页脚、RSS 作者等消费）。
 * 类型见 src/types/config.ts。
 */
export const profileConfig: ProfileConfig = withUserConfig("profile", {
	avatar: "assets/images/img01.webp", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
	name: "Sakura",
	bio: "垃圾佬一个，喜欢瞎折腾",
	links: [
		// {
		// 	name: "X",
		// 	icon: "fa7-brands:x-twitter", // Visit https://icones.js.org/ for icon codes
		// 	// You will need to install the corresponding icon set if it's not already included
		// 	// `pnpm add @iconify-json/<icon-set-name>`
		// 	url: "https://x.com",
		// },
		// {
		// 	name: "Steam",
		// 	icon: "fa7-brands:steam",
		// 	url: "https://store.steampowered.com",
		// },
		{
			name: "GitHub",
			icon: "fa7-brands:github",
			url: "https://github.com/joik114514",
		},
		{
			name: "Email",
			icon: "mdi:email",
			url: "http://tshe114514_2022@qq.com",
		},
		{
			nmme: "staem",
			icon: "fa7-brands:steam",
			url: "https://steamcommunity.com/profiles/76561199191227146/"
		},
	],
});
