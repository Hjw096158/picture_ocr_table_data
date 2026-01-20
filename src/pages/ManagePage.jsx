import { useState, useEffect } from 'react'
import { Card, Table, Select, DatePicker, Button, Modal, message } from 'antd'
import { DeleteOutlined, EyeOutlined } from '@ant-design/icons'
import { getDataList, deleteData } from '../utils/storage.js'

const { Option } = Select
const { MonthPicker } = DatePicker

// 省份列表
const provinces = [
  '北京市', '天津市', '上海市', '重庆市',
  '河北省', '山西省', '辽宁省', '吉林省', '黑龙江省',
  '江苏省', '浙江省', '安徽省', '福建省', '江西省', '山东省',
  '河南省', '湖北省', '湖南省', '广东省', '海南省',
  '四川省', '贵州省', '云南省', '陕西省', '甘肃省', '青海省',
  '台湾省',
  '内蒙古自治区', '广西壮族自治区', '西藏自治区', '宁夏回族自治区', '新疆维吾尔自治区',
  '香港特别行政区', '澳门特别行政区'
]

function ManagePage() {
  const [dataList, setDataList] = useState([])
  const [filteredList, setFilteredList] = useState([])
  const [province, setProvince] = useState(null)
  const [yearMonth, setYearMonth] = useState(null)
  const [selectedData, setSelectedData] = useState(null)
  const [modalVisible, setModalVisible] = useState(false)

  // 加载数据
  useEffect(() => {
    loadData()
  }, [])

  // 过滤数据
  useEffect(() => {
    filterData()
  }, [dataList, province, yearMonth])

  // 加载数据列表
  const loadData = () => {
    const list = getDataList()
    setDataList(list)
  }

  // 过滤数据
  const filterData = () => {
    let filtered = [...dataList]

    if (province) {
      filtered = filtered.filter(item => item.province === province)
    }

    if (yearMonth) {
      const yearMonthStr = yearMonth.format('YYYY-MM')
      filtered = filtered.filter(item => item.yearMonth === yearMonthStr)
    }

    setFilteredList(filtered)
  }

  // 处理删除数据
  const handleDelete = (id) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这条数据吗？',
      onOk: () => {
        deleteData(id)
        loadData()
        message.success('删除成功')
      }
    })
  }

  // 查看数据详情
  const handleView = (record) => {
    setSelectedData(record)
    setModalVisible(true)
  }

  // 表格列配置
  const columns = [
    {
      title: '序号',
      dataIndex: 'index',
      key: 'index',
      render: (text, record, index) => index + 1
    },
    {
      title: '省份',
      dataIndex: 'province',
      key: 'province'
    },
    {
      title: '年月',
      dataIndex: 'yearMonth',
      key: 'yearMonth'
    },
    {
      title: '图片名称',
      dataIndex: 'image',
      key: 'image',
      render: (file) => file.name
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (time) => new Date(time).toLocaleString()
    },
    {
      title: '操作',
      key: 'action',
      render: (text, record) => (
        <div className="flex space-x-2">
          <Button 
            type="primary" 
            icon={<EyeOutlined />} 
            size="small" 
            onClick={() => handleView(record)}
          >
            查看
          </Button>
          <Button 
            danger 
            icon={<DeleteOutlined />} 
            size="small" 
            onClick={() => handleDelete(record.id)}
          >
            删除
          </Button>
        </div>
      )
    }
  ]

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">数据管理</h1>
      
      <Card title="筛选条件">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex-1 min-w-[200px]">
            <Select
              placeholder="选择省份"
              style={{ width: '100%' }}
              value={province}
              onChange={setProvince}
              allowClear
            >
              {provinces.map(prov => (
                <Option key={prov} value={prov}>{prov}</Option>
              ))}
            </Select>
          </div>
          
          <div className="flex-1 min-w-[200px]">
            <MonthPicker
              placeholder="选择年月"
              style={{ width: '100%' }}
              value={yearMonth}
              onChange={setYearMonth}
              allowClear
            />
          </div>
          
          <Button 
            type="primary" 
            onClick={() => {
              setProvince(null)
              setYearMonth(null)
            }}
          >
            重置筛选
          </Button>
        </div>
      </Card>

      <Card title="数据列表">
        <Table
          columns={columns}
          dataSource={filteredList}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      {/* 详情模态框 */}
      <Modal
        title="数据详情"
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setModalVisible(false)}>
            关闭
          </Button>
        ]}
        width={800}
      >
        {selectedData && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <strong>省份：</strong>{selectedData.province}
              </div>
              <div>
                <strong>年月：</strong>{selectedData.yearMonth}
              </div>
            </div>
            
            <div>
              <strong>图片：</strong>
              <div className="mt-2">
                <img 
                  src={selectedData.image.preview} 
                  alt={selectedData.image.name} 
                  className="max-w-full max-h-60 object-contain border rounded"
                />
              </div>
            </div>
            
            <div>
              <strong>表格数据：</strong>
              <div className="mt-2 overflow-x-auto">
                <table className="min-w-full border border-gray-200">
                  <thead>
                    <tr className="bg-gray-50">
                      {selectedData.finalData.header.map((col, index) => (
                        <th key={index} className="border p-2 text-left">{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {selectedData.finalData.rows.map((row, rowIndex) => (
                      <tr key={rowIndex} className={rowIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        {row.map((cell, cellIndex) => (
                          <td key={cellIndex} className="border p-2">{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default ManagePage