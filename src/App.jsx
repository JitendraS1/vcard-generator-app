import React, { useRef, useState } from 'react';
import QRCode from 'qrcode.react';

function App() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    title: '',
    website: '',
    address: '',
  });
  const [imageURL, setImageURL] = useState(null);
  const qrRef = useRef();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setImageURL(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const generateVCard = () => {
    return `BEGIN:VCARD\nVERSION:3.0\nN:${form.name}\nTEL:${form.phone}\nEMAIL:${form.email}\nORG:${form.company}\nTITLE:${form.title}\nURL:${form.website}\nADR:${form.address}\nEND:VCARD`;
  };

  const downloadQR = () => {
    const canvas = qrRef.current.querySelector('canvas');
    const border = 5;
    const size = canvas.width + border * 2;
    const borderedCanvas = document.createElement('canvas');
    borderedCanvas.width = size;
    borderedCanvas.height = size;
    const ctx = borderedCanvas.getContext('2d');

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size);
    ctx.drawImage(canvas, border, border);

    const link = document.createElement('a');
    link.download = 'vcard-qr.png';
    link.href = borderedCanvas.toDataURL();
    link.click();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-2xl font-bold mb-6">vCard QR Code Generator</h1>
      <div className="w-full max-w-md bg-white p-6 rounded shadow">
        <form className="space-y-4">
          <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} className="w-full p-3 border rounded" />
          <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} className="w-full p-3 border rounded" />
          <input name="email" placeholder="Email" value={form.email} onChange={handleChange} className="w-full p-3 border rounded" />
          <input name="company" placeholder="Company" value={form.company} onChange={handleChange} className="w-full p-3 border rounded" />
          <input name="title" placeholder="Job Title" value={form.title} onChange={handleChange} className="w-full p-3 border rounded" />
          <input name="website" placeholder="Website URL" value={form.website} onChange={handleChange} className="w-full p-3 border rounded" />
          <input name="address" placeholder="Address" value={form.address} onChange={handleChange} className="w-full p-3 border rounded" />
          <input type="file" accept="image/*" onChange={handleImageUpload} className="w-full" />
        </form>
        <div className="my-6 flex flex-col items-center" ref={qrRef}>
          {imageURL && <img src={imageURL} alt="Uploaded" className="mb-4 w-32 h-32 object-cover rounded" />}
          <QRCode value={generateVCard()} size={200} />
        </div>
        <div className="flex justify-center">
          <button onClick={downloadQR} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Download QR
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;