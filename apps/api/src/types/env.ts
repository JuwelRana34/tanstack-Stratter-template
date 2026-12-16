import type { Database } from "@repo/db";
import type { Auth, Session } from "@repo/auth/server";



export interface Variables {
  db: Database;
  auth: Auth;
  user: Session["user"];
  session: Session["session"];
}

export interface AppEnv {
  Bindings: Bindings;
  Variables: Variables;
}
