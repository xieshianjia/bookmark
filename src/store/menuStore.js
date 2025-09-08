// src/store/menuStore.js
import { atom } from 'nanostores';

// 创建一个名为 activeMenuItem 的 atom store
// 初始值为 'all'，代表显示所有卡片
export const activeMenuItem = atom('all');

// 提供一个方法来设置激活的菜单项
export function setActiveMenuItem(item) {
    activeMenuItem.set(item);
}