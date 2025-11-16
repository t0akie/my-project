// 常见城市中英文映射
export const cityMapping = {
  // 中国主要城市
  '北京': 'Beijing',
  '上海': 'Shanghai',
  '广州': 'Guangzhou',
  '深圳': 'Shenzhen',
  '杭州': 'Hangzhou',
  '南京': 'Nanjing',
  '成都': 'Chengdu',
  '武汉': 'Wuhan',
  '西安': "Xi'an",
  '重庆': 'Chongqing',
  '天津': 'Tianjin',
  '苏州': 'Suzhou',
  '厦门': 'Xiamen',
  '青岛': 'Qingdao',
  '大连': 'Dalian',
  '沈阳': 'Shenyang',
  '哈尔滨': 'Harbin',
  '长春': 'Changchun',
  '郑州': 'Zhengzhou',
  '长沙': 'Changsha',
  '合肥': 'Hefei',
  '福州': 'Fuzhou',
  '宁波': 'Ningbo',
  '无锡': 'Wuxi',
  '东莞': 'Dongguan',
  '佛山': 'Foshan',
  '昆明': 'Kunming',
  '贵阳': 'Guiyang',
  '南宁': 'Nanning',
  '石家庄': 'Shijiazhuang',
  '太原': 'Taiyuan',
  '济南': 'Jinan',
  '南昌': 'Nanchang',
  
  // 国际主要城市
  '纽约': 'New York',
  '伦敦': 'London',
  '巴黎': 'Paris',
  '东京': 'Tokyo',
  '悉尼': 'Sydney',
  '新加坡': 'Singapore',
  '首尔': 'Seoul',
  '莫斯科': 'Moscow',
  '柏林': 'Berlin',
  '罗马': 'Rome',
  '马德里': 'Madrid',
  '洛杉矶': 'Los Angeles',
  '芝加哥': 'Chicago',
  '多伦多': 'Toronto',
  '温哥华': 'Vancouver',
  '墨尔本': 'Melbourne'
}

// 检测并转换城市名称
export function normalizeCityName(cityName) {
  // 如果是英文，直接返回
  if (/^[a-zA-Z\s]+$/.test(cityName)) {
    return cityName
  }
  
  // 如果是中文，查找映射
  const normalized = cityMapping[cityName.trim()]
  return normalized || cityName
}

// 获取搜索建议
export function getCitySuggestions(input) {
  if (!input || input.length < 1) return []
  
  const suggestions = []
  const lowerInput = input.toLowerCase()
  
  // 搜索中文匹配
  for (const [chinese, english] of Object.entries(cityMapping)) {
    if (chinese.includes(input) || chinese.toLowerCase().includes(lowerInput)) {
      suggestions.push(chinese)
    }
  }
  
  // 搜索英文匹配
  for (const [chinese, english] of Object.entries(cityMapping)) {
    if (english.toLowerCase().includes(lowerInput)) {
      suggestions.push(chinese)
    }
  }
  
  return suggestions.slice(0, 8) // 最多返回8个建议
}