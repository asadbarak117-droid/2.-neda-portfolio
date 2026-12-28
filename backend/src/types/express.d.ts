export {};

declare global {
  namespace Express {
    interface Request {
      admin?: {
        id: string;
        fullName: string;
        email: string;
        role: "admin" | "editor";
      };
    }
  }
}
