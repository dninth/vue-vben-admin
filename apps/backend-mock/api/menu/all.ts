import { eventHandler } from 'h3';
import { verifyAccessToken } from '~/utils/jwt-utils';
import { getMenus } from '~/utils/system-store';
import { unAuthorizedResponse, useResponseSuccess } from '~/utils/response';

export default eventHandler(async (event) => {
  const userinfo = verifyAccessToken(event);
  if (!userinfo) {
    return unAuthorizedResponse(event);
  }

  const roles = userinfo.roles ?? [];
  const canAccessSystem = roles.includes('admin') || roles.includes('super');

  // Backend accessMode uses this menu list to generate dynamic routes.
  // Keep `Profile` route available (but hidden in menu) for the user dropdown.
  // 按钮节点(type=button)只用于权限码，不能生成路由；停用菜单(status!==1)也不下发。
  const filterRoutable = (items: any[]): any[] =>
    items
      .filter((item) => item.type !== 'button' && item.status === 1)
      .map((item) => ({
        ...item,
        children: item.children ? filterRoutable(item.children) : undefined,
      }));

  const menus = filterRoutable(structuredClone(getMenus())).filter((item) => {
    if (item.path === '/system') {
      return canAccessSystem;
    }
    return true;
  });

  menus.push({
    name: 'Profile',
    path: '/profile',
    component: '/_core/profile/index',
    type: 'menu',
    status: 1,
    meta: {
      hideInMenu: true,
      title: 'page.auth.profile',
    },
  } as any);

  return useResponseSuccess(menus as any);
});
