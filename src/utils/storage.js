// 本地存储工具

// 存储键名
const STORAGE_KEY = 'ocr_table_data'

// 生成唯一ID
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

// 保存数据
const saveData = (data) => {
  try {
    // 获取现有数据
    const existingData = getDataList()
    
    // 准备保存的数据（处理图片对象）
    const dataToSave = {
      id: generateId(),
      ...data,
      image: {
        name: data.image.name,
        size: data.image.size,
        type: data.image.type,
        preview: data.image.preview || URL.createObjectURL(data.image.originFileObj)
      }
    }
    
    // 添加到现有数据
    existingData.push(dataToSave)
    
    // 保存到localStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existingData))
    
    return dataToSave.id
  } catch (error) {
    console.error('保存数据失败:', error)
    throw new Error('保存数据失败')
  }
}

// 获取所有数据
const getDataList = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch (error) {
    console.error('获取数据失败:', error)
    return []
  }
}

// 获取单个数据
const getDataById = (id) => {
  try {
    const dataList = getDataList()
    return dataList.find(item => item.id === id)
  } catch (error) {
    console.error('获取数据失败:', error)
    return null
  }
}

// 删除数据
const deleteData = (id) => {
  try {
    const dataList = getDataList()
    const newDataList = dataList.filter(item => item.id !== id)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newDataList))
    return true
  } catch (error) {
    console.error('删除数据失败:', error)
    return false
  }
}

// 清空所有数据
const clearAllData = () => {
  try {
    localStorage.removeItem(STORAGE_KEY)
    return true
  } catch (error) {
    console.error('清空数据失败:', error)
    return false
  }
}

export {
  saveData,
  getDataList,
  getDataById,
  deleteData,
  clearAllData
}