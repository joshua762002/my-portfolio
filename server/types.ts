export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactInquiry extends ContactPayload {
  id: string;
  receivedAt: string;
  emailed: boolean;
}

export interface ApiErrorResponse {
  ok: false;
  error: string;
  fieldErrors?: Partial<Record<keyof ContactPayload, string>>;
}
