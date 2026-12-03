export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");

    return res.status(405).json({
      message: "Method not allowed.",
    });
  }

  return res.status(200).json({
    status: "ok",
    service: "USJ External Systems Demo API",
    version: "v1",
    demo: true,
  });
}
