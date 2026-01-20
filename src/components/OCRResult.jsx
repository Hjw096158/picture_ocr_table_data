import { useState, useEffect } from 'react'
import { Table, Button, Input, message } from 'antd'

function OCRResult({ data, onSave, loading }) {
  const [editableData, setEditableData] = useState([])
  const [header, setHeader] = useState([])

  // 当传入的数据变化时，初始化可编辑数据
  useEffect(() => {
    if (data && data.header && data.rows) {
      setHeader(data.header)
      // 为每一行数据添加唯一的key，并将数组索引转换为字符串属性名
      const dataWithKeys = data.rows.map((row, index) => {
        const rowData = { key: index }
        row.forEach((cell, cellIndex) => {
          rowData[cellIndex.toString()] = cell
        })
        return rowData
      })
      setEditableData(dataWithKeys)
    }
  }, [data])

  // 处理单元格编辑
  const handleCellChange = (rowKey, columnIndex, value) => {
    const newData = [...editableData]
    const rowIndex = newData.findIndex(item => item.key === rowKey)
    if (rowIndex !== -1) {
      // 创建新的行对象，避免直接修改原对象
      const updatedRow = {
        ...newData[rowIndex],
        [columnIndex.toString()]: value
      }
      // 更新数据数组
      newData[rowIndex] = updatedRow
      setEditableData(newData)
    }
  }

  // 处理保存数据
  const handleSave = () => {
    // 转换为原始数据格式
    const finalData = {
      header: [...header],
      rows: editableData.map(row => {
        // 移除key属性，只保留数据列
        const { key, ...rowData } = row
        return Object.values(rowData)
      })
    }

    // 调用父组件传入的保存方法
    onSave(finalData)
  }

  // 生成表格列配置
  const generateColumns = () => {
    return header.map((col, index) => {
      const dataIndex = index.toString()
      return {
        title: col,
        dataIndex: dataIndex,
        key: dataIndex,
        render: (text, record) => (
          <EditableCell
            value={text}
            onChange={(value) => handleCellChange(record.key, index, value)}
          />
        )
      }
    })
  }

  return (
    <div className="space-y-4">
      {header.length === 0 && editableData.length === 0 ? (
        <div className="text-center text-gray-500 py-8">
          未识别到表格数据
        </div>
      ) : (
        <>
          <Table
            columns={generateColumns()}
            dataSource={editableData}
            rowKey="key"
            pagination={false}
            scroll={{ x: 'max-content' }}
            bordered
          />
          
          <div className="flex justify-end">
            <Button
              type="primary"
              onClick={handleSave}
              loading={loading}
              size="large"
            >
              确认保存
            </Button>
          </div>
        </>
      )}
    </div>
  )
}

// 可编辑单元格组件
const EditableCell = ({ value, onChange }) => {
  return (
    <Input
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      bordered={false}
      className="w-full"
    />
  )
}

export default OCRResult