import { forwardRef, useState } from 'react';

const ResumeDropzone = forwardRef(function ResumeDropzone({ file, onFileSelect }, ref) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = e.dataTransfer?.files?.[0];
    if (!dropped) return;
    onFileSelect(dropped);
    if (ref?.current && typeof DataTransfer !== 'undefined') {
      const dt = new DataTransfer();
      dt.items.add(dropped);
      ref.current.files = dt.files;
    }
  };

  return (
    <div className="col-12">
      <label className="form-label small fw-semibold" htmlFor="resumeFile">
        Resume <span className="text-danger">*</span>
      </label>
      <label
        htmlFor="resumeFile"
        id="resumeDropZone"
        className={`bb-careers-dropzone w-100 ${isDragging ? 'dragover' : ''}`}
        onDragEnter={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setIsDragging(false);
        }}
        onDrop={handleDrop}
      >
        <span className="bb-careers-dropzone-icon">
          <i className="bi bi-upload" />
        </span>
        <span>
          <span className="d-block fw-semibold small" id="resumeLabelTitle">
            {file ? file.name : 'Click to upload your resume'}
          </span>
          <span className="d-block text-secondary" style={{ fontSize: '0.78rem' }} id="resumeLabelSub">
            {file
              ? `${(file.size / 1024).toFixed(1)} KB · Ready to submit`
              : 'PDF, DOC or DOCX, up to 5 MB'}
          </span>
        </span>
      </label>
      <input
        ref={ref}
        id="resumeFile"
        name="resume"
        type="file"
        className="d-none"
        accept=".pdf,.doc,.docx"
        required
        onChange={(e) => onFileSelect(e.target.files?.[0] || null)}
      />
    </div>
  );
});

export default ResumeDropzone;
