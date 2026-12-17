/**
 * 设备展示页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/devicesConfig.ts 控制。
 */
import type { DeviceItem } from "@/types/devicesConfig";

export const devicesData: DeviceItem[] = [
	//   {
	//   	id: "macbook-pro-16",
	//   	name: 'MacBook Pro 16"',
	//   	brand: "Apple",
	//   	category: "desk", //桌面pc为desk
	//   	status: "active",
	//   	specs: "M3 Max / 64GB / 2TB", //存储容量
	//   	description:
	//   		"Primary workstation for development, design, and heavy rendering workloads.",
	//   	icon: "material-symbols:laptop-mac-rounded",
	//   	featured: true,
	//   	year: "2024",
	//   	link: "https: www.apple.com/macbook-pro/",
	//   },
	//   {
	//   	id: "iphone-16-pro",
	//   	name: "iPhone 16 Pro",
	//   	brand: "Apple",
	//   	category: "mobile",
	//   	status: "active",
	//   	specs: "Natural Titanium / 256GB",
	//   	description:
	//   		"Daily driver smartphone with outstanding cameras and a smooth 120Hz ProMotion display.",
	//   	icon: "material-symbols:phone-iphone",
	//   	featured: true,
	//   	year: "2024",
	//   },
	//   {
	//   	id: "sony-wh1000xm5",
	//   	name: "Sony WH-1000XM5",
	//   	brand: "Sony",
	//   	category: "audio",
	//   	status: "active",
	//   	specs: "Silver / ANC / LDAC",
	//   	description:
	//   		"Industry-leading noise-canceling headphones for immersive coding sessions and travels.",
	//   	icon: "material-symbols:headphones-rounded",
	//   	year: "2023",
	//   },
	//   {
	//   	id: "custom-keyboard-75",
	//   	name: "Custom 75% Mechanical Keyboard",
	//   	brand: "Custom",
	//   	category: "peripheral",
	//   	status: "active",
	//   	specs: "Anodized Aluminum / Linear Switches",
	//   	description:
	//   		"Custom gasket-mounted keyboard tuned for deep, quiet typing acoustics.",
	//   	icon: "material-symbols:keyboard-outline-rounded",
	//   	year: "2025",
	//   },
	//   {
	//   	id: "ipad-pro-11",
	//   	name: 'iPad Pro 11"',
	//   	brand: "Apple",
	//   	category: "mobile",
	//   	status: "backup",
	//   	specs: "Space Gray / 128GB",
	//   	description:
	//   		"Secondary mobile screen and digital notepad for sketching ideas and reading papers.",
	//   	icon: "material-symbols:tablet-mac-rounded",
	//   	year: "2021",
	//   },
	// {
	// 	id:"ROG 幻16",
	// 	name: "ROG 幻16",
	// 	brand: "华硕",
	// 	category:"desk",
	// 	status: "backup",
	// 	specs: "Space Gray / 128GB",
	//  	description:
	//  		"Secondary mobile screen and digital notepad for sketching ideas and reading papers.",
	//  	icon: "material-symbols:tablet-mac-rounded",
	//  	year: "2021",
	// }
	{
		id: "ROG-Zephyrus-16(2021)",
		name: "ROG Zephyrus 16(2021)",
		brand: "华硕",
		category: "desk",
		status: "active",
		specs: "i7-11800H / RTX 3060 / 16GB / 1TB SSD",
		description: "主力学习机器（二手）",
		icon: "111",
		featured: true,
		year: "2026",
		link: "https://rog.asus.com.cn/laptops/rog-zephyrus/2021-rog-zephyrus-m16-series/",
	},
	{
		id: "自组洋垃圾",
		name: "英特尔X99平台",
		brand: "精粤",
		category: "desk",
		status: "backup",
		specs: "主板x99 / E5-266v3 / 16GB / 500GB SSD+120GB sata SSD+1TBHDD/ RX580",
		description: "孩子不懂事组着玩的",
		icon: "111",
		year: "2023",
		//link:"https://rog.asus.com.cn/laptops/rog-zephyrus/2021-rog-zephyrus-m16-series/"
	},
];

/** 获取所有设备数据列表 */
export function getDevicesList(): DeviceItem[] {
	return devicesData;
}
