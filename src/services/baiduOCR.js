// 百度OCR API服务

// 注意：在生产环境中，API密钥不应直接暴露在前端代码中
// 建议使用后端代理服务或引导用户自行配置API密钥

// 模拟数据，用于演示
const mockOCRResult = {
  log_id: 1234567890,
  words_result_num: 2,
  words_result: [
    {
      words: '表格标题',
      location: { left: 100, top: 50, width: 300, height: 30 }
    },
    {
      words: '列1\t列2\t列3\t列4',
      location: { left: 100, top: 100, width: 600, height: 30 }
    },
    {
      words: '行1数据1\t行1数据2\t行1数据3\t行1数据4',
      location: { left: 100, top: 150, width: 600, height: 30 }
    },
    {
      words: '行2数据1\t行2数据2\t行2数据3\t行2数据4',
      location: { left: 100, top: 200, width: 600, height: 30 }
    },
    {
      words: '行3数据1\t行3数据2\t行3数据3\t行3数据4',
      location: { left: 100, top: 250, width: 600, height: 30 }
    }
  ],
  table_html: '<table><thead><tr><th>列1</th><th>列2</th><th>列3</th><th>列4</th></tr></thead><tbody><tr><td>行1数据1</td><td>行1数据2</td><td>行1数据3</td><td>行1数据4</td></tr><tr><td>行2数据1</td><td>行2数据2</td><td>行2数据3</td><td>行2数据4</td></tr><tr><td>行3数据1</td><td>行3数据2</td><td>行3数据3</td><td>行3数据4</td></tr></tbody></table>'
}

// 将图片转换为base64
const imageToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

// 获取百度OCR的access_token
const getAccessToken = async (apiKey, secretKey) => {
  try {
    const response = await fetch(`https://aip.baidubce.com/oauth/2.0/token?grant_type=client_credentials&client_id=${apiKey}&client_secret=${secretKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    })
    const data = await response.json()
    return data.access_token
  } catch (error) {
    console.error('获取access_token失败:', error)
    throw new Error('获取access_token失败')
  }
}

// 调用百度OCR表格识别API
const recognizeTable = async (file) => {
  try {
    // 模拟API调用延迟
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // 在实际项目中，这里应该调用真实的百度OCR API
    // 示例代码：
    /*
    const apiKey = 'your_api_key' // 建议从环境变量或用户输入获取
    const secretKey = 'your_secret_key' // 建议从环境变量或用户输入获取
    
    const accessToken = await getAccessToken(apiKey, secretKey)
    const base64Image = await imageToBase64(file)
    const imageData = base64Image.replace(/^data:image\/\w+;base64,/, '')
    
    const response = await fetch('https://aip.baidubce.com/rest/2.0/ocr/v1/table', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Accept': 'application/json'
      },
      body: new URLSearchParams({
        access_token: accessToken,
        image: imageData
      })
    })
    
    const result = await response.json()
    return result
    */
    
    // 返回模拟数据
    return mockOCRResult
  } catch (error) {
    console.error('OCR识别失败:', error)
    throw error
  }
}

const baiduOCR = {
  recognizeTable
}

export default baiduOCR