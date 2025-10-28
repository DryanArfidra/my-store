import React from "react";

type State = { hasError: boolean };

export default class ErrorBoundary extends React.Component<{children: React.ReactNode}, State> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: Error, info: any) {
    console.error("ErrorBoundary caught:", error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="p-6 bg-red-50 border rounded">
          <h2 className="text-xl font-semibold text-red-700">Terjadi kesalahan, coba lagi nanti.</h2>
          <p className="text-sm text-red-600 mt-2">Jika masalah berlanjut, muat ulang halaman atau hubungi pengajar.</p>
        </div>
      );
    }
    return this.props.children;
  }
}
