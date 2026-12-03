# Frontech · 出海 B2B 站点镜像

静态前端（保留原站 URL 结构）+ 独立 WordPress 商品后台：**页面代码在仓库，商品数据在 WP，运行时图库外置在服务器。**

- 线上：<http://206.119.177.72/frontech/>
- 原站：<https://www.frontech.com/>
- 商品 **187** 条 · 静态 HTML 18,230 个 · 运行时图库 1,033 张（474 MB）
- 架构、REST 契约与部署细节：[ARCHITECTURE.md](ARCHITECTURE.md)

![Frontech 详情页](docs/preview.png)

## 这是什么

`https://www.frontech.com/` 的 1:1 静态镜像，再挂一套独立 WordPress 当商品数据源。前端**不预渲染商品**：列表与详情都由浏览器向 `mirror/v1` REST 取数渲染，所以后台改一个商品、换一张图，刷新即可见 —— 不用重新构建，也不用发版。

汽车制动系统零部件站，除英文主站外还镜像了 15 个语言版本，适合做多语言 SEO 的样板。

## 能力清单

- **列表页**（[`products.html`](products.html)）：按容器宽度算列数，分页拉取全部 187 条商品渲染卡片。
- **详情页**：统一 `product.html?slug=<slug>`；`slugFromPath()` 兼容 `/products/<slug>/` 这类服务端 rewrite（nginx 内部跳转不改地址栏，读不到 query 时从路径反推）。
- **图库**：主图 + 细节图；模板缺容器时运行时自动补一个响应式网格，不会出现“有容器没图”。
- **正文与参数**：`post_content` 直接渲染，`MOQ / Lead time / Certifications / 型号` 由商品 meta 生成 At-a-glance 区块，与正文不重复。
- **后台**：`/wp-frontech/wp-admin/`，商品 = 自定义类型 `product`，带图库、参数、来源链接 metabox。
- **图片自持**：原站 CDN 图片全部落地到服务器 `assets/products/`（1,033 张 / 474 MB），一图一份、全站复用。
- **404 兜底**：未归档的深层路径落到 `404.html`，自动跳回最近的已归档栏目。

## 目录结构

```
.
├── index.html                首页
├── products.html              列表页
├── product.html              统一详情页模板（内容由 assets/wp-runtime.js 注入）
├── assets/
│   ├── wp-runtime.js         运行时：取 REST、渲染列表/详情/图库/参数
│   └── products/             运行时图库（不入库，见下）
├── tr / sv / ru / pt / pl / nl …  归档页（保留原站 URL 结构）
├── 404.html
├── ARCHITECTURE.md           前后端架构说明
└── README.md
```

## 资产策略

| 内容 | 放哪 | 进 git |
| --- | --- | --- |
| HTML / CSS / JS / 模板 | 本仓库 | ✅ |
| 页面内嵌图片与字体（83 个） | 本仓库 | ✅ |
| WordPress 数据库（商品与 meta） | 服务器 | ❌ |

克隆本仓库得到约 **569.2 MB**（31,260 个文件）。运行时图库（`assets/products`，1,033 张 / 474 MB）不在库里，部署时从服务器同步；换图只覆盖同名文件，**不改 HTML、不发版**。

## 本地预览

```bash
python3 -m http.server 8080    # 打开 http://localhost:8080/
```

接口默认指向线上 WP（页面里的 `window.WP_CFG.api`）。要接自己的后端，把它改成 `https://<your-host>/wp-frontech/wp-json/mirror/v1` 即可 —— 前端没有其他耦合。

## 部署

nginx 片段（完整版见 [ARCHITECTURE.md](ARCHITECTURE.md)）：

```nginx
location /frontech/ {
    alias /var/www/sites/frontech/;
    try_files $uri $uri/ /frontech/404.html;
}
location /wp-frontech/ {
    alias /var/www/wp-frontech/;
    index index.php;
    location ~ \.php$ { include snippets/fastcgi-php.conf; fastcgi_pass unix:/run/php/php8.1-fpm.sock; }
}
```

## 数据统计

| 指标 | 数值 |
| --- | --- |
| 商品数（WP 后台） | 187 |
| 静态 HTML | 18,230 个（英文主站 830 + 15 个语言版本，各 1000+） |
| 运行时图库 | 1,033 张（474 MB） |
| 仓库体积 | 569.2 MB（31,260 文件） |

## 更新记录

- `44dec662 docs: rewrite README for current static-front + WP architecture (real stats, asset policy, preview)`
- `2fa339b9 fix(detail): render product body/specs/breadcrumb from REST; runtime v6 (specs block, empty-gallery fill, no duplicate spec table)`
- `0f8ef335 feat(assets): localize CDN images to /frontech/assets/products; add ARCHITECTURE.md + .gitignore; fix(css): restore non-image assets renamed to .jpg`

## 同一批次的其它站点

- [Solarran](https://github.com/a575981269group/nuxt-mirror-solarran) · <http://206.119.177.72/solarran/>
- [Yaju Furniture](https://github.com/a575981269group/nuxt-mirror-yajufurniture) · <http://206.119.177.72/yajufurniture/>
- [Shibao Brake Parts](https://github.com/a575981269group/nuxt-mirror-shibaobrakeparts) · <http://206.119.177.72/shibaobrakeparts/>
- [Horizbox](https://github.com/a575981269group/nuxt-mirror-horizbox) · <http://206.119.177.72/horizbox/>
- [Fsecome](https://github.com/a575981269group/nuxt-mirror-fsecome) · <http://206.119.177.72/fsecome/>
- [CHZM Lighting](https://github.com/a575981269group/nuxt-mirror-chzmlighting) · <http://206.119.177.72/chzmlighting/>
- [Bosi Tool](https://github.com/a575981269group/nuxt-mirror-bosi-tool) · <http://206.119.177.72/bosi-tool/>

## 说明

静态页面与文案版权归 <https://www.frontech.com/> 所有，本仓库仅用于自托管迁移与二次开发；商品数据由 WordPress 维护，可自由增删改。
