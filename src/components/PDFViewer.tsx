import React from "react";

interface PDFViewerProps {
  pdfUrl?: string;
  editMode?: boolean;
}

export default function PDFViewer({ pdfUrl, editMode = false }: PDFViewerProps) {
  if (editMode) {
    return (
      <div className="w-full h-full bg-white rounded-lg overflow-hidden relative">
        <div className="w-full h-full bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl mb-4">📄</div>
            <p className="text-gray-600">PDF Editor Mode</p>
            <p className="text-sm text-gray-500 mt-2">Make your edits here</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-4">📄</div>
        <p className="text-gray-600 text-lg font-medium">Claim Document Preview</p>
        <p className="text-sm text-gray-500 mt-2">PDF would be displayed here</p>
      </div>
    </div>
  );
}