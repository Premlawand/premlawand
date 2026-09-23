"use client";

import { Download } from "lucide-react";

export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="btn btn-primary">
      <Download size={16} aria-hidden="true" />
      Download PDF
    </button>
  );
}
