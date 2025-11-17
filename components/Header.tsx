import React from 'react';

interface PageHeaderProps {
    title: string;
    subtitle: string;
    children?: React.ReactNode;
}

const Header: React.FC<PageHeaderProps> = ({ title, subtitle, children }) => {
    return (
        <div className="flex justify-between items-start mb-8">
            <div>
                <h1 className="text-3xl md:text-4xl font-bold text-slate-800">{title}</h1>
                <p className="mt-1 text-slate-500">{subtitle}</p>
            </div>
            {children && <div className="flex-shrink-0">{children}</div>}
        </div>
    );
};

export default Header;
