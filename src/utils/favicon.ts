/**
 * 获取网站favicon的工具函数
 */

/**
 * 从URL获取域名
 */
function getDomainFromUrl(url: string): string {
  try {
    const urlObj = new URL(url);
    return urlObj.origin;
  } catch {
    return '';
  }
}

/**
 * 获取网站favicon URL
 * 优先级：Google Favicon API > 默认favicon.ico路径
 */
export function getFaviconUrl(url: string): string {
  const domain = getDomainFromUrl(url);
  if (!domain) return '';
  
  // 使用Google的favicon服务，这是最可靠的方式
  return `https://www.favicon.vip/get.php?url=${encodeURIComponent(domain)}`;
}

/**
 * 获取高质量favicon URL (32x32)
 */
export function getHighQualityFaviconUrl(url: string): string {
  const domain = getDomainFromUrl(url);
  if (!domain) return '';
  
  return `https://www.favicon.vip/get.php?url=${encodeURIComponent(domain)}`;
}

/**
 * 备用favicon获取方法
 */
export function getFallbackFaviconUrl(url: string): string {
  const domain = getDomainFromUrl(url);
  if (!domain) return '';
  
  return `${domain}/favicon.ico`;
}

/**
 * 获取多个备用favicon URL
 */
export function getFaviconUrls(url: string): string[] {
  const domain = getDomainFromUrl(url);
  if (!domain) return [];
  
  return [
    `https://www.favicon.vip/get.php?url=${encodeURIComponent(domain)}`,
    `${domain}/favicon.ico`,
    `${domain}/favicon.png`,
    `${domain}/apple-touch-icon.png`,
  ];
}