import { useState } from 'react'
import { Card, Form, Select, DatePicker, Button, message } from 'antd'
import ImageUploader from '../components/ImageUploader.jsx'
import OCRResult from '../components/OCRResult.jsx'
import baiduOCR from '../services/baiduOCR.js'
import dataFormatter from '../utils/dataFormatter.js'
import { saveData } from '../utils/storage.js'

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

function UploadPage() {
  const [form] = Form.useForm()
  const [selectedImage, setSelectedImage] = useState(null)
  const [ocrResult, setOcrResult] = useState(null)
  const [formattedData, setFormattedData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [saveLoading, setSaveLoading] = useState(false)

  // 处理图片上传
  const handleImageUpload = (file) => {
    setSelectedImage(file)
    setOcrResult(null)
    setFormattedData(null)
  }

  // 处理OCR识别
  const handleRecognize = async () => {
    try {
      const values = await form.validateFields()
      if (!selectedImage) {
        message.error('请先上传图片')
        return
      }

      setLoading(true)
      message.loading('正在识别图片...', 0)

      // 调用百度OCR API
      const result = await baiduOCR.recognizeTable(selectedImage)
      setOcrResult(result)

      // 格式化数据
      const formatted = dataFormatter.formatOCRResult(result)
      setFormattedData(formatted)

      message.success('识别成功')
    } catch (error) {
      message.error(`识别失败：${error.message}`)
      console.error('OCR识别失败:', error)
    } finally {
      setLoading(false)
      message.destroy()
    }
  }

  // 处理数据保存
  const handleSaveData = async (finalData) => {
    try {
      const values = await form.validateFields()
      setSaveLoading(true)

      // 保存数据到本地存储
      const dataToSave = {
        image: selectedImage,
        province: values.province,
        yearMonth: values.yearMonth.format('YYYY-MM'),
        originalOCR: ocrResult,
        finalData: finalData,
        createdAt: new Date().toISOString()
      }

      saveData(dataToSave)
      message.success('数据保存成功')

      // 重置表单
      form.resetFields()
      setSelectedImage(null)
      setOcrResult(null)
      setFormattedData(null)
    } catch (error) {
      message.error(`保存失败：${error.message}`)
      console.error('保存失败:', error)
    } finally {
      setSaveLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">图片表格识别</h1>
      
      <Card title="上传图片">
        <Form form={form} layout="vertical" className="space-y-4">
          <Form.Item
            name="province"
            label="省份"
            rules={[{ required: true, message: '请选择省份' }]}
          >
            <Select placeholder="请选择省份" className="w-full">
              {provinces.map(province => (
                <Option key={province} value={province}>{province}</Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="yearMonth"
            label="年月"
            rules={[{ required: true, message: '请选择年月' }]}
          >
            <MonthPicker placeholder="请选择年月" className="w-full" />
          </Form.Item>

          <Form.Item label="上传图片">
            <ImageUploader onUpload={handleImageUpload} />
          </Form.Item>

          <Form.Item>
            <Button 
              type="primary" 
              onClick={handleRecognize} 
              loading={loading}
              disabled={!selectedImage}
              className="w-full"
            >
              开始识别
            </Button>
          </Form.Item>
        </Form>
      </Card>

      {formattedData && (
        <Card title="识别结果">
          <OCRResult 
            data={formattedData} 
            onSave={handleSaveData} 
            loading={saveLoading}
          />
        </Card>
      )}
    </div>
  )
}

export default UploadPage