import { useState } from 'react'
import { Upload, Button, message } from 'antd'
import { UploadOutlined, PictureOutlined } from '@ant-design/icons'

function ImageUploader({ onUpload }) {
  const [fileList, setFileList] = useState([])

  // 处理文件上传
  const handleUploadChange = ({ file, fileList }) => {
    // 只保留最新的一张图片
    const latestFileList = fileList.slice(-1)
    setFileList(latestFileList)
    
    if (file.status === 'done') {
      message.success(`${file.name} 上传成功`)
      onUpload(file)
    } else if (file.status === 'error') {
      message.error(`${file.name} 上传失败`)
    }
  }

  // 校验文件类型和大小
  const beforeUpload = (file) => {
    const isImage = file.type.startsWith('image/')
    if (!isImage) {
      message.error('请上传图片文件！')
      return false
    }

    const isLt10M = file.size / 1024 / 1024 < 10
    if (!isLt10M) {
      message.error('图片大小不能超过10MB！')
      return false
    }

    return true
  }

  return (
    <div className="space-y-4">
      <Upload
        listType="picture-card"
        fileList={fileList}
        beforeUpload={beforeUpload}
        onChange={handleUploadChange}
        maxCount={1}
        accept="image/*"
        showUploadList={{
          showPreviewIcon: true,
          showRemoveIcon: true,
          showDownloadIcon: false
        }}
      >
        {fileList.length >= 1 ? null : (
          <div className="upload-area">
            <UploadOutlined className="text-4xl text-gray-400 mb-2" />
            <div className="text-gray-500">点击或拖拽上传图片</div>
            <div className="text-gray-400 text-sm mt-1">支持 JPG、PNG 等格式，最大 10MB</div>
          </div>
        )}
      </Upload>
      
      {fileList.length > 0 && (
        <div className="text-sm text-gray-500">
          提示：上传图片后，点击"开始识别"按钮进行OCR表格识别
        </div>
      )}
    </div>
  )
}

export default ImageUploader