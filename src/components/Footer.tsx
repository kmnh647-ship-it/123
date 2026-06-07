import React from 'react';

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-12 px-4 text-xs text-gray-500">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <p className="mb-2 text-justify">
            * 实际续航时间视使用情况和配置而有所不同。 <br />
            * 空间计算功能需配对受支持的移动设备，并保证系统升级至最新版本。 <br />
            * 此页面为概念产品展示，具体售价和发售日期请以官方发布为准。
          </p>
        </div>
        
        <div className="border-t border-gray-200 pt-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            版权所有 © 2026 Visiona Inc. 保留所有权利。
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-black">隐私政策</a>
            <span className="text-gray-300">|</span>
            <a href="#" className="hover:text-black">使用条款</a>
            <span className="text-gray-300">|</span>
            <a href="#" className="hover:text-black">销售政策</a>
            <span className="text-gray-300">|</span>
            <a href="#" className="hover:text-black">法律信息</a>
            <span className="text-gray-300">|</span>
            <a href="#" className="hover:text-black">网站地图</a>
          </div>
          <div className="text-gray-900 font-medium">
            中国大陆
          </div>
        </div>
      </div>
    </footer>
  );
}
