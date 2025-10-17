import React, { useState } from 'react';
import { ArrowLeft, MapPin, Leaf, Upload, Save } from 'lucide-react';

interface FieldFormProps {
  language: string;
  onBack: () => void;
}

const FieldForm: React.FC<FieldFormProps> = ({ language, onBack }) => {
  const [formData, setFormData] = useState({
    fieldName: '',
    cropType: '',
    plantingDate: '',
    fieldSize: '',
    soilType: '',
    latitude: '',
    longitude: '',
    irrigationSystem: '',
    previousCrop: ''
  });

  const [dragActive, setDragActive] = useState(false);

  const translations = {
    en: {
      title: 'Register New Field',
      fieldName: 'Field Name',
      cropType: 'Crop Type',
      plantingDate: 'Planting Date',
      fieldSize: 'Field Size (acres)',
      soilType: 'Soil Type',
      latitude: 'Latitude',
      longitude: 'Longitude',
      irrigationSystem: 'Irrigation System',
      previousCrop: 'Previous Crop',
      soilReport: 'Upload Soil Report',
      dragDrop: 'Drag and drop files here, or click to select',
      acceptedFormats: 'Accepted formats: PDF, JPG, PNG',
      save: 'Save Field',
      cancel: 'Cancel',
      required: 'Required field'
    },
    hi: {
      title: 'नया फील्ड पंजीकृत करें',
      fieldName: 'फील्ड का नाम',
      cropType: 'फसल का प्रकार',
      plantingDate: 'बुवाई की तारीख',
      fieldSize: 'फील्ड का आकार (एकड़)',
      soilType: 'मिट्टी का प्रकार',
      latitude: 'अक्षांश',
      longitude: 'देशांतर',
      irrigationSystem: 'सिंचाई प्रणाली',
      previousCrop: 'पिछली फसल',
      soilReport: 'मिट्टी रिपोर्ट अपलोड करें',
      dragDrop: 'फाइलें यहां ड्रैग करें या चुनने के लिए क्लिक करें',
      acceptedFormats: 'स्वीकृत प्रारूप: PDF, JPG, PNG',
      save: 'फील्ड सेव करें',
      cancel: 'रद्द करें',
      required: 'आवश्यक फील्ड'
    }
  };

  const t = translations[language as keyof typeof translations] || translations.en;

  const cropOptions = [
    { value: 'wheat', label: 'Wheat / गेहूं' },
    { value: 'rice', label: 'Rice / चावल' },
    { value: 'corn', label: 'Corn / मक्का' },
    { value: 'cotton', label: 'Cotton / कपास' },
    { value: 'soybean', label: 'Soybean / सोयाबीन' },
    { value: 'sugarcane', label: 'Sugarcane / गन्ना' }
  ];

  const soilOptions = [
    { value: 'clay', label: 'Clay / चिकनी मिट्टी' },
    { value: 'loamy', label: 'Loamy / दोमट' },
    { value: 'sandy', label: 'Sandy / रेतीली' },
    { value: 'silt', label: 'Silt / सिल्ट' },
    { value: 'peaty', label: 'Peaty / पीटी' }
  ];

  const irrigationOptions = [
    { value: 'drip', label: 'Drip / ड्रिप' },
    { value: 'sprinkler', label: 'Sprinkler / स्प्रिंकलर' },
    { value: 'flood', label: 'Flood / बाढ़' },
    { value: 'furrow', label: 'Furrow / नाली' }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    onBack();
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      // Handle file upload
      console.log('Files uploaded:', e.dataTransfer.files);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button
            onClick={onBack}
            className="bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300 mr-4"
          >
            <ArrowLeft className="text-green-600" size={24} />
          </button>
          <h1 className="text-3xl font-bold text-green-800" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            {t.title}
          </h1>
        </div>

        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-8 border border-green-100">
            {/* Basic Information */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-green-800 mb-6 flex items-center">
                <Leaf className="mr-2" size={24} />
                Basic Information
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-green-700 font-medium mb-2">
                    {t.fieldName} *
                  </label>
                  <input
                    type="text"
                    name="fieldName"
                    value={formData.fieldName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-200"
                    placeholder="Field A"
                    required
                  />
                </div>

                <div>
                  <label className="block text-green-700 font-medium mb-2">
                    {t.cropType} *
                  </label>
                  <select
                    name="cropType"
                    value={formData.cropType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-200"
                    required
                  >
                    <option value="">Select crop type</option>
                    {cropOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-green-700 font-medium mb-2">
                    {t.plantingDate} *
                  </label>
                  <input
                    type="date"
                    name="plantingDate"
                    value={formData.plantingDate}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-200"
                    required
                  />
                </div>

                <div>
                  <label className="block text-green-700 font-medium mb-2">
                    {t.fieldSize} *
                  </label>
                  <input
                    type="number"
                    name="fieldSize"
                    value={formData.fieldSize}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-200"
                    placeholder="25"
                    min="0"
                    step="0.1"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Location & Soil */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-green-800 mb-6 flex items-center">
                <MapPin className="mr-2" size={24} />
                Location & Soil Information
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-green-700 font-medium mb-2">
                    {t.latitude}
                  </label>
                  <input
                    type="number"
                    name="latitude"
                    value={formData.latitude}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-200"
                    placeholder="28.6139"
                    step="any"
                  />
                </div>

                <div>
                  <label className="block text-green-700 font-medium mb-2">
                    {t.longitude}
                  </label>
                  <input
                    type="number"
                    name="longitude"
                    value={formData.longitude}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-200"
                    placeholder="77.2090"
                    step="any"
                  />
                </div>

                <div>
                  <label className="block text-green-700 font-medium mb-2">
                    {t.soilType}
                  </label>
                  <select
                    name="soilType"
                    value={formData.soilType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-200"
                  >
                    <option value="">Select soil type</option>
                    {soilOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-green-700 font-medium mb-2">
                    {t.irrigationSystem}
                  </label>
                  <select
                    name="irrigationSystem"
                    value={formData.irrigationSystem}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-200"
                  >
                    <option value="">Select irrigation system</option>
                    {irrigationOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Additional Information */}
            <div className="mb-8">
              <div>
                <label className="block text-green-700 font-medium mb-2">
                  {t.previousCrop}
                </label>
                <select
                  name="previousCrop"
                  value={formData.previousCrop}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-200"
                >
                  <option value="">Select previous crop</option>
                  {cropOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* File Upload */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-green-800 mb-6 flex items-center">
                <Upload className="mr-2" size={24} />
                {t.soilReport}
              </h2>
              
              <div
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 ${
                  dragActive 
                    ? 'border-green-500 bg-green-50' 
                    : 'border-green-300 bg-green-25 hover:border-green-400 hover:bg-green-50'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <Upload className="mx-auto mb-4 text-green-600" size={48} />
                <p className="text-green-700 font-medium mb-2">
                  {t.dragDrop}
                </p>
                <p className="text-green-600 text-sm">
                  {t.acceptedFormats}
                </p>
                <input
                  type="file"
                  multiple
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files) {
                      console.log('Files selected:', e.target.files);
                    }
                  }}
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={onBack}
                className="px-6 py-3 border border-green-300 text-green-700 rounded-lg font-semibold hover:bg-green-50 transition-all duration-200"
              >
                {t.cancel}
              </button>
              <button
                type="submit"
                className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-green-700 hover:to-green-800 transform transition-all duration-200 hover:scale-[1.02] flex items-center"
              >
                <Save className="mr-2" size={20} />
                {t.save}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FieldForm;