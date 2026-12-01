import { Routes } from '@angular/router';

/** 每一頁獨立 route：/ 自我介紹、/work 作品列表、/work/:slug 作品內頁、/about 關於我、/contact 聯絡、/404 */
export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then((m) => m.Home) },
  { path: 'work', loadComponent: () => import('./pages/work/work').then((m) => m.Work) },
  {
    path: 'work/:slug',
    loadComponent: () => import('./pages/work-detail/work-detail').then((m) => m.WorkDetail),
  },
  { path: 'about', loadComponent: () => import('./pages/about/about').then((m) => m.About) },
  { path: 'contact', loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact) },
  // /404 會被預先渲染成 404.html，Cloudflare 找不到網址時回傳它（狀態碼 404）
  { path: '404', loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound) },
  { path: '**', loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound) },
];
