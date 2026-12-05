import { indexNowKeyFile } from "../../../lib/indexnow";

export async function GET(_request: Request, context: RouteContext<"/indexnow/[key]">) {
  const { key } = await context.params;
  return indexNowKeyFile(key);
}
