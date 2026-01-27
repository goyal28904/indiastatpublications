export interface MenuItem {
  id: number;
  menuName: string;
  menuUrl: string;
  parentId: number;
  menuPriority: number;
  children: MenuItem[];
}