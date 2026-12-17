/* 卡片元数据：编号与名称直接来自 resouce/card 文件名（已按用户要求解析为文本组合） */
window.CARDS = [
  { id: 'A01', no: 1,  name: '虫虫',     stars: 1 },
  { id: 'A02', no: 2,  name: '大包包',   stars: 1 },
  { id: 'A03', no: 3,  name: '上衣',     stars: 1 },
  { id: 'A04', no: 4,  name: '蛤蛤',     stars: 2 },
  { id: 'A05', no: 5,  name: '奶瓶',     stars: 2 },
  { id: 'A06', no: 6,  name: '量子波动', stars: 2 },
  { id: 'A07', no: 7,  name: '猴猴',     stars: 2 },
  { id: 'A08', no: 8,  name: '机车',     stars: 3 },
  { id: 'A09', no: 9,  name: '眼镜',     stars: 3 },
  { id: 'A10', no: 10, name: '长裙',     stars: 1 },
  { id: 'A11', no: 11, name: '蘑菇头',   stars: 2 },
  { id: 'A12', no: 12, name: '耳环',     stars: 2 },
  { id: 'A13', no: 13, name: '青蛙王子', stars: 2 },
  { id: 'A14', no: 14, name: '可乐瓶',   stars: 1 },
  { id: 'A15', no: 15, name: '干杯',     stars: 1 },
  { id: 'A16', no: 16, name: '飞鸟',     stars: 1 }
];

/*
 * 资源根路径（方案 A：GitHub + jsDelivr）
 *
 * 线上：从 jsDelivr 读取 GitHub 仓库 aegonDias/DeskGameAPP 的资源。
 *   - 版本固定为 tag v1.0.0；更新图片后需推送新 tag 并同步改这里。
 *   - 主用 testingcf.jsdelivr.net 节点（本机 Node 与浏览器双侧实测最稳且最快）；
 *     可整体替换为 gcore.jsdelivr.net / fastly.jsdelivr.net / cdn.jsdelivr.net。
 *
 * 本地预览：localhost / 127.0.0.1 / file:// 自动走仓库内 ./assets/；
 *   如需在本地强制验证 CDN，打开页面时加 ?cdn=1。
 */
(function () {
  var CDN_BASE = 'https://testingcf.jsdelivr.net/gh/aegonDias/DeskGameAPP@v1.0.0/assets/';
  var LOCAL_BASE = './assets/';
  var h = location.hostname;
  var isLocal = !h || h === 'localhost' || h === '127.0.0.1' ||
                h === '::1' || h === '[::1]' || location.protocol === 'file:';
  var forceCdn = /[?&]cdn=1(&|$)/.test(location.search);
  window.ASSET_BASE = (isLocal && !forceCdn) ? LOCAL_BASE : CDN_BASE;
})();
