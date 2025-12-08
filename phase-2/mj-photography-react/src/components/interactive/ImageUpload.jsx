import { useState, useRef } from 'react';
import Button from '../common/Button';
import '../../styles/ImageUpload.css';

const ImageUpload = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const fileInputRef = useRef(null);

  const validateFile = (file) => {
    const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    const maxSize = 5 * 1024 * 1024; // 5MB

    if (!validTypes.includes(file.type)) {
      return 'Please select a valid image file (JPG, PNG, GIF, WebP)';
    }

    if (file.size > maxSize) {
      return 'File size must be less than 5MB';
    }

    return null;
  };

  const handleFileSelect = (files) => {
    if (!files || files.length === 0) return;

    const file = files[0];
    const error = validateFile(file);

    if (error) {
      setUploadError(error);
      setSelectedFile(null);
      setPreview('');
      return;
    }

    setUploadError('');
    setSelectedFile(file);

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target?.result);
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add('drag-over');
  };

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove('drag-over');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
    handleFileSelect(e.dataTransfer.files);
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    setUploadError('');
    setUploadSuccess(false);

    try {
      // Simulate upload with progress
      for (let i = 0; i <= 100; i += 10) {
        await new Promise((resolve) => setTimeout(resolve, 100));
        setUploadProgress(i);
      }

      setUploadSuccess(true);
      setSelectedFile(null);
      setPreview('');
      setUploadProgress(0);

      setTimeout(() => {
        setUploadSuccess(false);
      }, 3000);
    } catch (error) {
      setUploadError('Upload failed. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="image-upload">
      <div className="dropzone" onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop}>
        {preview ? (
          <img src={preview} alt="Preview" className="preview-image" />
        ) : (
          <div className="upload-placeholder">
            <p>📁 Drag and drop your image here</p>
            <p>or</p>
            <Button
              text="Click to Select"
              variant="secondary"
              onClick={() => fileInputRef.current?.click()}
            />
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={(e) => handleFileSelect(e.target.files)}
          style={{ display: 'none' }}
        />
      </div>

      {selectedFile && (
        <div className="upload-info">
          <p>
            <strong>File:</strong> {selectedFile.name}
          </p>
          <p>
            <strong>Size:</strong> {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
          </p>

          {isUploading && (
            <div className="progress-bar">
              <div className="progress" style={{ width: `${uploadProgress}%` }}>
                {uploadProgress}%
              </div>
            </div>
          )}

          <div className="upload-buttons">
            <Button
              text="Upload"
              variant="primary"
              onClick={handleUpload}
              disabled={isUploading}
              loading={isUploading}
            />
            <Button
              text="Cancel"
              variant="tertiary"
              onClick={() => {
                setSelectedFile(null);
                setPreview('');
                setUploadProgress(0);
              }}
              disabled={isUploading}
            />
          </div>
        </div>
      )}

      {uploadError && <div className="error-message">{uploadError}</div>}
      {uploadSuccess && <div className="success-message">Image uploaded successfully!</div>}
    </div>
  );
};

export default ImageUpload;
