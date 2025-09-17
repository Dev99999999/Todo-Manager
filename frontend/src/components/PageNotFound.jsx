import React from 'react';

function PageNotFound() {
    return (
        <div className="flex h-screen flex-col items-center justify-center space-y-2">
            <div className="text-4xl font-bold text-red-600">404</div>
            <div className="text-xl font-semibold text-green-900">Page Not Found</div>
        </div>
    );
}

export default PageNotFound;
