import { Copy, Link2, QrCode } from 'lucide-react';
import { toast } from 'sonner';

export default function FormPublishing() {
  const formUrl = 'https://yourschool.edu/enquiry/general-form';
  const embedCode = `<iframe src="${formUrl}" width="100%" height="600" frameborder="0"></iframe>`;

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${type} copied to clipboard!`);
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Publish Form</h1>
        <p className="text-sm text-gray-500 mt-1">Share your enquiry form with parents</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Shareable Link */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Link2 className="text-blue-600" size={20} />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Shareable Link</h2>
          </div>

          <p className="text-sm text-gray-600 mb-4">
            Share this link on social media, email, or messaging apps
          </p>

          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={formUrl}
              readOnly
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-sm"
            />
            <button
              onClick={() => copyToClipboard(formUrl, 'Link')}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <Copy size={16} />
            </button>
          </div>

          <div className="flex gap-2">
            <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
              Open Link
            </button>
            <button className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium">
              Preview
            </button>
          </div>
        </div>

        {/* Website Embed Code */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-xl">{'</>'}</span>
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Website Embed Code</h2>
          </div>

          <p className="text-sm text-gray-600 mb-4">
            Copy and paste this code into your website to embed the form
          </p>

          <div className="relative">
            <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-xs overflow-x-auto mb-4">
              <code>{embedCode}</code>
            </pre>
            <button
              onClick={() => copyToClipboard(embedCode, 'Embed code')}
              className="absolute top-2 right-2 p-2 bg-gray-800 hover:bg-gray-700 rounded text-gray-300"
            >
              <Copy size={14} />
            </button>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-xs text-blue-800">
              💡 Tip: Adjust the width and height attributes to fit your website layout
            </p>
          </div>
        </div>

        {/* QR Code */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <QrCode className="text-green-600" size={20} />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">QR Code</h2>
          </div>

          <p className="text-sm text-gray-600 mb-4">
            Print and display this QR code at your school reception or events
          </p>

          <div className="flex justify-center mb-4">
            <div className="w-48 h-48 bg-gray-100 border-2 border-gray-300 rounded-lg flex items-center justify-center">
              <div className="text-center text-gray-400">
                <QrCode size={64} className="mx-auto mb-2" />
                <p className="text-sm">QR Code Preview</p>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <button className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium">
              Download PNG
            </button>
            <button className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium">
              Download SVG
            </button>
          </div>
        </div>

        {/* Form Settings */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Form Settings</h2>

          <div className="space-y-4">
            <div>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" defaultChecked className="rounded border-gray-300" />
                <span className="text-gray-700">Accept new submissions</span>
              </label>
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" defaultChecked className="rounded border-gray-300" />
                <span className="text-gray-700">Send confirmation email to submitter</span>
              </label>
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" defaultChecked className="rounded border-gray-300" />
                <span className="text-gray-700">Notify admin on new submission</span>
              </label>
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" className="rounded border-gray-300" />
                <span className="text-gray-700">Require reCAPTCHA verification</span>
              </label>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Thank You Message
              </label>
              <textarea
                rows={3}
                defaultValue="Thank you for your enquiry! We will contact you within 24 hours."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>

            <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
