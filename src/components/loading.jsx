import React from "react";

const Loading = () => (
  <div className="flex min-h-screen items-center justify-center" role="status">
    <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-700 border-t-primary" />
    <span className="sr-only">Loading...</span>
  </div>
);

export default Loading;
