export type AccountId = "work" | "client" | "personal";

export type Account = {
  id: AccountId;
  email: string;
  label: string;
  color: string;
};
