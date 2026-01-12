// export interface TreeNodeType {
//   id: string;
//   label: string;
//   children?: TreeNodeType[];
//   isLoading?: boolean;
// }

export type TreeNodeType = {
  id: string;
  label: string;
  expanded?: boolean;
  children?: TreeNodeType[];
};



