export interface Snippet {
  _id: string;
  title: string;
  content: string;
  tags: string[];
  type: SnippetType;
  createdAt?: string;
  updatedAt?: string;
}

export interface SnippetListProps {
  search: string;
  tag: string;
  page: number;
  limit: number;
  type: string;
  refresh: number;
}

export interface SnippetForm {
  id?: string;
  newTitle?: string;
  newContent?: string;
  newTags?: string[];
  newType?: SnippetType;
  NewCreatedAt?: string;
  updatedAt?: string;
  toggleModal: () => void;
}

export enum SnippetType {
  LINK = "link",
  NOTE = "note",
  COMMAND = "command",
}

export interface SnippetResponse {
  data: Snippet[];
  total: number;
  page: number;
  limit: number;
}

export interface SearchBarAndFilterProps {
  value: string;
  onChange: (value: string) => void;
}

export interface AddSnippetFormProps {
  onSuccess: () => void;
}

export interface IProps {
  closeModal: () => void;
  children: React.ReactNode;
}
