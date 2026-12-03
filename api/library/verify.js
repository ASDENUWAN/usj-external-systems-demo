import { verifySystemUser } from "../../lib/systemApi.js";

export default function handler(req, res) {
  return verifySystemUser(req, res, "library");
}
