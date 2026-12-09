export type Status = "interested" | "payment_pending" | "paid" | "enrolled" | "dropped";

export const STATUSES: { id: Status; label: string }[] = [
  { id: "interested", label: "Interested" },
  { id: "payment_pending", label: "Payment pending" },
  { id: "paid", label: "Paid" },
  { id: "enrolled", label: "Enrolled" },
  { id: "dropped", label: "Dropped" },
];

export type Student = {
  id: number;
  name: string;
  whatsapp: string;
  city: string;
  plan: string;
  level: string;
  has_laptop: string;
  class_time: string;
  source: string;
  status: Status;
  batch: string;
  fee: number;
  discount: number;
  paid: number;
  notes: string;
  created: string;
  updated: string;
};
