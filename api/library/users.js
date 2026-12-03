import { listSystemUsers } from "../../lib/systemApi.js";

export default function handler(req, res) {
  return listSystemUsers(req, res, "library");
}
