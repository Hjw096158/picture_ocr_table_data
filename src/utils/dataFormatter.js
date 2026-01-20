// 数据格式化工具

// 格式化OCR识别结果
const formatOCRResult = (ocrResult) => {
  try {
    if (!ocrResult || !ocrResult.words_result) {
      throw new Error('无效的OCR结果')
    }

    // 解析表格HTML（如果存在）
    if (ocrResult.table_html) {
      return parseTableHtml(ocrResult.table_html)
    }

    // 解析文本结果
    return parseTextResult(ocrResult.words_result)
  } catch (error) {
    console.error('格式化OCR结果失败:', error)
    return {
      header: [],
      rows: []
    }
  }
}

// 解析表格HTML
const parseTableHtml = (html) => {
  // 创建临时DOM元素来解析HTML
  const tempDiv = document.createElement('div')
  tempDiv.innerHTML = html

  const table = tempDiv.querySelector('table')
  if (!table) {
    return {
      header: [],
      rows: []
    }
  }

  const header = []
  const rows = []

  // 解析表头
  const thead = table.querySelector('thead')
  if (thead) {
    const headerRow = thead.querySelector('tr')
    if (headerRow) {
      const headerCells = headerRow.querySelectorAll('th, td')
      headerCells.forEach(cell => {
        header.push(cell.textContent.trim())
      })
    }
  }

  // 解析表体
  const tbody = table.querySelector('tbody')
  if (tbody) {
    const bodyRows = tbody.querySelectorAll('tr')
    bodyRows.forEach(row => {
      const rowData = []
      const cells = row.querySelectorAll('td')
      cells.forEach(cell => {
        rowData.push(cell.textContent.trim())
      })
      rows.push(rowData)
    })
  }

  // 如果没有表头，尝试从第一行数据作为表头
  if (header.length === 0 && rows.length > 0) {
    const firstRow = rows.shift()
    firstRow.forEach(cell => {
      header.push(cell)
    })
  }

  return {
    header,
    rows
  }
}

// 解析文本结果
const parseTextResult = (wordsResult) => {
  const lines = wordsResult.map(item => item.words.trim())
  
  // 过滤掉空行
  const nonEmptyLines = lines.filter(line => line.length > 0)
  
  if (nonEmptyLines.length < 2) {
    return {
      header: [],
      rows: []
    }
  }

  // 假设第二行是表头（第一行可能是标题）
  const headerLine = nonEmptyLines[1]
  const header = headerLine.split('\t').map(item => item.trim())
  
  // 剩余行作为数据行
  const dataLines = nonEmptyLines.slice(2)
  const rows = dataLines.map(line => {
    return line.split('\t').map(item => item.trim())
  })

  return {
    header,
    rows
  }
}

// 验证表格数据
const validateTableData = (data) => {
  if (!data || !data.header || !data.rows) {
    return false
  }

  if (data.header.length === 0) {
    return false
  }

  // 检查所有行的列数是否一致
  const expectedColumns = data.header.length
  const allRowsValid = data.rows.every(row => row.length === expectedColumns)

  return allRowsValid
}

// 规范化表格数据
const normalizeTableData = (data) => {
  if (!validateTableData(data)) {
    return {
      header: [],
      rows: []
    }
  }

  // 确保所有单元格都有值
  const normalizedRows = data.rows.map(row => {
    return row.map(cell => cell || '')
  })

  return {
    header: data.header,
    rows: normalizedRows
  }
}

const dataFormatter = {
  formatOCRResult,
  parseTableHtml,
  parseTextResult,
  validateTableData,
  normalizeTableData
}

export default dataFormatter